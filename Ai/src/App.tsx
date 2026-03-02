import { Sparkles, Mic, Clock, Zap } from 'lucide-react';
import { useEffect } from 'react';
import { FullScreenContainer } from './components/layout/FullScreenContainer';
import { ImageCard } from './components/image/ImageCard';
import { AIStatusBar } from './components/ui/AIStatusBar';
import { MicButton } from './components/ui/MicButton';
import { TimerBadge } from './components/ui/TimerBadge';
import { ReactionOverlay } from './components/ui/ReactionOverlay';
import { VolumeControl } from './components/ui/VolumeControl';
import { useConversation } from './hooks/useConversation';
import { api } from './services/api';

/**
 * Main App Component
 * Enhanced: Maximum readability with professional design
 */

const App = () => {
  const {
    status,
    message,
    timeLeft,
    showConfetti,
    handleStartConversation,
    handleStopConversation,
    handleInterrupt,
    isLoading,
    error,
    transcript,
    setImageDescription,
  } = useConversation(60);

  // Check backend health on startup
  useEffect(() => {
    const checkBackend = async () => {
      const health = await api.healthCheck();
      if (!health.healthy) {
        console.error('⚠️ Backend is not responding:', health.message);
      } else {
        console.log('✅ Backend connection successful!');
      }
    };
    checkBackend();
  }, []);

  const isConversationActive = status !== 'idle';

  // Handle mic button click
  const handleMicClick = () => {
    if (status === 'speaking') {
      handleInterrupt();
    } else if (isConversationActive) {
      handleStopConversation();
    } else {
      handleStartConversation();
    }
  };

  return (
    <FullScreenContainer>
      {/* Timer Badge */}
      <TimerBadge timeLeft={timeLeft} />
      
      {/* Volume Control */}
      <VolumeControl isSpeaking={status === 'speaking'} />
      
      {/* Reaction Overlay */}
      <ReactionOverlay show={showConfetti} />

      {/* Main Content - Two Column Layout */}
      <div className="w-full h-full flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-7xl mx-auto">
          
          {/* Desktop: Two Column | Mobile: Stacked */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* LEFT PANEL - Text & Action */}
            <div className="flex flex-col items-center lg:items-start gap-8 text-center lg:text-left order-2 lg:order-1">
              
              {/* Brand Badge */}
              <div className="flex items-center gap-3 bg-white/25 backdrop-blur-lg px-7 py-4 rounded-full border border-white/30 shadow-2xl">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="text-purple-600 w-6 h-6" />
                </div>
                <span 
                  className="text-white text-2xl font-bold tracking-tight"
                  style={{ textShadow: '0 2px 12px rgba(0,0,0,0.2)' }}
                >
                  Gamma AI
                </span>
              </div>

              {/* Main Heading */}
              <h1 
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight"
                style={{ 
                  textShadow: '0 4px 20px rgba(0,0,0,0.25)',
                  opacity: 1 
                }}
              >
                Let's Talk &<br />
                Discover Together
              </h1>

              {/* Dynamic Message */}
              <p 
                className="text-2xl md:text-3xl text-white font-bold max-w-xl leading-relaxed"
                style={{ 
                  textShadow: '0 2px 12px rgba(0,0,0,0.2)',
                  opacity: 0.95
                }}
              >
                {message}
              </p>

              {/* Transcript Display */}
              {transcript && status === 'listening' && (
                <div className="bg-white/20 backdrop-blur-lg border-2 border-white/40 rounded-2xl px-7 py-5 text-white max-w-xl w-full shadow-2xl">
                  <p 
                    className="text-sm font-bold mb-2 uppercase tracking-wide"
                    style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                  >
                    You said:
                  </p>
                  <p 
                    className="text-xl font-semibold"
                    style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                  >
                    "{transcript}"
                  </p>
                </div>
              )}

              {/* Error Display */}
              {error && (
                <div className="bg-red-500/30 backdrop-blur-lg border-2 border-red-300/50 rounded-2xl px-7 py-5 text-white max-w-xl w-full shadow-2xl">
                  <p 
                    className="text-base font-bold"
                    style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                  >
                    ⚠ {error}
                  </p>
                </div>
              )}

              {/* Primary Action Button */}
              {!isConversationActive && (
                <button
                  onClick={handleStartConversation}
                  disabled={isLoading}
                  className={`
                    flex items-center gap-4 px-14 py-7 rounded-full 
                    font-bold text-2xl shadow-2xl transition-all duration-300 mt-4
                    bg-gradient-to-r from-purple-600 to-pink-600 text-white
                    border-2 border-white/30
                    ${isLoading 
                      ? 'opacity-60 cursor-not-allowed' 
                      : 'hover:scale-105 hover:shadow-[0_20px_60px_rgba(168,85,247,0.6)] active:scale-95'
                    }
                  `}
                  style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                >
                  <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
                    <Mic className="w-7 h-7 text-white" />
                  </div>
                  {isLoading ? 'STARTING...' : 'START TALKING'}
                </button>
              )}

              {/* Stop Button (when active) */}
              {isConversationActive && (
                <button
                  onClick={handleStopConversation}
                  className="px-12 py-5 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white/30"
                  style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                >
                  STOP CHAT
                </button>
              )}

              {/* Instructions (when idle) */}
              {!isConversationActive && (
                <div 
                  className="mt-2 text-white max-w-xl w-full rounded-2xl px-7 py-6 border border-white/30 shadow-xl"
                  style={{ 
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(12px)'
                  }}
                >
                  <div className="space-y-4">
                    {/* Instruction 1 */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Mic className="w-5 h-5 text-white" />
                      </div>
                      <p 
                        className="text-base font-semibold leading-relaxed pt-1"
                        style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                      >
                        Click <strong>"START TALKING"</strong> and I'll speak first
                      </p>
                    </div>

                    {/* Instruction 2 */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <p 
                        className="text-base font-semibold leading-relaxed pt-1"
                        style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                      >
                        Wait for your turn - I'll tell you when to talk
                      </p>
                    </div>

                    {/* Instruction 3 */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <p 
                        className="text-base font-semibold leading-relaxed pt-1"
                        style={{ textShadow: '0 1px 8px rgba(0,0,0,0.15)' }}
                      >
                        Tap the microphone anytime to interrupt me
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT PANEL - Image & Controls */}
            <div className="flex flex-col items-center gap-6 order-1 lg:order-2">
              
              {/* Image Card */}
              <ImageCard
                imageUrl="https://images.unsplash.com/photo-1503066211613-c17ebc9daef0?w=600&h=800&fit=crop"
                alt="A white tiger sitting in a jungle"
                status={status}
                onImageDescriptionChange={setImageDescription}
              />

              {/* Mic Button - Overlapping bottom of image */}
              <div className="-mt-16 relative z-20">
                <MicButton 
                  status={status} 
                  onClick={handleMicClick}
                />
              </div>

              {/* AI Status Bar */}
              <div className="w-full max-w-md">
                <AIStatusBar status={status} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </FullScreenContainer>
  );
};

export default App;
