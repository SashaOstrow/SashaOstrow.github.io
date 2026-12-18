import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import useAdminOverlay from '@/lib/useAdminOverlay';

const labelOf = (el) =>
  (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);

// While the owner is signed in, every link and button visitors have clicked
// carries a small badge with how many times it was clicked.
export default function AdminClickCounts() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isAdmin = user?.role === 'admin';
  const [hidden] = useAdminOverlay();
  const [counts, setCounts] = useState(null);
  const [badges, setBadges] = useState([]);
  const layerRef = useRef(null);
  const nodes = useRef(new Map());
  const matches = useRef([]);

  useEffect(() => {
    if (!isAdmin || hidden) return;
    base44.entities.PageEvent.aggregate({ query: { event_type: 'click' }, groupBy: 'label' })
      .then(({ rows }) => {
        const totals = {};
        rows.forEach((row) => {
          if (row.label) totals[row.label] = row.count;
        });
        setCounts(totals);
      })
      .catch(() => {});
  }, [isAdmin, hidden]);

  useEffect(() => {
    if (!isAdmin || hidden || !counts || pathname.startsWith('/admin')) {
      matches.current = [];
      setBadges([]);
      return;
    }

    let frame = 0;
    let rescan = 0;

    const place = () => {
      frame = 0;
      matches.current.forEach(({ id, el }) => {
        const node = nodes.current.get(id);
        if (!node) return;
        const rect = el.getBoundingClientRect();
        const onScreen =
          rect.width > 0 && rect.height > 0 && rect.bottom > -40 && rect.top < window.innerHeight + 40;
        node.style.opacity = onScreen ? '1' : '0';
        if (!onScreen) return;
        // Sit just above the element's right corner so the number never covers
        // the button it belongs to, or the controls next to it.
        const x = Math.round(rect.right + 2);
        const y = Math.round(rect.top - 3);
        node.style.transform =
          y > 18
            ? `translate(${x}px, ${y}px) translate(-100%, -100%)`
            : `translate(${x}px, ${Math.round(rect.bottom + 3)}px) translate(-100%, 0)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    const scan = () => {
      rescan = 0;
      const found = [];
      document.querySelectorAll('a, button').forEach((el) => {
        const label = labelOf(el);
        const count = label ? counts[label] : 0;
        if (!count) return;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        found.push({ id: `${label}#${found.length}`, count, el });
      });
      matches.current = found;
      setBadges(found.map(({ id, count }) => ({ id, count })));
      window.setTimeout(schedule, 0);
    };

    const scheduleScan = () => {
      if (!rescan) rescan = window.setTimeout(scan, 300);
    };

    scan();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('scroll', schedule, true);
    const observer = new MutationObserver((records) => {
      const outside = records.some((record) => !layerRef.current?.contains(record.target));
      if (outside) scheduleScan();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = setInterval(scan, 3000);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (rescan) clearTimeout(rescan);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('scroll', schedule, true);
      observer.disconnect();
      clearInterval(timer);
    };
  }, [isAdmin, hidden, counts, pathname]);

  if (hidden || !badges.length) return null;

  return createPortal(
    <div ref={layerRef} className="pointer-events-none fixed inset-0 z-[9999]">
      {badges.map((badge) => (
        <span
          key={badge.id}
          ref={(node) => {
            if (node) nodes.current.set(badge.id, node);
            else nodes.current.delete(badge.id);
          }}
          style={{ transform: 'translate(-9999px, -9999px)' }}
          className="absolute left-0 top-0 rounded-full bg-foreground px-1.5 py-0.5 font-body text-[10px] font-semibold leading-none text-background shadow-md ring-1 ring-background/40"
        >
          {badge.count}
        </span>
      ))}
    </div>,
    document.body
  );
}