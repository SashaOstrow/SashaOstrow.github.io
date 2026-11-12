import { base44 } from '@/api/base44Client';

export const DEFAULT_PHOTO =
  'https://media.base44.com/images/public/6af504ed95b3945abc36e6b4/b9008b4fc_generated_image.png';
export const DEFAULT_AVATAR =
  'https://media.base44.com/images/public/6af504ed95b3945abc36e6b4/8e043dffb_generated_image.png';

export async function getMyProfile() {
  const { items } = await base44.entities.Profile.filter({}, { sort: '-created_date', limit: 1 });
  return items[0] ?? null;
}

export async function getMyProjects() {
  const { items } = await base44.entities.Project.filter({}, { sort: '-created_date', limit: 100 });
  return items;
}

export async function getMyExperience() {
  const { items } = await base44.entities.Experience.filter({}, { sort: '-created_date', limit: 100 });
  return items;
}

export async function fetchGithub(username) {
  const response = await base44.functions.invoke('githubImport', { username });
  return response.data;
}

export async function createProfileFromGithub(username) {
  const data = await fetchGithub(username);
  if (data?.error) throw new Error(data.error);

  const profile = await base44.entities.Profile.create({
    ...data.profile,
    headline: 'UX/UI designer & art director — exploring where design and code can go',
    availability: 'Open to any design team',
    years_experience: 4,
    design_skills: [],
    engineering_skills: [],
    foundations: [],
    github_synced_at: new Date().toISOString(),
  });

  return { profile, repos: data.repos || [] };
}

export async function createBlankProfile(me) {
  return base44.entities.Profile.create({
    display_name: me?.full_name || 'Your name',
    headline: 'UX/UI designer & art director — exploring where design and code can go',
    bio: '',
    location: '',
    availability: 'Open to any design team',
    years_experience: 4,
    email: me?.email || '',
    design_skills: [],
    engineering_skills: [],
    foundations: [],
  });
}

export function decorateProfile(profile) {
  return {
    ...profile,
    photo_url: profile.photo_url || profile.avatar_url || DEFAULT_PHOTO,
    avatar_url: profile.avatar_url || DEFAULT_AVATAR,
  };
}

export function buildStats(profile, projectCount) {
  return [
    { label: 'Years building', value: profile.years_experience ? String(profile.years_experience) : '—' },
    { label: 'Projects shipped', value: String(projectCount) },
    { label: 'Public repos', value: profile.github_public_repos ? String(profile.github_public_repos) : '—' },
    { label: 'Based in', value: (profile.location || '—').split(',')[0] },
  ];
}