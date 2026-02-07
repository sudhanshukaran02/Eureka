import { useEffect } from 'react';
import { useWatchlistStore, useAlertStore } from '../store/store';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { Trash2, Bell, Eye } from 'lucide-react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

/**
 * Watchlist page - user's tracked asteroids
 */
function WatchlistPage() {
  const { watchlist, isLoading, fetchWatchlist, removeFromWatchlist } = useWatchlistStore();

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleRemove = async (watchlistId, asteroidName) => {
    try {
      await removeFromWatchlist(watchlistId);
      toast.success(`Removed ${asteroidName} from watchlist`);
    } catch (error) {
      toast.error('Failed to remove from watchlist');
    }
  };

  if (isLoading && watchlist.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">My Watchlist</h1>
        <p className="text-gray-400">
          Tracking {watchlist.length} asteroid{watchlist.length !== 1 ? 's' : ''}
        </p>
      </div>

      {watchlist.length === 0 ? (
        <div className="text-center py-12 bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg">
          <Eye className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No asteroids in your watchlist yet</p>
          <p className="text-gray-500 text-sm mt-2">Search and add asteroids to keep track of them</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map((item) => {
            const asteroid = item.asteroidId;
            return (
              <div
                key={item._id}
                className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6 hover:border-cosmic-cyan transition group"
              >
                {/* Header */}
                <h3 className="text-lg font-bold text-white group-hover:text-cosmic-cyan transition mb-3">
                  {asteroid?.name || item.asteroidName}
                </h3>

                {/* Data */}
                {asteroid && (
                  <div className="space-y-2 text-sm text-gray-400 mb-4">
                    <p>
                      <span className="text-gray-500">Diameter:</span>{' '}
                      {asteroid.physicalData?.diameter?.estimated?.toFixed(2) || 'N/A'} km
                    </p>
                    {asteroid.closeApproaches[0] && (
                      <>
                        <p>
                          <span className="text-gray-500">Next Approach:</span>{' '}
                          {dayjs(asteroid.closeApproaches[0].date).format('MMM DD, YYYY')}
                        </p>
                        <p>
                          <span className="text-gray-500">Distance:</span>{' '}
                          {(asteroid.closeApproaches[0].missDistance.kilometers / 1000000).toFixed(2)}M km
                        </p>
                      </>
                    )}
                  </div>
                )}

                {/* Risk Badge */}
                {asteroid && (
                  <div className="mb-4">
                    <RiskBadge
                      level={asteroid.riskScore.category}
                      score={asteroid.riskScore.value}
                    />
                  </div>
                )}

                {/* Alert Status */}
                <div className="flex items-center gap-2 mb-4 text-sm">
                  <Bell className={`w-4 h-4 ${item.alertSettings?.enabled ? 'text-cosmic-cyan' : 'text-gray-600'}`} />
                  <span className="text-gray-400">
                    {item.alertSettings?.enabled ? 'Alerts enabled' : 'Alerts disabled'}
                  </span>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item._id, asteroid?.name || item.asteroidName)}
                  className="w-full px-4 py-2 bg-red-900 bg-opacity-50 hover:bg-red-800 text-red-200 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default WatchlistPage;
