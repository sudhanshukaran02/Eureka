import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAsteroidStore } from '../store/store';
import { useWatchlistStore } from '../store/store';
import LoadingSpinner from '../components/LoadingSpinner';
import RiskBadge from '../components/RiskBadge';
import { Heart, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

/**
 * Asteroid details page
 */
function AsteroidDetailsPage() {
  const { id } = useParams();
  const { asteroids, selectedAsteroid, setSelectedAsteroid } = useAsteroidStore();
  const { addToWatchlist } = useWatchlistStore();

  useEffect(() => {
    if (asteroids.length > 0) {
      const asteroid = asteroids.find(a => a._id === id);
      if (asteroid) {
        setSelectedAsteroid(asteroid);
      }
    }
  }, [id, asteroids]);

  if (!selectedAsteroid) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const asteroid = selectedAsteroid;

  const handleAddToWatchlist = async () => {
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
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-8">
        <div className="flex justify-between items-start gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">{asteroid.name}</h1>
            <p className="text-gray-400 font-mono">{asteroid.nasaId}</p>
          </div>
          {asteroid.hazardous && (
            <AlertTriangle className="w-10 h-10 text-red-500 flex-shrink-0" />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Risk Score */}
          <div>
            <p className="text-gray-400 text-sm mb-2">Risk Assessment</p>
            <RiskBadge level={asteroid.riskScore.category} score={asteroid.riskScore.value} />
          </div>

          {/* Physical Data */}
          <div>
            <p className="text-gray-400 text-sm mb-2">Diameter</p>
            <p className="text-2xl font-bold text-cosmic-cyan">
              {asteroid.physicalData?.diameter?.estimated?.toFixed(2) || 'N/A'} km
            </p>
          </div>

          {/* Magnitude */}
          <div>
            <p className="text-gray-400 text-sm mb-2">Absolute Magnitude</p>
            <p className="text-2xl font-bold text-cosmic-purple">
              {asteroid.physicalData?.magnitude || 'N/A'}
            </p>
          </div>
        </div>

        <button
          onClick={handleAddToWatchlist}
          className="px-6 py-3 bg-cosmic-purple hover:bg-cosmic-cyan text-white rounded-lg font-semibold transition flex items-center gap-2"
        >
          <Heart className="w-5 h-5" />
          Add to Watchlist
        </button>
      </div>

      {/* Close Approaches */}
      {asteroid.closeApproaches && asteroid.closeApproaches.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Close Approaches</h2>
          <div className="space-y-4">
            {asteroid.closeApproaches.map((approach, idx) => (
              <div
                key={idx}
                className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Date</p>
                    <p className="text-lg font-bold text-white">
                      {dayjs(approach.date).format('MMM DD, YYYY')}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-2">Distance</p>
                    <p className="text-lg font-bold text-cosmic-cyan">
                      {(approach.missDistance.kilometers / 1000000).toFixed(3)}M km
                    </p>
                    <p className="text-xs text-gray-500">
                      {approach.missDistance.lunardDistances.toFixed(1)} LD
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-2">Velocity</p>
                    <p className="text-lg font-bold text-cosmic-purple">
                      {approach.velocity.kmPerSecond.toFixed(2)} km/s
                    </p>
                    <p className="text-xs text-gray-500">
                      {approach.velocity.kmPerHour.toFixed(0)} km/h
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Risk Score Reasoning */}
      {asteroid.riskScore?.reasoning && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Risk Analysis</h2>
          <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6">
            <p className="text-gray-300 leading-relaxed">{asteroid.riskScore.reasoning}</p>
          </div>
        </section>
      )}
    </div>
  );
}

export default AsteroidDetailsPage;
