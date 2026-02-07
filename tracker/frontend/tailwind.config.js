module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          50: '#f8fafc',
          100: '#f1f5f9',
          900: '#0f172a',
          950: '#020617'
        },
        cosmic: {
          purple: '#7c3aed',
          blue: '#0ea5e9',
          cyan: '#06b6d4',
          pink: '#ec4899'
        }
      },
      backgroundImage: {
        'gradient-cosmic': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
        'gradient-danger': 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
        'gradient-warning': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        'gradient-success': 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        bounce: 'bounce 1s infinite',
        glow: 'glow 2s ease-in-out infinite'
      },
      keyframes: {
        glow: {
          '0%, 100%': { textShadow: '0 0 5px rgba(124, 58, 237, 0.5)' },
          '50%': { textShadow: '0 0 10px rgba(124, 58, 237, 1)' }
        }
      }
    }
  },
  plugins: []
};
