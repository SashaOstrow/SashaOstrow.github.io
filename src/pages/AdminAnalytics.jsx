import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { formatDuration, pageName } from '@/lib/analytics';
import StatTile from '@/components/analytics/StatTile';
import RankedList from '@/components/analytics/RankedList';
import ScrollDepthList from '@/components/analytics/ScrollDepthList';
import TimeOnPageList from '@/components/analytics/TimeOnPageList';

const RANGES = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
];

const sourceName = (name) => (name === 'Internal' ? 'Other pages on the site' : name);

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

      const [
        views, visitors, clicks, pages, clickLabels, scrolls, countries, cities,
        devices, browsers, referrers, orgs, durations,
      ] = await Promise.all([
        base44.entities.PageEvent.count({ ...date, event_type: 'page_view' }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'visitor_id',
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
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'device',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'browser',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'referrer',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'page_view' },
          groupBy: 'org',
        }),
        base44.entities.PageEvent.aggregate({
          query: { ...date, event_type: 'duration' },
          groupBy: 'page',
          avg: ['value'],
        }),
      ]);

      if (!active) return;

      const visitorRows = visitors.rows.filter((row) => row.visitor_id);
      const timedRows = durations.rows.filter((row) => row.avg_value);
      const timedTotal = timedRows.reduce((sum, row) => sum + row.avg_value * row.count, 0);
      const timedCount = timedRows.reduce((sum, row) => sum + row.count, 0);

      setData({
        views,
        visitors: visitorRows.length,
        returning: visitorRows.filter((row) => row.count > 1).length,
        clicks,
        avgSeconds: timedCount ? Math.round(timedTotal / timedCount) : 0,
        timeRows: durations.rows
          .map((row) => ({ page: row.page, seconds: row.avg_value || 0 }))
          .sort((a, b) => b.seconds - a.seconds),
        referrers: rankRows(referrers.rows.filter((row) => row.referrer), 'referrer'),
        devices: rankRows(devices.rows.filter((row) => row.device), 'device'),
        browsers: rankRows(browsers.rows.filter((row) => row.browser), 'browser'),
        orgs: rankRows(orgs.rows.filter((row) => row.org), 'org'),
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
              Who visits, where they come from, and what they do.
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
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <StatTile label="Page views" value={data.views} hint={`Last ${range} days`} />
              <StatTile label="Visitors" value={data.visitors} hint="Unique people" />
              <StatTile label="Returning" value={data.returning} hint="Visited more than once" />
              <StatTile label="Clicks" value={data.clicks} hint="Links and buttons tapped" />
              <StatTile
                label="Avg time on page"
                value={formatDuration(data.avgSeconds)}
                hint="Time before leaving"
              />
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
                title="Where visitors come from"
                rows={data.referrers}
                emptyText="No source data yet. It fills in as people arrive from links."
                formatName={sourceName}
              />
              <RankedList title="Devices" rows={data.devices} emptyText="No device data yet." />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <RankedList title="Browsers" rows={data.browsers} emptyText="No browser data yet." />
              <RankedList
                title="Likely organizations"
                rows={data.orgs}
                emptyText="No organization data yet."
                note="The company or network behind the visitor's IP. A home internet provider says nothing about their employer."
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

            <div className="grid gap-4 lg:grid-cols-2">
              <TimeOnPageList rows={data.timeRows} />
              <ScrollDepthList rows={data.scrollRows} />
            </div>
          </div>
        ) : null}

        <Link to="/" className="mt-10 inline-block text-xs text-muted-foreground hover:text-foreground">
          ← Back to site
        </Link>
      </div>
    </div>
  );
}