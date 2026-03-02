import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

/**
 * VolumeControl
 * Shows speaker icon and allows muting
 */

interface VolumeControlProps {
  isSpeaking: boolean;
}

export const VolumeControl = ({ isSpeaking }: VolumeControlProps) => {
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Note: Actual muting is handled by the TTS service
  };

  return (
    <div className="fixed top-8 left-8 z-50">
      <button
        onClick={toggleMute}
        className={`bg-white/30 backdrop-blur-md p-4 rounded-full border border-white/40 shadow-xl transition-all duration-300 hover:scale-110 ${
          isSpeaking ? 'animate-pulse' : ''
        }`}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-white" />
        ) : (
          <Volume2 className={`w-6 h-6 text-white ${isSpeaking ? 'animate-pulse' : ''}`} />
        )}
      </button>
    </div>
  );
};
