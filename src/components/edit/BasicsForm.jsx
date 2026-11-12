import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

const FIELDS = [
  { key: 'display_name', label: 'Name', span: 1 },
  { key: 'headline', label: 'Headline', span: 1, placeholder: 'Design engineer · systems & interfaces' },
  { key: 'bio', label: 'About', type: 'textarea', span: 2 },
  { key: 'location', label: 'Location', span: 1, placeholder: 'San Francisco, CA' },
  { key: 'availability', label: 'Availability', span: 1, placeholder: 'Open to new work' },
  { key: 'company', label: 'Company', span: 1 },
  { key: 'years_experience', label: 'Years of experience', type: 'number', span: 1 },
  { key: 'email', label: 'Email', type: 'email', span: 1 },
  { key: 'website', label: 'Website', span: 1 },
  { key: 'github_username', label: 'GitHub username', span: 1 },
  { key: 'linkedin_url', label: 'LinkedIn URL', span: 1 },
  { key: 'twitter_url', label: 'X URL', span: 1 },
  { key: 'avatar_url', label: 'Avatar image URL', span: 1 },
  { key: 'photo_url', label: 'Hero photo URL', span: 1 },
];

export default function BasicsForm({ profile, onSaved }) {
  const [draft, setDraft] = useState(profile);
  const [busy, setBusy] = useState(false);

  const set = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }));

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    const patch = {};
    FIELDS.forEach((field) => {
      const raw = draft[field.key];
      patch[field.key] = field.type === 'number' ? Number(raw) || 0 : raw || '';
    });
    const saved = await base44.entities.Profile.update(profile.id, patch);
    onSaved(saved);
    setBusy(false);
  }

  return (
    <form onSubmit={save} className="grid gap-5 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <div key={field.key} className={field.span === 2 ? 'sm:col-span-2' : ''}>
          <label
            htmlFor={field.key}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            {field.label}
          </label>
          {field.type === 'textarea' ? (
            <Textarea
              id={field.key}
              value={draft[field.key] || ''}
              onChange={(event) => set(field.key, event.target.value)}
              rows={4}
              placeholder={field.placeholder}
              className="mt-2 border-border bg-background text-sm"
            />
          ) : (
            <Input
              id={field.key}
              type={field.type || 'text'}
              value={draft[field.key] ?? ''}
              onChange={(event) => set(field.key, event.target.value)}
              placeholder={field.placeholder}
              className="mt-2 border-border bg-background text-sm"
            />
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Save details
        </button>
      </div>
    </form>
  );
}