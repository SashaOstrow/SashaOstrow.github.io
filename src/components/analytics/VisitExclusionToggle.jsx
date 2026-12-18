import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { clearVisitorLocationCache } from '@/lib/visitorLocation';
import { Button } from '@/components/ui/button';

export default function VisitExclusionToggle() {
  const [excluded, setExcluded] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    base44.functions
      .invoke('myVisitExclusion', {})
      .then((response) => setExcluded(Boolean(response.data?.excluded)))
      .catch(() => setExcluded(null));
  }, []);

  const toggle = async () => {
    setSaving(true);
    setError('');
    try {
      const response = await base44.functions.invoke('myVisitExclusion', { exclude: !excluded });
      setExcluded(Boolean(response.data?.excluded));
      clearVisitorLocationCache();
    } catch {
      setError('Could not save that. Try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-6 rounded-[var(--radius)] border border-border bg-card px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm">Your own visits</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {excluded === null
              ? 'Checking this device…'
              : excluded
                ? "This device's IP is left out of the numbers below."
                : "This device's IP is currently counted."}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={toggle}
          disabled={excluded === null || saving}
        >
          {saving ? 'Saving…' : excluded ? 'Start counting my visits' : "Don't count my visits"}
        </Button>
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}