import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import useAdminOverlay from '@/lib/useAdminOverlay';

const AUTH_PATHS = ['/login', '/register', '/forgot-password', '/reset-password', '/mfa'];

// A pill that stays in the corner for the owner and opens the admin controls.
export default function AdminPill() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [hidden, setOverlayHidden] = useAdminOverlay();
  const [open, setOpen] = useState(false);
  const pillRef = useRef(null);

  // Opening the admin pages always brings the controls back.
  useEffect(() => {
    if (pathname.startsWith('/admin')) setOverlayHidden(false);
  }, [pathname, setOverlayHidden]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!pillRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (user?.role !== 'admin' || AUTH_PATHS.includes(pathname) || hidden) return null;

  const exitAdmin = () => {
    setOpen(false);
    navigate('/');
    setOverlayHidden(true);
  };

  return (
    <div ref={pillRef} className="fixed bottom-6 right-6 z-[9998] flex flex-col items-end gap-2 font-body">
      {open && (
        <div className="w-48 overflow-hidden rounded-xl border border-border bg-card p-1 shadow-xl">
          <Link
            to="/admin/analytics"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-card-foreground transition-colors hover:bg-muted"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            See analytics
          </Link>
          <button
            type="button"
            onClick={exitAdmin}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-card-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit admin control
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((shown) => !shown)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background shadow-lg ring-1 ring-background/40 transition-transform hover:scale-105"
      >
        <LayoutDashboard className="h-3.5 w-3.5" />
        Admin control
      </button>
    </div>
  );
}