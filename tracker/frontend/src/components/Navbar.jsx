import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Menu, X, Bell, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/store';
import { useAlertStore } from '../store/store';

/**
 * Navigation bar component - visible when logged in
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { unreadCount } = useAlertStore();

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Asteroids', path: '/asteroids' },
    { label: 'Watchlist', path: '/watchlist' },
    { label: 'Alerts', path: '/alerts', badge: unreadCount }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-space-900 bg-opacity-95 border-b border-cosmic-purple border-opacity-30 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <Zap className="w-8 h-8 text-cosmic-purple group-hover:text-cosmic-cyan transition" />
            <span className="text-xl font-bold text-white group-hover:text-cosmic-cyan transition">
              Cosmic Watch
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-gray-300 hover:text-cosmic-cyan transition font-medium flex items-center gap-2"
              >
                {link.label}
                {link.badge && link.badge > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Alerts Icon */}
            <Link
              to="/alerts"
              className="relative p-2 text-gray-300 hover:text-cosmic-cyan transition hidden sm:block"
            >
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 w-2 h-2 rounded-full animate-pulse" />
              )}
            </Link>

            {/* User Menu */}
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-cosmic-cyan transition">
                {user?.username}
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-space-900 border border-cosmic-purple border-opacity-30 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-cosmic-cyan hover:bg-space-800 flex items-center gap-2 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-300 hover:text-cosmic-cyan transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-space-800 border-b border-cosmic-purple border-opacity-30">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-3 py-2 text-gray-300 hover:text-cosmic-cyan transition font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
