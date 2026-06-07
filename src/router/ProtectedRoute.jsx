import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/ui/Spinner';

/**
 * Wraps admin routes — redirects unauthenticated users to /admin (login page).
 * Shows a spinner while the auth session is being resolved.
 */
export default function ProtectedRoute() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-stone-50">
        <Spinner size="lg" />
      </div>
    );
  }

  return session ? <Outlet /> : <Navigate to="/admin" replace />;
}
