import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function SkillsEditor({ label, hint, items, onSave }) {
  const [value, setValue] = useState('');

  function add(event) {
    event.preventDefault();
    const next = value.trim();
    if (!next || items.includes(next)) return;
    onSave([...items, next]);
    setValue('');
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-heading text-sm font-semibold tracking-tight">{label}</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {hint}
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs"
          >
            {item}
            <button
              type="button"
              aria-label={`Remove ${item}`}
              onClick={() => onSave(items.filter((entry) => entry !== item))}
              className="text-muted-foreground transition-colors hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </button>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-xs text-muted-foreground">Nothing added yet.</li>
        )}
      </ul>

      <form onSubmit={add} className="mt-4 flex gap-2">
        <Input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={`Add to ${label.toLowerCase()}`}
          className="h-9 border-border bg-background text-sm"
        />
        <button
          type="submit"
          aria-label={`Add ${label} skill`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Plus className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}