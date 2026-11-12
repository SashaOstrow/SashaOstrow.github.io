import { useState } from 'react';
import { Github, Loader2, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { createProfileFromGithub, createBlankProfile } from '@/lib/profileStore';

export default function StartProfile({ me, onCreated }) {
  const [username, setUsername] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function importFromGithub(event) {
    event.preventDefault();
    if (!username.trim()) {
      setError('Add your GitHub username first.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { profile } = await createProfileFromGithub(username.trim());
      onCreated(profile);
    } catch (err) {
      setError(err?.response?.data?.error || err?.message || 'Could not reach GitHub.');
    } finally {
      setBusy(false);
    }
  }

  async function startBlank() {
    setBusy(true);
    setError('');
    try {
      const profile = await createBlankProfile(me);
      onCreated(profile);
    } catch (err) {
      setError(err?.message || 'Could not create the profile.');
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col px-5 py-20 sm:px-8">
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
        <Github className="h-3.5 w-3.5" />
        Step one
      </span>
      <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        Bring your GitHub in
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Your public GitHub profile fills in your name, bio, photo, site links and repositories.
        Everything stays editable afterwards — start from what you have, then push it further.
      </p>

      <form onSubmit={importFromGithub} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="github username"
          className="h-12 border-border bg-card font-mono text-sm"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          Import
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}

      <button
        type="button"
        onClick={startBlank}
        disabled={busy}
        className="mt-8 self-start font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
      >
        Or start from a blank profile
      </button>
    </div>
  );
}