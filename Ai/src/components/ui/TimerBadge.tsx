import { useMemo } from 'react';

/**
 * TimerBadge
 * Shows countdown timer
 * OPTIMIZED: Memoized time formatting
 */

interface TimerBadgeProps {
  timeLeft: number;
}

export const TimerBadge = ({ timeLeft }: TimerBadgeProps) => {
  // Memoize formatted time to avoid recalculation
  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }, [timeLeft]);

  // Show warning color when time is running low
  const isLowTime = timeLeft <= 10;

  return (
    <div className="fixed top-8 right-8 z-50 bg-white/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/40 shadow-xl flex items-center gap-3">
      <div 
        className={`w-3 h-3 rounded-full ${
          isLowTime ? 'bg-orange-400' : 'bg-red-400'
        } animate-pulse`} 
      />
      <span className={`font-mono text-lg font-bold ${
        isLowTime ? 'text-orange-100' : 'text-white'
      }`}>
        {formattedTime}
      </span>
    </div>
  );
};
