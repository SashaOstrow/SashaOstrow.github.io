import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { formatDuration, pageName } from '@/lib/analytics';

const stamp = (value) =>
  new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const clock = (value) =>
  new Date(value).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' });

const describe = (event) => {
  if (event.event_type === 'click') return `Clicked “${event.label}” on ${pageName(event.page)}`;
  if (event.event_type === 'scroll') return `Scrolled ${event.label}% of ${pageName(event.page)}`;
  if (event.event_type === 'duration') return `Spent ${formatDuration(event.value)} on ${pageName(event.page)}`;
  return `Opened ${pageName(event.page)}`;
};

const groupBySession = (events) => {
  const sessions = [];
  const index = new Map();
  events.forEach((event) => {
    const key = event.session_id || 'unknown';
    if (!index.has(key)) {
      index.set(key, { id: key, start: event.created_date, events: [] });
      sessions.push(index.get(key));
    }
    index.get(key).events.push(event);
  });
  return sessions;
};

export default function VisitorDetail() {
  const { visitorId } = useParams();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [events, setEvents] = useState(null);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    base44.entities.PageEvent.filter({ visitor_id: visitorId }, { sort: 'created_date', limit: 300 }).then(
      (page) => {
        if (active) setEvents(page.items);
      }
    );
    return () => {
      active = false;
    };
  }, [isAdmin, visitorId]);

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

  const sessions = groupBySession(events || []);
  const first = events?.[0];
  const last = events?.[events.length - 1];
  const pageViews = (events || []).filter((event) => event.event_type === 'page_view').length;
  const meta = [first?.device, first?.location, first?.org].filter(Boolean).join(' · ');

  return (
    <div className="min-h-screen bg-background px-6 py-10 font-body sm:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/admin/analytics"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Analytics
        </Link>

        <h1 className="mt-4 font-heading text-3xl leading-none">
          Visitor <span className="font-mono text-2xl">{String(visitorId).slice(0, 8)}</span>
        </h1>
        {meta && <p className="mt-2 text-sm text-muted-foreground">{meta}</p>}

        {!events ? (
          <p className="mt-10 text-sm text-muted-foreground">Loading this visitor’s activity…</p>
        ) : events.length === 0 ? (
          <p className="mt-10 text-sm text-muted-foreground">No activity recorded for this visitor.</p>
        ) : (
          <>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'First seen', value: stamp(first.created_date) },
                { label: 'Last seen', value: stamp(last.created_date) },
                { label: 'Page views', value: pageViews },
                { label: 'Sessions', value: sessions.length },
              ].map((tile) => (
                <div key={tile.label} className="rounded-[var(--radius)] border border-border bg-card px-4 py-3">
                  <p className="text-xs text-muted-foreground">{tile.label}</p>
                  <p className="mt-1 text-sm">{tile.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-5">
              {sessions.map((session) => (
                <section key={session.id} className="rounded-[var(--radius)] border border-border bg-card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-sm">Visit starting {stamp(session.start)}</h2>
                    <p className="text-xs text-muted-foreground">{session.events.length} actions</p>
                  </div>
                  <ol className="mt-4 space-y-2">
                    {session.events.map((event) => (
                      <li key={event.id} className="flex gap-3 text-sm">
                        <span className="w-20 shrink-0 font-mono text-[11px] leading-5 text-muted-foreground">
                          {clock(event.created_date)}
                        </span>
                        <span className={event.event_type === 'page_view' ? '' : 'text-muted-foreground'}>
                          {describe(event)}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}