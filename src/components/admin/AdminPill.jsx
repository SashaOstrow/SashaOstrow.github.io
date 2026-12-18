import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';

const AUTH_PATHS = ['/login', '/register', '/forgot-password', '/reset-password', '/mfa'];

// A pill that stays in the corner for the owner, switching between the site
// and the admin control pages.
export default function AdminPill() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  if (user?.role !== 'admin' || AUTH_PATHS.includes(pathname)) return null;

  const inAdmin = pathname.startsWith('/admin');

  return (
    <Link
      to={inAdmin ? '/' : '/admin/analytics'}
      className="fixed bottom-6 right-6 z-[9998] inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-body text-xs font-semibold text-background shadow-lg ring-1 ring-background/40 transition-transform hover:scale-105"
    >
      {inAdmin ? <ArrowLeft className="h-3.5 w-3.5" /> : <LayoutDashboard className="h-3.5 w-3.5" />}
      {inAdmin ? 'Back to site' : 'Admin control'}
    </Link>
  );
}