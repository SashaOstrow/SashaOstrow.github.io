import { base44 } from '@/api/base44Client';

const SESSION_KEY = 'cc_analytics_session';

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

// Fire-and-forget: a failed tracking call must never affect the page.
export const sendEvent = (event) => {
  base44.entities.PageEvent.create({ ...event, session_id: getSessionId() }).catch(() => {});
};

export const pageName = (path) => {
  if (!path || path === '/') return 'Home';
  const clean = path.replace(/^\//, '');
  if (clean.startsWith('projects/')) return clean.replace('projects/', 'Project: ');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
};