import { Mic, Ear, Brain, MessageCircle } from 'lucide-react';
import type { Status } from '../../types/status';

/**
 * AIStatusBar
 * Dynamic status display with icons (no emojis)
 */

interface AIStatusBarProps {
  status: Status;
}

const statusConfig = {
  idle: {
    text: "Tap mic to talk",
    Icon: Mic,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  listening: {
    text: "I'm listening",
    Icon: Ear,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  thinking: {
    text: "Thinking",
    Icon: Brain,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  speaking: {
    text: "Talking to you",
    Icon: MessageCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
};

export const AIStatusBar = ({ status }: AIStatusBarProps) => {
  const config = statusConfig[status];
  const IconComponent = config.Icon;

  return (
    <div className="flex items-center justify-center gap-4 px-7 py-5 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/60 transition-all duration-500">
      {/* Icon */}
      <div className={`${config.bgColor} rounded-full w-14 h-14 flex items-center justify-center transition-all duration-300 shadow-md`}>
        <IconComponent className={`w-7 h-7 ${config.color} ${status !== 'idle' ? 'animate-pulse' : ''}`} />
      </div>

      {/* Status Text */}
      <div className="flex items-center gap-2">
        <span 
          className={`text-xl font-bold ${config.color} transition-colors duration-300`}
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.1)' }}
        >
          {config.text}
        </span>
        
        {/* Animated dots for thinking/listening */}
        {(status === 'thinking' || status === 'listening') && (
          <div className="flex gap-1">
            <span className={`w-2 h-2 ${config.color} rounded-full animate-[bounce_1s_ease-in-out_0s_infinite] opacity-75`} />
            <span className={`w-2 h-2 ${config.color} rounded-full animate-[bounce_1s_ease-in-out_0.2s_infinite] opacity-75`} />
            <span className={`w-2 h-2 ${config.color} rounded-full animate-[bounce_1s_ease-in-out_0.4s_infinite] opacity-75`} />
          </div>
        )}
      </div>
    </div>
  );
};
