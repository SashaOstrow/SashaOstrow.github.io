import { base44 } from '@/api/base44Client';
import { getVisitorLocation } from '@/lib/visitorLocation';

const SESSION_KEY = 'cc_analytics_session';
const VISITOR_KEY = 'cc_analytics_visitor';
const REFERRER_KEY = 'cc_analytics_referrer';

const getSessionId = () => {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return 'unknown';
  }
};

// Kept in the browser so a second visit can be recognised as a returning visitor.
const getVisitorId = () => {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return 'unknown';
  }
};

// Fire-and-forget: a failed tracking call must never affect the page.
// Visitors on an excluded IP (the owner's own devices) are never recorded.
export const sendEvent = async (event) => {
  const { exclude } = await getVisitorLocation();
  if (exclude) return;
  base44.entities.PageEvent.create({
    ...event,
    session_id: getSessionId(),
    visitor_id: getVisitorId(),
  }).catch(() => {});
};

export const deviceLabel = () => {
  const ua = navigator.userAgent;
  if (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return 'Tablet';
  if (/Mobi|iPhone|iPod|Android/i.test(ua)) return 'Phone';
  return 'Desktop';
};

export const browserLabel = () => {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return 'Edge';
  if (/OPR\//.test(ua)) return 'Opera';
  if (/Firefox\//.test(ua)) return 'Firefox';
  if (/Chrome\//.test(ua)) return 'Chrome';
  if (/Safari\//.test(ua)) return 'Safari';
  return 'Other';
};

// Where this visit started: recorded once per visit, later pages count as Internal.
export const referrerLabel = () => {
  try {
    if (sessionStorage.getItem(REFERRER_KEY)) return 'Internal';
    let source = 'Direct';
    if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, '');
      source = host === window.location.hostname ? 'Internal' : host;
    }
    sessionStorage.setItem(REFERRER_KEY, source);
    return source;
  } catch {
    return 'Direct';
  }
};

export const pageName = (path) => {
  if (!path || path === '/') return 'Home';
  const clean = path.replace(/^\//, '');
  if (clean.startsWith('projects/')) return clean.replace('projects/', 'Project: ');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
};

export const formatDuration = (seconds) => {
  const total = Math.round(seconds || 0);
  if (total < 60) return `${total}s`;
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return rest ? `${minutes}m ${rest}s` : `${minutes}m`;
};