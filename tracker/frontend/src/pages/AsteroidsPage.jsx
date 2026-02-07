import { useState } from 'react';
import { useAsteroidStore, useWatchlistStore } from '../store/store';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { Search, Heart, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

function AsteroidsPage() {

  const { asteroids = [], isLoading, searchAsteroids } = useAsteroidStore();
  const { addToWatchlist } = useWatchlistStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    hazardous: false,
    minRiskScore: ''
  });

  //////////////////////////////////////////////////////
  // ⭐ SEARCH HANDLER (Bulletproof)
  //////////////////////////////////////////////////////
  const handleSearch = async (e) => {

    e.preventDefault();

    if (!searchQuery.trim()) {
      toast.warning('Enter a search query');
      return;
    }

    try {

      const filterObj = {};

      if (filters.hazardous) filterObj.hazardous = true;
      if (filters.minRiskScore)
        filterObj.minRiskScore = Number(filters.minRiskScore);

      console.log("SEARCHING:", searchQuery, filterObj);

      await searchAsteroids(searchQuery, filterObj);

    } catch (err) {

      console.error("Search failed:", err);
      toast.error("Search failed — check backend");

    }
  };

  //////////////////////////////////////////////////////
  // ⭐ WATCHLIST
  //////////////////////////////////////////////////////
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

      toast.error(
        error.response?.data?.error || 'Failed to add to watchlist'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">
          Asteroids Database
        </h1>
        <p className="text-gray-400">
          Search and explore near-Earth objects
        </p>
      </div>

      {/* SEARCH */}
      <form
        onSubmit={handleSearch}
        className="bg-space-900 border border-cosmic-purple border-opacity-30 rounded-lg p-6"
      >

        <div className="flex gap-4 flex-col md:flex-row">

          <div className="flex-1 relative">

            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search asteroids by name or NASA ID..."
              className="w-full px-4 py-3 pl-10 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan"
            />

          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-cosmic-purple hover:bg-cosmic-blue rounded-lg text-white font-semibold transition disabled:opacity-50"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>

        </div>

        {/* FILTERS */}
        <div className="mt-4 flex gap-4 flex-wrap">

          <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.hazardous}
              onChange={(e) =>
                setFilters(prev => ({
                  ...prev,
                  hazardous: e.target.checked
                }))
              }
            />
            <span className="text-sm">Hazardous Only</span>
          </label>

          <select
            value={filters.minRiskScore}
            onChange={(e) =>
              setFilters(prev => ({
                ...prev,
                minRiskScore: e.target.value
              }))
            }
            className="px-3 py-1 bg-space-800 border border-cosmic-purple border-opacity-30 rounded text-gray-300 text-sm"
          >
            <option value="">All Risk Levels</option>
            <option value="25">Medium+</option>
            <option value="50">High+</option>
            <option value="75">Critical+</option>
          </select>

        </div>
      </form>

      {/* LOADING */}
      {isLoading && (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {/* RESULTS */}
      {!isLoading && asteroids.length > 0 && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {asteroids.map((asteroid) => {

            const approach = asteroid?.closeApproaches?.[0];

            return (
              <div
                key={asteroid._id}
                className="bg-space-900 border border-cosmic-purple border-opacity-30 rounded-lg p-6 hover:border-cosmic-cyan transition"
              >

                <div className="flex justify-between mb-4">

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {asteroid.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {asteroid.nasaId}
                    </p>
                  </div>

                  {asteroid.hazardous && (
                    <AlertCircle className="text-red-500" />
                  )}

                </div>

                <div className="text-sm text-gray-400 space-y-1 mb-4">

                  <p>
                    Diameter:{" "}
                    {asteroid?.physicalData?.diameter?.estimated?.toFixed?.(2) || "N/A"} km
                  </p>

                  {approach && (
                    <>
                      <p>
                        Next Approach: {dayjs(approach.date).format('MMM DD, YYYY')}
                      </p>
                      <p>
                        Distance: {(approach.missDistance.kilometers / 1000000).toFixed(2)}M km
                      </p>
                      <p>
                        Velocity: {approach.velocity.kmPerSecond.toFixed(2)} km/s
                      </p>
                    </>
                  )}

                </div>

                <RiskBadge
                  level={asteroid?.riskScore?.category || "low"}
                  score={asteroid?.riskScore?.value || 0}
                />

                <button
                  onClick={() => handleAddToWatchlist(asteroid)}
                  className="mt-4 w-full px-4 py-2 bg-cosmic-purple hover:bg-cosmic-cyan rounded-lg text-white flex items-center justify-center gap-2"
                >
                  <Heart className="w-4 h-4" />
                  Add to Watchlist
                </button>

              </div>
            );
          })}
        </div>
      )}

      {/* EMPTY */}
      {!isLoading && searchQuery && asteroids.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No asteroids found. Try another search.
        </div>
      )}

    </div>
  );
}

export default AsteroidsPage;
