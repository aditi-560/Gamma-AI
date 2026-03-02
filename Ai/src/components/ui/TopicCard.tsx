import type { ReactNode } from 'react';

/**
 * TopicCard
 * Reusable selectable topic UI
 */

interface TopicCardProps {
  icon: ReactNode | string;
  label: string;
  onClick?: () => void;
}

export const TopicCard = ({ icon, label, onClick }: TopicCardProps) => {
  return (
    <button
      onClick={onClick}
      className="group bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/30 cursor-pointer hover:bg-white/30 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex flex-col items-center gap-2 min-w-[100px]"
    >
      <div className="text-white/80 group-hover:text-white transition-colors">
        {typeof icon === 'string' ? (
          <span className="text-3xl">{icon}</span>
        ) : (
          icon
        )}
      </div>
      <span className="text-white text-sm font-semibold">{label}</span>
    </button>
  );
};
