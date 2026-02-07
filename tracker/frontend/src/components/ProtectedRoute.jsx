import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/store';

/**
 * Protected route component - redirects to login if not authenticated
 */
function ProtectedRoute() {
  const { token } = useAuthStore();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return null;
}

export default ProtectedRoute;
