import { Mic } from 'lucide-react';
import type { Status } from '../../types/status';

/**
 * MicButton
 * Large circular microphone button with state-based styling
 */

interface MicButtonProps {
  status: Status;
  onClick: () => void;
}

export const MicButton = ({ status, onClick }: MicButtonProps) => {
  // State-based styling
  const getButtonStyle = () => {
    switch (status) {
      case 'listening':
        return {
          bg: 'bg-blue-500',
          ring: 'ring-blue-400',
          glow: 'shadow-[0_0_40px_rgba(59,130,246,0.6)]',
          animation: 'animate-pulse',
        };
      case 'speaking':
        return {
          bg: 'bg-green-500',
          ring: 'ring-green-400',
          glow: 'shadow-[0_0_30px_rgba(34,197,94,0.5)]',
          animation: '',
        };
      case 'thinking':
        return {
          bg: 'bg-yellow-500',
          ring: 'ring-yellow-400',
          glow: 'shadow-[0_0_30px_rgba(234,179,8,0.5)]',
          animation: 'animate-pulse',
        };
      default: // idle
        return {
          bg: 'bg-purple-500',
          ring: 'ring-purple-400',
          glow: 'shadow-[0_0_20px_rgba(168,85,247,0.4)]',
          animation: '',
        };
    }
  };

  const style = getButtonStyle();

  return (
    <button
      onClick={onClick}
      className={`
        relative w-20 h-20 rounded-full ${style.bg} ${style.glow}
        flex items-center justify-center
        transition-all duration-300
        hover:scale-110 active:scale-95
        ring-4 ${style.ring} ring-opacity-50
        ${style.animation}
        group
      `}
      aria-label="Microphone"
    >
      {/* Outer pulse ring */}
      {status === 'listening' && (
        <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-75" />
      )}
      
      {/* Icon */}
      <Mic className="w-10 h-10 text-white relative z-10 group-hover:scale-110 transition-transform" />
      
      {/* Hint text for interrupt */}
      {status === 'speaking' && (
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-xs text-white/80 bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
            Tap to interrupt
          </span>
        </div>
      )}
    </button>
  );
};
