import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

export default function ProtectedRoute({ children, requireProvider = false }) {
  const { isAuthenticated, isProvider, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return <Loader label="Checking your session…" />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (requireProvider && !isProvider) {
    return <Navigate to="/" replace />;
  }
  return children;
}
