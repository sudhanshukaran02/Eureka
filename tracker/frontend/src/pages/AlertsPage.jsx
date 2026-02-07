import { useEffect } from 'react';
import { useAlertStore } from '../store/store';
import LoadingSpinner from '../components/LoadingSpinner';
import { Trash2, CheckCircle2, Bell } from 'lucide-react';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

/**
 * Alerts page - user's notifications and alerts
 */
function AlertsPage() {
  const { alerts, unreadCount, isLoading, fetchAlerts, markAsRead, deleteAlert, markAllAsRead } = useAlertStore();

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleMarkAsRead = async (alertId) => {
    await markAsRead(alertId);
  };

  const handleDelete = async (alertId) => {
    try {
      await deleteAlert(alertId);
      toast.success('Alert deleted');
    } catch (error) {
      toast.error('Failed to delete alert');
    }
  };

  if (isLoading && alerts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Alerts</h1>
          <p className="text-gray-400">
            {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount !== 1 ? 's' : ''}` : 'No unread alerts'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-cosmic-purple hover:bg-cosmic-cyan text-white rounded-lg font-semibold transition"
          >
            Mark All as Read
          </button>
        )}
      </div>

      {/* Alerts List */}
      {alerts.length === 0 ? (
        <div className="text-center py-12 bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg">
          <Bell className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No alerts yet</p>
          <p className="text-gray-500 text-sm mt-2">You'll receive alerts when asteroids have close approaches</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert._id}
              className={`bg-space-900 bg-opacity-50 border rounded-lg p-5 transition hover:shadow-lg ${
                !alert.isRead
                  ? 'border-cosmic-cyan border-opacity-50'
                  : 'border-cosmic-purple border-opacity-20'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        alert.severity === 'critical'
                          ? 'bg-red-900 text-red-200'
                          : alert.severity === 'warning'
                          ? 'bg-yellow-900 text-yellow-200'
                          : 'bg-blue-900 text-blue-200'
                      }`}
                    >
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">
                      {alert.alertType.replace(/_/g, ' ').toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">
                    {alert.asteroidName}
                  </h3>

                  <p className="text-gray-300 mb-2">{alert.message}</p>

                  {alert.data && (
                    <div className="text-sm text-gray-400 space-y-1">
                      {alert.data.approachDate && (
                        <p>
                          <span className="text-gray-500">Approach Date:</span>{' '}
                          {dayjs(alert.data.approachDate).format('MMM DD, YYYY')}
                        </p>
                      )}
                      {alert.data.missDistance && (
                        <p>
                          <span className="text-gray-500">Distance:</span>{' '}
                          {(alert.data.missDistance / 1000000).toFixed(2)}M km
                        </p>
                      )}
                      {alert.data.riskScore && (
                        <p>
                          <span className="text-gray-500">Risk Score:</span> {alert.data.riskScore} (
                          {alert.data.riskCategory?.toUpperCase()})
                        </p>
                      )}
                    </div>
                  )}

                  <p className="text-xs text-gray-500 mt-3">
                    {dayjs(alert.createdAt).format('MMM DD, YYYY HH:mm')}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!alert.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(alert._id)}
                      className="p-2 bg-cosmic-purple bg-opacity-50 hover:bg-opacity-100 rounded-lg text-cosmic-cyan transition"
                      title="Mark as read"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(alert._id)}
                    className="p-2 bg-red-900 bg-opacity-50 hover:bg-opacity-100 rounded-lg text-red-400 transition"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AlertsPage;
