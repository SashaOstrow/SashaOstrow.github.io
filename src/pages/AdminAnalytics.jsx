import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { pageName } from '@/lib/analytics';
import StatTile from '@/components/analytics/StatTile';
import RankedList from '@/components/analytics/RankedList';
import ScrollDepthList from '@/components/analytics/ScrollDepthList';

const RANGES = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
];

const rankRows = (rows, key) =>
  rows
    .map((row) => ({ name: row[key], count: row.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

export default function AdminAnalytics() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [range, setRange] = useState(30);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }

    let active = true;
    const load = async () => {
      setLoading(true);
      const since = new Date(Date.now() - range * 86400000).toISOString();
      const date = { created_date: { $gte: since } };

      const [views, visitors, clicks, pages, clickLabels, scrolls, countries, cities] = await Promise.all([
        base44.entities.PageEvent.count({ ...date, event_type: 'page_view' }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'session_id',
        }),
        base44.entities.PageEvent.count({ ...date, event_type: 'click' }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'page',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'click' },
          groupBy: 'label',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'scroll' },
          groupBy: 'page',
          avg: ['value'],
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'country',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'city',
        }),
      ]);

      if (!active) return;

      setData({
        views,
        visitors: visitors.rows.length,
        clicks,
        pages: rankRows(pages.rows, 'page'),
        clickLabels: rankRows(clickLabels.rows, 'label'),
        scrollRows: scrolls.rows
          .map((row) => ({ page: row.page, depth: row.avg_value || 0 }))
          .sort((a, b) => b.depth - a.depth),
        countries: rankRows(countries.rows.filter((row) => row.country), 'country'),
        cities: rankRows(cities.rows.filter((row) => row.city), 'city'),
      });
      setLoading(false);
    };

    load();
    return () => {
      active = false;
    };
  }, [isAdmin, range]);

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6 font-body text-center">
        <div>
          <h1 className="font-heading text-2xl">Admins only</h1>
          <p className="mt-2 text-sm text-muted-foreground">This page shows site analytics for the owner.</p>
          <Link to="/" className="mt-6 inline-block rounded-full border border-border px-5 py-2 text-sm hover:bg-muted">
            Back to site
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-10 font-body sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl leading-none">Analytics</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Page views, clicks and scroll depth across the site.
            </p>
          </div>
          <div className="flex gap-2">
            {RANGES.map((option) => (
              <button
                key={option.days}
                type="button"
                onClick={() => setRange(option.days)}
                className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                  range === option.days
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:bg-muted'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {loading && !data ? (
          <p className="mt-10 text-sm text-muted-foreground">Loading analytics…</p>
        ) : data ? (
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <StatTile label="Page views" value={data.views} hint={`Last ${range} days`} />
              <StatTile label="Visitors" value={data.visitors} hint="Unique visits" />
              <StatTile label="Clicks" value={data.clicks} hint="Links and buttons tapped" />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <RankedList
                title="Most viewed pages"
                rows={data.pages}
                emptyText="No page views in this period yet."
                formatName={pageName}
              />
              <RankedList
                title="Most clicked"
                rows={data.clickLabels}
                emptyText="No clicks recorded in this period yet."
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <RankedList
                title="Visitors by country"
                rows={data.countries}
                emptyText="No location data yet. It fills in as people visit the published site."
              />
              <RankedList
                title="Visitors by city"
                rows={data.cities}
                emptyText="No location data yet."
              />
            </div>

            <ScrollDepthList rows={data.scrollRows} />
          </div>
        ) : null}

        <Link to="/" className="mt-10 inline-block text-xs text-muted-foreground hover:text-foreground">
          ← Back to site
        </Link>
      </div>
    </div>
  );
}