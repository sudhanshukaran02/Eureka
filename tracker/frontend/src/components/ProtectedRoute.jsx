import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/store';

function ProtectedRoute() {

  const { token } = useAuthStore();

  // Not logged in → go to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Logged in → render page
  return <Outlet />;
}

export default ProtectedRoute;
