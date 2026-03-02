import { Star, Sparkles } from 'lucide-react';
import { useMemo } from 'react';

/**
 * ReactionOverlay
 * Displays confetti/reaction animations
 * OPTIMIZED: Memoized particles for better performance
 */

interface ReactionOverlayProps {
  show: boolean;
}

interface Particle {
  top: string;
  left: string;
  duration: string;
  delay: string;
  kind: number;
}

export const ReactionOverlay = ({ show }: ReactionOverlayProps) => {
  // Memoize particles to avoid recalculation on every render
  const particles = useMemo<Particle[]>(() => {
    const seed = 98765;
    const rand = (n: number) => {
      let t = (n + seed) >>> 0;
      t ^= t << 13;
      t ^= t >>> 17;
      t ^= t << 5;
      return ((t >>> 0) % 1000) / 1000;
    };

    return Array.from({ length: 15 }, (_, i) => ({
      top: `${rand(i * 3) * 100}%`,
      left: `${rand(i * 7) * 100}%`,
      duration: `${(1 + rand(i * 11)).toFixed(2)}s`,
      delay: `${(i * 0.1).toFixed(2)}s`,
      kind: i % 3,
    }));
  }, []); // Empty dependency array - particles never change

  if (!show) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: p.top,
            left: p.left,
            animation: `float-up ${p.duration} ease-out forwards`,
            animationDelay: p.delay,
          }}
        >
          {p.kind === 0 ? (
            <Star className="text-yellow-400 fill-yellow-400 w-8 h-8 drop-shadow-lg" />
          ) : p.kind === 1 ? (
            <Sparkles className="text-purple-400 w-8 h-8 drop-shadow-lg" />
          ) : (
            <div className="text-4xl drop-shadow-lg">✨</div>
          )}
        </div>
      ))}

      <style>{`
        @keyframes float-up {
          0% { opacity: 0; transform: translateY(0) scale(0.5); }
          20% { opacity: 1; transform: translateY(-30px) scale(1); }
          100% { opacity: 0; transform: translateY(-150px) scale(1.2); }
        }
      `}</style>
    </div>
  );
};
