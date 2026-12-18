import { base44 } from '@/api/base44Client';

const CACHE_KEY = 'cc_visitor_location';
const EMPTY = { country: '', city: '', region: '', org: '', exclude: false };

let pending = null;

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// Called after the owner changes their own exclusion, so the next event checks again.
export const clearVisitorLocationCache = () => {
  pending = null;
  try {
    sessionStorage.removeItem(CACHE_KEY);
  } catch {
    // storage unavailable: nothing to clear
  }
};

// One lookup per browser session; the coarse location is attached to page views,
// and `exclude` tells the tracker to leave this visitor's events out entirely.
export const getVisitorLocation = () => {
  const cached = readCache();
  if (cached) return Promise.resolve(cached);

  if (!pending) {
    pending = base44.functions
      .invoke('getVisitorLocation', {})
      .then((response) => {
        const location = {
          country: response.data?.country || '',
          city: response.data?.city || '',
          region: response.data?.region || '',
          org: response.data?.org || '',
          exclude: Boolean(response.data?.exclude),
        };
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(location));
        } catch {
          // storage unavailable: still return the location
        }
        return location;
      })
      .catch(() => EMPTY)
      .finally(() => {
        pending = null;
      });
  }
  return pending;
};