export default function RankedList({ title, rows, emptyText, note, formatName = (name) => name }) {
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <div className="rounded-[14px] border border-border bg-card p-5">
      <h2 className="font-heading text-base">{title}</h2>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{emptyText}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((row) => (
            <li key={row.name}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate">{formatName(row.name)}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{row.count}</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground/80"
                  style={{ width: `${Math.max(4, (row.count / max) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}