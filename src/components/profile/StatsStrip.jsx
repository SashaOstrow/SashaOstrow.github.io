export default function StatsStrip({ stats }) {
  return (
    <section className="border-b border-border/70">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px px-5 py-10 sm:px-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 py-3 md:items-start">
            <span className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {stat.value}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}