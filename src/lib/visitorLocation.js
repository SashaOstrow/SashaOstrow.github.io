import { base44 } from '@/api/base44Client';

const CACHE_KEY = 'cc_visitor_location';
const EMPTY = { country: '', city: '', region: '', org: '' };

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// One lookup per browser session; the coarse location is attached to page views.
export const getVisitorLocation = async () => {
  const cached = readCache();
  if (cached) return cached;

  try {
    const response = await base44.functions.invoke('getVisitorLocation', {});
    const location = {
      country: response.data?.country || '',
      city: response.data?.city || '',
      region: response.data?.region || '',
      org: response.data?.org || '',
    };
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(location));
    } catch {
      // storage unavailable: still return the location
    }
    return location;
  } catch {
    return EMPTY;
  }
};