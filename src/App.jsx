import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import AnalyticsTracker from '@/components/analytics/AnalyticsTracker';
import AdminClickCounts from '@/components/analytics/AdminClickCounts';
import PageStatsBar from '@/components/analytics/PageStatsBar';
import AdminPill from '@/components/admin/AdminPill';
import LoginWatcher from '@/components/admin/LoginWatcher';
import Home from '@/pages/Home';
import Profile from '@/pages/Profile';
import EditProfile from '@/pages/EditProfile';
import Mfa from '@/pages/Mfa';
import UShare from '@/pages/UShare';
import Photography from '@/pages/Photography';
import ProjectPreview from '@/pages/ProjectPreview';
import About from '@/pages/About';
import AdminAnalytics from '@/pages/AdminAnalytics';
import VisitorDetail from '@/pages/VisitorDetail';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import AdminOnly from '@/components/AdminOnly';
// Add page imports here

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects/u-share" element={<UShare />} />
      <Route path="/projects/photography" element={<Photography />} />
      <Route path="/projects/preview/:id" element={<ProjectPreview />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/admin" element={<Navigate to="/admin/analytics" replace />} />
      <Route
        path="/admin/analytics"
        element={
          <AdminOnly>
            <AdminAnalytics />
          </AdminOnly>
        }
      />
      <Route
        path="/admin/analytics/visitors/:visitorId"
        element={
          <AdminOnly>
            <VisitorDetail />
          </AdminOnly>
        }
      />
      {/* Add your page Route elements here */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AnalyticsTracker />
          <AdminClickCounts />
          <PageStatsBar />
          <AdminPill />
          <LoginWatcher />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App