import './styles/index.css';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AsteroidsPage from './pages/AsteroidsPage';
import WatchlistPage from './pages/WatchlistPage';
import AlertsPage from './pages/AlertsPage';
import AsteroidDetailsPage from './pages/AsteroidDetailsPage';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Store
import { useAuthStore } from './store/store';
import { initializeSocket } from './services/socketService';

function App() {
  const { token, user, fetchCurrentUser } = useAuthStore();

  // Initialize socket connection when user logs in
  useEffect(() => {
    if (token && user) {
      initializeSocket(user._id);
    }
  }, [token, user]);

  // Restore user session on app load
  useEffect(() => {
    if (token && !user) {
      fetchCurrentUser();
    }
  }, [token, user, fetchCurrentUser]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-cosmic">
        {token && <Navbar />}
        <main className={token ? 'pt-16' : ''}>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/asteroids" element={<AsteroidsPage />} />
              <Route path="/asteroids/:id" element={<AsteroidDetailsPage />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
            </Route>

            {/* Redirect */}
            <Route path="/" element={<Navigate to={token ? '/dashboard' : '/login'} />} />
          </Routes>
        </main>

        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          theme="dark"
          limit={3}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
