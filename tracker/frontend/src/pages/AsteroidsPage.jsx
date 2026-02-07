import { useEffect, useState } from 'react';
import { useAsteroidStore } from '../store/store';
import { useWatchlistStore } from '../store/store';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { Search, Heart, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

/**
 * Asteroids search and browse page
 */
function AsteroidsPage() {
  const { asteroids, isLoading, searchAsteroids } = useAsteroidStore();
  const { addToWatchlist } = useWatchlistStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ hazardous: false, minRiskScore: '' });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.warning('Enter a search query');
      return;
    }

    const filterObj = {};
    if (filters.hazardous) filterObj.hazardous = true;
    if (filters.minRiskScore) filterObj.minRiskScore = parseInt(filters.minRiskScore);

    await searchAsteroids(searchQuery, filterObj);
  };

  const handleAddToWatchlist = async (asteroid) => {
    try {
      await addToWatchlist({
        asteroidId: asteroid._id,
        nasaId: asteroid.nasaId,
        asteroidName: asteroid.name,
        alertSettings: { enabled: true }
      });
      toast.success(`Added ${asteroid.name} to watchlist`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add to watchlist');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Asteroids Database</h1>
        <p className="text-gray-400">Search and explore near-Earth objects</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search asteroids by name or ID..."
              className="w-full px-4 py-3 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition pl-10"
            />
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-cosmic-purple hover:bg-cosmic-blue rounded-lg text-white font-semibold transition disabled:opacity-50"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Filters */}
        <div className="mt-4 flex gap-4 flex-wrap">
          <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.hazardous}
              onChange={(e) => setFilters(prev => ({ ...prev, hazardous: e.target.checked }))}
              className="w-4 h-4"
            />
            <span className="text-sm">Hazardous Only</span>
          </label>

          <select
            value={filters.minRiskScore}
            onChange={(e) => setFilters(prev => ({ ...prev, minRiskScore: e.target.value }))}
            className="px-3 py-1 bg-space-800 border border-cosmic-purple border-opacity-30 rounded text-gray-300 text-sm focus:outline-none"
          >
            <option value="">All Risk Levels</option>
            <option value="25">Medium+</option>
            <option value="50">High+</option>
            <option value="75">Critical+</option>
          </select>
        </div>
      </form>

      {/* Results */}
      {isLoading && searchQuery && (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {asteroids.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {asteroids.map((asteroid) => (
            <div
              key={asteroid._id}
              className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6 hover:border-cosmic-cyan hover:shadow-lg hover:shadow-cosmic-cyan/20 transition group"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-cosmic-cyan transition">
                    {asteroid.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{asteroid.nasaId}</p>
                </div>
                {asteroid.hazardous && (
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                )}
              </div>

              {/* Data */}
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
                    <p>
                      <span className="text-gray-500">Velocity:</span>{' '}
                      {asteroid.closeApproaches[0].velocity.kmPerSecond.toFixed(2)} km/s
                    </p>
                  </>
                )}
              </div>

              {/* Risk Badge */}
              <div className="mb-4">
                <RiskBadge level={asteroid.riskScore.category} score={asteroid.riskScore.value} />
              </div>

              {/* Add to Watchlist Button */}
              <button
                onClick={() => handleAddToWatchlist(asteroid)}
                className="w-full px-4 py-2 bg-cosmic-purple hover:bg-cosmic-cyan text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Add to Watchlist
              </button>
            </div>
          ))}
        </div>
      )}

      {!isLoading && searchQuery && asteroids.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No asteroids found. Try a different search.</p>
        </div>
      )}

      {!searchQuery && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">Enter a search query to find asteroids</p>
        </div>
      )}
    </div>
  );
}

export default AsteroidsPage;
