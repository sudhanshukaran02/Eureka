import { useEffect, useState } from 'react';
import { useAsteroidStore, useAlertStore } from '../store/store';
import { onNewAlert } from '../services/socketService';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { TrendingUp, AlertTriangle, Eye } from 'lucide-react';
import dayjs from 'dayjs';

/**
 * Dashboard page - main overview of asteroid threats and alerts
 */
function DashboardPage() {
  const { upcomingApproaches, hazardousAsteroids, stats, isLoading, fetchUpcomingApproaches, fetchHazardousAsteroids, fetchAsteroidStats } = useAsteroidStore();
  const { alerts, unreadCount, fetchAlerts, addAlert } = useAlertStore();
  const [newAlert, setNewAlert] = useState(null);

  useEffect(() => {
    // Fetch initial data
    fetchUpcomingApproaches(10);
    fetchHazardousAsteroids(5);
    fetchAsteroidStats();
    fetchAlerts(5);

    // Listen for new alerts
    const unsubscribe = onNewAlert((alert) => {
      addAlert(alert);
      setNewAlert(alert);
      setTimeout(() => setNewAlert(null), 5000);
    });

    return unsubscribe;
  }, []);

  if (isLoading && upcomingApproaches.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Real-time asteroid monitoring and threat analysis</p>
      </div>

      {/* Live Alert Notification */}
      {newAlert && (
        <div className="bg-gradient-danger border border-red-500 border-opacity-50 rounded-lg p-4 animate-pulse">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-red-200">
                {newAlert.type === 'close_approach' ? '⚠️ Close Approach Alert!' : '🔔 New Alert'}
              </h3>
              <p className="text-red-100 text-sm">{newAlert.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-space-900 bg-opacity-50 border border-cosmic-cyan border-opacity-30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Tracked</p>
                <p className="text-3xl font-bold text-cosmic-cyan">{stats.total}</p>
              </div>
              <Eye className="w-12 h-12 text-cosmic-cyan opacity-30" />
            </div>
          </div>

          <div className="bg-space-900 bg-opacity-50 border border-red-500 border-opacity-30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Hazardous</p>
                <p className="text-3xl font-bold text-red-400">{stats.hazardous}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-red-500 opacity-30" />
            </div>
          </div>

          <div className="bg-space-900 bg-opacity-50 border border-green-500 border-opacity-30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Safe</p>
                <p className="text-3xl font-bold text-green-400">{stats.safe}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-30" />
            </div>
          </div>

          <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Avg Risk Score</p>
                <p className="text-3xl font-bold text-cosmic-purple">{stats.averageRiskScore.toFixed(0)}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-cosmic-purple opacity-30" />
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Close Approaches */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Upcoming Close Approaches</h2>
        <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cosmic-purple border-opacity-30 bg-space-800 bg-opacity-50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Asteroid</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Distance (M km)</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Velocity</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Risk</th>
                </tr>
              </thead>
              <tbody>
                {upcomingApproaches.slice(0, 10).map((approach, idx) => (
                  <tr key={idx} className="border-b border-cosmic-purple border-opacity-20 hover:bg-space-800 hover:bg-opacity-30 transition">
                    <td className="px-6 py-4 text-white font-medium">{approach.asteroidName}</td>
                    <td className="px-6 py-4 text-gray-300">{dayjs(approach.date).format('MMM DD, YYYY')}</td>
                    <td className="px-6 py-4 text-gray-300">{(approach.missDistance.kilometers / 1000000).toFixed(2)}</td>
                    <td className="px-6 py-4 text-gray-300">{approach.velocity.kmPerSecond.toFixed(2)} km/s</td>
                    <td className="px-6 py-4">
                      <RiskBadge level={approach.riskScore.category} score={approach.riskScore.value} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Hazardous Asteroids */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Most Hazardous Asteroids</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hazardousAsteroids.slice(0, 6).map((asteroid) => (
            <div
              key={asteroid._id}
              className="bg-space-900 bg-opacity-50 border border-red-500 border-opacity-30 rounded-lg p-6 hover:border-red-400 transition group cursor-pointer"
            >
              <h3 className="text-lg font-bold text-white group-hover:text-red-300 transition mb-2">
                {asteroid.name}
              </h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>
                  <span className="text-gray-500">Diameter:</span>{' '}
                  {asteroid.physicalData?.diameter?.estimated?.toFixed(2) || 'N/A'} km
                </p>
                <p>
                  <span className="text-gray-500">Next Approach:</span>{' '}
                  {asteroid.closeApproaches[0]
                    ? dayjs(asteroid.closeApproaches[0].date).format('MMM DD, YYYY')
                    : 'N/A'}
                </p>
              </div>
              <div className="mt-4">
                <RiskBadge level={asteroid.riskScore.category} score={asteroid.riskScore.value} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Alerts */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Recent Alerts</h2>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {unreadCount} New
            </span>
          )}
        </div>
        <div className="space-y-3">
          {alerts.slice(0, 5).map((alert) => (
            <div
              key={alert._id}
              className={`bg-space-900 bg-opacity-50 border rounded-lg p-4 transition ${
                !alert.isRead
                  ? 'border-cosmic-cyan border-opacity-50'
                  : 'border-cosmic-purple border-opacity-20'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-white">
                    {alert.asteroidName} - {alert.alertType.replace(/_/g, ' ').toUpperCase()}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {dayjs(alert.createdAt).format('MMM DD, YYYY HH:mm')}
                  </p>
                </div>
                {!alert.isRead && (
                  <div className="w-2 h-2 bg-cosmic-cyan rounded-full mt-2 flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
