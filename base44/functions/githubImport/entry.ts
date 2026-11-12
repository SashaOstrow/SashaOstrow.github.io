import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

const USERNAME_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;

function normalizeSite(value) {
  if (!value) return '';
  return value.startsWith('http') ? value : `https://${value}`;
}

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'DevProfile',
  };
  try {
    const token = secrets.get('GITHUB_TOKEN');
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch (error) {
    // No token configured — public GitHub endpoints still work, at the lower anonymous limit.
  }
  return headers;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const username = String(body?.username || '').trim().replace(/^@/, '');
    if (!username) return Response.json({ error: 'A GitHub username is required' }, { status: 400 });
    if (!USERNAME_RE.test(username)) {
      return Response.json({ error: 'That does not look like a GitHub username' }, { status: 400 });
    }

    const headers = githubHeaders();
    const encoded = encodeURIComponent(username);

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encoded}`, { headers, signal: AbortSignal.timeout(10000) }),
      fetch(`https://api.github.com/users/${encoded}/repos?per_page=100&sort=updated`, {
        headers,
        signal: AbortSignal.timeout(10000),
      }),
    ]);

    if (userRes.status === 404) {
      return Response.json({ error: `No GitHub account found for @${username}` }, { status: 404 });
    }
    if (userRes.status === 403 || userRes.status === 429) {
      return Response.json(
        { error: 'GitHub is limiting requests right now. Try again in a few minutes, or start from a blank profile.' },
        { status: 429 },
      );
    }
    if (!userRes.ok) {
      return Response.json({ error: `GitHub responded with ${userRes.status}` }, { status: 502 });
    }

    const gh = await userRes.json();
    const rawRepos = reposRes.ok ? await reposRes.json() : [];

    const repos = (Array.isArray(rawRepos) ? rawRepos : [])
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      .slice(0, 12)
      .map((repo) => ({
        name: repo.name,
        description: repo.description || '',
        url: repo.html_url,
        stars: repo.stargazers_count || 0,
        language: repo.language || '',
        updated: repo.pushed_at || repo.updated_at || '',
        homepage: repo.homepage || '',
      }));

    return Response.json({
      profile: {
        display_name: gh.name || gh.login,
        github_username: gh.login,
        bio: gh.bio || '',
        location: gh.location || '',
        company: gh.company || '',
        website: normalizeSite(gh.blog),
        twitter_url: gh.twitter_username ? `https://x.com/${gh.twitter_username}` : '',
        avatar_url: gh.avatar_url || '',
        photo_url: gh.avatar_url || '',
        github_public_repos: gh.public_repos ?? 0,
        followers: gh.followers ?? 0,
      },
      repos,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}