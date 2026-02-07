import React from 'react';
import { AlertTriangle, Zap, Activity, TrendingDown } from 'lucide-react';

/**
 * 404 Error Page Component
 * Not found page for invalid routes
 */
function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-cosmic flex items-center justify-center px-4">
      <div className="text-center">
        <AlertTriangle className="w-24 h-24 text-cosmic-purple mx-auto mb-6" />
        <h1 className="text-5xl font-bold text-white mb-2">404</h1>
        <p className="text-2xl text-cosmic-cyan mb-4">Page Not Found</p>
        <p className="text-gray-400 mb-8 max-w-md">
          The asteroid you're looking for has drifted away from this orbit. Let's get you back on track.
        </p>
        <a
          href="/dashboard"
          className="px-6 py-3 bg-cosmic-purple hover:bg-cosmic-cyan text-white rounded-lg font-semibold transition"
        >
          Return to Dashboard
        </a>
      </div>
    </div>
  );
}

export default NotFound;
