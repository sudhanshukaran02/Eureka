/**
 * Loading spinner component
 */
function LoadingSpinner({ size = 'md' }) {
  const sizeClass = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }[size];

  return (
    <div className="flex justify-center items-center">
      <div className={`${sizeClass} border-4 border-cosmic-purple border-t-cosmic-cyan rounded-full animate-spin`} />
    </div>
  );
}

export default LoadingSpinner;
