import { AlertTriangle, Zap, Activity } from 'lucide-react';

/**
 * Risk level badge component - displays risk category with appropriate styling
 */
function RiskBadge({ level = 'low', score = 0 }) {
  const config = {
    low: {
      bg: 'bg-green-900 bg-opacity-50',
      border: 'border-green-500',
      text: 'text-green-300',
      icon: Activity
    },
    medium: {
      bg: 'bg-yellow-900 bg-opacity-50',
      border: 'border-yellow-500',
      text: 'text-yellow-300',
      icon: AlertTriangle
    },
    high: {
      bg: 'bg-orange-900 bg-opacity-50',
      border: 'border-orange-500',
      text: 'text-orange-300',
      icon: Zap
    },
    critical: {
      bg: 'bg-red-900 bg-opacity-50',
      border: 'border-red-500',
      text: 'text-red-300',
      icon: AlertTriangle
    }
  };

  const { bg, border, text, icon: Icon } = config[level] || config.low;

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border ${bg} ${border}`}>
      <Icon className={`w-4 h-4 ${text}`} />
      <span className={`text-sm font-semibold ${text}`}>
        {level.toUpperCase()} ({score})
      </span>
    </div>
  );
}

export default RiskBadge;
