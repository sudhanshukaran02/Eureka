import { useEffect, useState } from 'react';
import { useAsteroidStore, useAlertStore } from '../store/store';
import { onNewAlert } from '../services/socketService';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { TrendingUp, AlertTriangle, Eye } from 'lucide-react';
import dayjs from 'dayjs';

function DashboardPage() {

  const {
    upcomingApproaches,
    hazardousAsteroids,
    stats,
    isLoading,
    fetchUpcomingApproaches,
    fetchHazardousAsteroids,
    fetchAsteroidStats
  } = useAsteroidStore();

  const {
    alerts,
    unreadCount,
    fetchAlerts,
    addAlert
  } = useAlertStore();

  const [newAlert, setNewAlert] = useState(null);

  useEffect(() => {

    fetchUpcomingApproaches(10);
    fetchHazardousAsteroids(5);
    fetchAsteroidStats();
    fetchAlerts(5);

    const unsubscribe = onNewAlert((alert) => {
      addAlert(alert);
      setNewAlert(alert);
      setTimeout(() => setNewAlert(null), 5000);
    });

    return unsubscribe;

  }, []);

  if (isLoading && upcomingApproaches.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 text-white">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Real-time asteroid monitoring and threat analysis
        </p>
      </div>

      {/* Live Alert */}
      {newAlert && (
        <div className="bg-red-900 border border-red-500 rounded-lg p-4 animate-pulse">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 mt-1" />
            <div>
              <h3 className="font-bold text-red-200">
                ⚠️ Close Approach Alert!
              </h3>
              <p className="text-red-100 text-sm">
                {newAlert?.message || "New asteroid alert"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <StatCard title="Total Tracked" value={stats.total} icon={<Eye />} color="cyan" />
          <StatCard title="Hazardous" value={stats.hazardous} icon={<AlertTriangle />} color="red" />
          <StatCard title="Safe" value={stats.safe} icon={<TrendingUp />} color="green" />
          <StatCard
            title="Avg Risk Score"
            value={stats.averageRiskScore.toFixed(0)}
            icon={<TrendingUp />}
            color="purple"
          />

        </div>
      )}

      {/* Upcoming */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Upcoming Close Approaches
        </h2>

        <div className="bg-slate-900 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-6 py-3 text-left">Asteroid</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Distance (M km)</th>
                <th className="px-6 py-3 text-left">Velocity</th>
                <th className="px-6 py-3 text-left">Risk</th>
              </tr>
            </thead>

            <tbody>
              {upcomingApproaches?.map((approach, idx) => (
                <tr key={idx} className="border-b border-slate-800">
                  <td className="px-6 py-4">{approach.asteroidName}</td>

                  <td className="px-6 py-4">
                    {dayjs(approach.date).format('MMM DD, YYYY')}
                  </td>

                  <td className="px-6 py-4">
                    {(approach.missDistance.kilometers / 1000000).toFixed(2)}
                  </td>

                  <td className="px-6 py-4">
                    {approach.velocity.kmPerSecond.toFixed(2)} km/s
                  </td>

                  <td className="px-6 py-4">
                    <RiskBadge
                      level={approach.riskScore.category}
                      score={approach.riskScore.value}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}


/* ✅ FIXED Stat Card (NO dynamic Tailwind classes) */
function StatCard({ title, value, icon, color }) {

  const colorMap = {
    cyan: "text-cyan-400",
    red: "text-red-400",
    green: "text-green-400",
    purple: "text-purple-400"
  };

  return (
    <div className="bg-slate-900 rounded-lg p-6">
      <div className="flex items-center justify-between">

        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className={`text-3xl font-bold ${colorMap[color]}`}>
            {value}
          </p>
        </div>

        <div className={`${colorMap[color]} opacity-40`}>
          {icon}
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;
