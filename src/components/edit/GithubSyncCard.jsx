import { useState } from 'react';
import { Github, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { fetchGithub } from '@/lib/profileStore';

export default function GithubSyncCard({ profile, onSynced }) {
  const [username, setUsername] = useState(profile.github_username || '');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function sync(event) {
    event.preventDefault();
    if (!username.trim()) {
      setMessage('Add a GitHub username first.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      const data = await fetchGithub(username.trim());
      if (data?.error) throw new Error(data.error);
      onSynced(data.profile);
      setMessage(`Imported ${data.repos?.length || 0} repositories from @${data.profile.github_username}.`);
    } catch (err) {
      setMessage(err?.response?.data?.error || err?.message || 'Could not reach GitHub.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={sync} className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
        <Github className="h-3.5 w-3.5" />
        Import from GitHub
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Pulls your public name, bio, location, links and photo. Skills and projects stay as you set them.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="github username"
          className="h-10 border-border bg-background font-mono text-sm"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary/60 hover:text-primary disabled:opacity-60"
        >
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Sync
        </button>
      </div>
      {message && <p className="mt-3 text-xs text-muted-foreground">{message}</p>}
    </form>
  );
}