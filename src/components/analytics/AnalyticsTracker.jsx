import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { browserLabel, deviceLabel, referrerLabel, sendEvent } from '@/lib/analytics';
import { getVisitorLocation } from '@/lib/visitorLocation';

const MILESTONES = [25, 50, 75, 100];

export default function AnalyticsTracker() {
  const { pathname } = useLocation();
  const pageRef = useRef(pathname);
  const reachedRef = useRef([]);
  const startRef = useRef(Date.now());
  const sentRef = useRef(false);

  // Time on page is recorded once, when the visitor leaves the page or hides the tab.
  const flushDuration = () => {
    if (sentRef.current) return;
    const page = pageRef.current;
    if (!page || page.startsWith('/admin')) return;
    const seconds = Math.round((Date.now() - startRef.current) / 1000);
    if (seconds < 3) return;
    sentRef.current = true;
    sendEvent({ event_type: 'duration', page, value: seconds });
  };

  useEffect(() => {
    pageRef.current = pathname;
    reachedRef.current = [];
    startRef.current = Date.now();
    sentRef.current = false;
    if (pathname.startsWith('/admin')) return;

    let cancelled = false;
    const context = {
      device: deviceLabel(),
      browser: browserLabel(),
      referrer: referrerLabel(),
    };
    getVisitorLocation().then(({ country, city, region, org }) => {
      if (cancelled) return;
      const location = [city, region, country].filter(Boolean).join(', ');
      sendEvent({ event_type: 'page_view', page: pathname, ...context, country, city, region, org, location });
    });
    return () => {
      cancelled = true;
      flushDuration();
    };
  }, [pathname]);

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') flushDuration();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', flushDuration);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', flushDuration);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (pageRef.current.startsWith('/admin')) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const depth = scrollable <= 0 ? 100 : (window.scrollY / scrollable) * 100;
      const milestone = MILESTONES.find((m) => depth >= m && !reachedRef.current.includes(m));
      if (!milestone) return;
      reachedRef.current = [...reachedRef.current, milestone];
      sendEvent({ event_type: 'scroll', page: pageRef.current, label: String(milestone), value: milestone });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      if (pageRef.current.startsWith('/admin')) return;
      const element = event.target.closest?.('a, button, [data-track-click]');
      if (!element) return;
      const label = (
        element.getAttribute('data-track-click') ||
        element.getAttribute('aria-label') ||
        element.textContent ||
        ''
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 60);
      if (!label) return;
      sendEvent({ event_type: 'click', page: pageRef.current, label });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Elements marked with data-track-hover report the first time a visit hovers them.
  useEffect(() => {
    const seen = new Set();
    const onOver = (event) => {
      if (pageRef.current.startsWith('/admin')) return;
      const element = event.target.closest?.('[data-track-hover]');
      const label = element?.getAttribute('data-track-hover');
      if (!label || seen.has(label)) return;
      seen.add(label);
      sendEvent({ event_type: 'hover', page: pageRef.current, label });
    };

    document.addEventListener('mouseover', onOver, true);
    return () => document.removeEventListener('mouseover', onOver, true);
  }, [pathname]);

  return null;
}