import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import useAdminOverlay from '@/lib/useAdminOverlay';
import { formatDuration } from '@/lib/analytics';

const IMAGE_LABEL = /image|photo|picture/i;
const CAROUSEL_LABEL = /drawing|carousel|slide/i;

// While the owner is signed in, the top of every page carries that page's own
// numbers: views, how long people stayed, how far they scrolled, and what they clicked.
export default function PageStatsBar() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [hidden] = useAdminOverlay();
  const isAdmin = user?.role === 'admin';
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!isAdmin || hidden || pathname.startsWith('/admin')) {
      setStats(null);
      return;
    }

    let active = true;
    const page = pathname;
    const load = async () => {
      const [views, times, scrolls, clicks] = await Promise.all([
        base44.entities.PageEvent.count({ event_type: 'page_view', page }),
        base44.entities.PageEvent.aggregate({
          query: { event_type: 'duration', page },
          groupBy: 'page',
          avg: ['value'],
        }),
        base44.entities.PageEvent.aggregate({
          query: { event_type: 'scroll', page },
          groupBy: 'page',
          avg: ['value'],
        }),
        base44.entities.PageEvent.aggregate({
          query: { event_type: 'click', page },
          groupBy: 'label',
        }),
      ]);
      if (!active) return;

      const rows = clicks.rows.filter((row) => row.label);
      const sum = (list) => list.reduce((total, row) => total + row.count, 0);

      setStats({
        views,
        seconds: Math.round(times.rows[0]?.avg_value || 0),
        depth: Math.round(scrolls.rows[0]?.avg_value || 0),
        clicks: sum(rows),
        images: sum(rows.filter((row) => IMAGE_LABEL.test(row.label))),
        carousels: sum(rows.filter((row) => CAROUSEL_LABEL.test(row.label))),
      });
    };

    load().catch(() => {});
    return () => {
      active = false;
    };
  }, [isAdmin, hidden, pathname]);

  if (hidden || !isAdmin || !stats) return null;

  const items = [
    { label: 'views', value: stats.views },
    { label: 'avg time', value: stats.seconds ? formatDuration(stats.seconds) : '0s' },
    { label: 'scroll', value: `${stats.depth}%` },
    { label: 'clicks', value: stats.clicks },
    { label: 'images', value: stats.images },
    { label: 'carousel', value: stats.carousels },
  ];

  return (
    <div className="pointer-events-none fixed left-1/2 top-3 z-[9998] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-border bg-background/90 px-4 py-1.5 font-body text-[11px] shadow-lg backdrop-blur-md">
      <div className="flex items-center gap-3">
        <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.14em] opacity-50">This page</span>
        {items.map((item) => (
          <span key={item.label} className="whitespace-nowrap">
            <span className="font-semibold text-foreground">{item.value}</span>{' '}
            <span className="text-muted-foreground">{item.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}