import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, Loader2, Plus, Trash2 } from 'lucide-react';

function fieldValue(draft, field) {
  const raw = draft[field.key];
  if (field.type === 'tags') return Array.isArray(raw) ? raw.join(', ') : raw || '';
  return raw ?? '';
}

function toPayload(draft, fields) {
  const payload = {};
  fields.forEach((field) => {
    const raw = draft[field.key];
    if (field.type === 'tags') {
      payload[field.key] = String(raw || '')
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
    } else if (field.type === 'number') {
      payload[field.key] = Number(raw) || 0;
    } else {
      payload[field.key] = raw || '';
    }
  });
  return payload;
}

export default function RecordListEditor({ entityName, fields, items, onChange, addLabel, blank }) {
  const [drafts, setDrafts] = useState({});
  const [newDraft, setNewDraft] = useState(blank);
  const [busy, setBusy] = useState('');

  const draftOf = (record) => ({ ...record, ...(drafts[record.id] || {}) });

  const setField = (record, key, value) =>
    setDrafts((prev) => ({ ...prev, [record.id]: { ...(prev[record.id] || {}), [key]: value } }));

  const setNewField = (key, value) => setNewDraft((prev) => ({ ...prev, [key]: value }));

  async function saveRecord(record) {
    setBusy(record.id);
    const updated = await base44.entities[entityName].update(record.id, toPayload(draftOf(record), fields));
    onChange(items.map((item) => (item.id === updated.id ? updated : item)));
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[record.id];
      return next;
    });
    setBusy('');
  }

  async function removeRecord(id) {
    setBusy(id);
    await base44.entities[entityName].delete(id);
    onChange(items.filter((item) => item.id !== id));
    setBusy('');
  }

  async function addRecord(event) {
    event.preventDefault();
    setBusy('new');
    const created = await base44.entities[entityName].create(toPayload(newDraft, fields));
    onChange([...items, created]);
    setNewDraft(blank);
    setBusy('');
  }

  function renderInputs(draft, onChangeField, idPrefix) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.span === 2 ? 'sm:col-span-2' : ''}>
            <label
              htmlFor={`${idPrefix}-${field.key}`}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <Textarea
                id={`${idPrefix}-${field.key}`}
                value={fieldValue(draft, field)}
                onChange={(event) => onChangeField(field.key, event.target.value)}
                rows={3}
                placeholder={field.placeholder}
                className="mt-2 border-border bg-background text-sm"
              />
            ) : field.type === 'select' ? (
              <select
                id={`${idPrefix}-${field.key}`}
                value={fieldValue(draft, field)}
                onChange={(event) => onChangeField(field.key, event.target.value)}
                className="mt-2 h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                id={`${idPrefix}-${field.key}`}
                value={fieldValue(draft, field)}
                onChange={(event) => onChangeField(field.key, event.target.value)}
                placeholder={field.placeholder}
                className="mt-2 border-border bg-background text-sm"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((record) => (
        <div key={record.id} className="rounded-xl border border-border bg-card p-5">
          {renderInputs(draftOf(record), (key, value) => setField(record, key, value), record.id)}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => saveRecord(record)}
              disabled={busy === record.id}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {busy === record.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
              Save
            </button>
            <button
              type="button"
              onClick={() => removeRecord(record.id)}
              disabled={busy === record.id}
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive disabled:opacity-60"
            >
              <Trash2 className="h-3 w-3" />
              Delete
            </button>
          </div>
        </div>
      ))}

      <form onSubmit={addRecord} className="rounded-xl border border-dashed border-border p-5">
        <h3 className="font-heading text-sm font-semibold tracking-tight">{addLabel}</h3>
        <div className="mt-4">{renderInputs(newDraft, setNewField, 'new')}</div>
        <button
          type="submit"
          disabled={busy === 'new'}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary disabled:opacity-60"
        >
          {busy === 'new' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus className="h-3 w-3" />}
          Add
        </button>
      </form>
    </div>
  );
}