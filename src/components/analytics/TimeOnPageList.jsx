import { formatDuration, pageName } from '@/lib/analytics';

export default function TimeOnPageList({ rows }) {
  const max = Math.max(1, ...rows.map((row) => row.seconds));

  return (
    <div className="rounded-[14px] border border-border bg-card p-5">
      <h2 className="font-heading text-base">Time on page</h2>
      <p className="mt-1 text-xs text-muted-foreground">Average time spent on each page before leaving.</p>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No time data yet.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {rows.map((row) => (
            <li key={row.page}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate">{pageName(row.page)}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">
                  {formatDuration(row.seconds)}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground/80"
                  style={{ width: `${Math.min(100, Math.max(2, (row.seconds / max) * 100))}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}