import type { ReactNode } from 'react';

/**
 * FullScreenContainer
 * Handles gradient background and global layout
 */

interface FullScreenContainerProps {
  children: ReactNode;
}

export const FullScreenContainer = ({ children }: FullScreenContainerProps) => {
  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#a8c0ff] via-[#c2e9fb] via-[#fbc2eb] to-[#a6c1ee] bg-[length:400%_400%] animate-[gradient-shift_15s_ease_infinite]">
      
      {/* Animated Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'float-pattern 20s linear infinite'
        }}
      />

      {/* Floating Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-white/20 blur-[100px] rounded-full animate-pulse" />
      <div 
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-300/30 blur-[120px] rounded-full" 
        style={{ animation: 'bounce 8s infinite' }} 
      />

      {children}

      {/* Custom Animations */}
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float-pattern {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </div>
  );
};
