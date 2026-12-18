import { useCallback, useEffect, useState } from 'react';

const KEY = 'admin_overlay_hidden';
const EVENT = 'admin-overlay-change';

const read = () => {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

// Lets the owner leave admin view: the corner pill and the click badges hide
// until the admin pages are opened again.
export default function useAdminOverlay() {
  const [hidden, setHidden] = useState(read);

  useEffect(() => {
    const onChange = () => setHidden(read());
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  const setOverlayHidden = useCallback((value) => {
    try {
      sessionStorage.setItem(KEY, value ? '1' : '0');
    } catch {
      // session storage can be blocked; the overlays simply stay as they are
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [hidden, setOverlayHidden];
}