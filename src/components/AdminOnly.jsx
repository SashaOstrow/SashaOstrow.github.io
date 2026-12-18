import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';

// Keeps the admin pages invisible: anyone who is not a signed-in admin is sent
// to the login page instead of being told an admin area exists. After signing
// in, the login page returns them to the page they asked for.
export default function AdminOnly({ children }) {
  const { user, isLoadingAuth, authChecked } = useAuth();
  const { pathname } = useLocation();

  if (isLoadingAuth || !authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-foreground" />
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return <Navigate to={`/login?returnTo=${encodeURIComponent(pathname)}`} replace />;
  }

  return children;
}