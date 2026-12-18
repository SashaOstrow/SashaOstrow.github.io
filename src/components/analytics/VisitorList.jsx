import { Link } from 'react-router-dom';

export default function VisitorList({ rows = [] }) {
  return (
    <section className="rounded-[var(--radius)] border border-border bg-card p-5">
      <h2 className="text-sm">Individual visitors</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Pick a visitor to see every page they opened, what they clicked and how far they scrolled.
      </p>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No visitors in this period yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-border">
          {rows.map((row) => (
            <li key={row.name}>
              <Link
                to={`/admin/analytics/visitors/${row.name}`}
                className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-muted-foreground"
              >
                <span className="font-mono text-xs">Visitor {String(row.name).slice(0, 8)}</span>
                <span className="text-xs text-muted-foreground">{row.count} page views →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}