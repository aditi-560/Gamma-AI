import { useState, useEffect, useCallback, useRef } from 'react';
import type { Status, ConversationState } from '../types/status';
import { api } from '../services/api';
import { tts } from '../utils/textToSpeech';
import { stt } from '../utils/speechToText';

/**
 * Custom Hook: useConversation
 * FIXED: Proper flow with correct logic and no closure issues
 */

interface UseConversationReturn extends ConversationState {
  handleStartConversation: () => void;
  handleStopConversation: () => void;
  handleInterrupt: () => void;
  triggerReaction: () => void;
  resetConversation: () => void;
  isLoading: boolean;
  error: string | null;
  transcript: string;
  setImageDescription: (description: string) => void;
}

export const useConversation = (initialDuration = 60): UseConversationReturn => {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState("Hi! I'm your friend. Tap the button to start chatting!");
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState('');
  const [imageDescription, setImageDescription] = useState<string>('A friendly scene');
  
  // Use refs to track state and avoid closure issues
  const isMounted = useRef<boolean>(true);
  const timerRef = useRef<number | undefined>(undefined);
  const conversationActive = useRef<boolean>(false);
  const conversationId = useRef<string | null>(null);
  const currentTranscript = useRef<string>('');
  const isProcessing = useRef<boolean>(false);

  // Cleanup on unmount
  useEffect(() => {
    isMounted.current = true;
    console.log('✅ Component mounted');
    
    return () => {
      console.log('🧹 Component unmounting');
      isMounted.current = false;
      conversationActive.current = false;
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      tts.stop();
      stt.stopListening();
      try {
        api.cancelRequests();
      } catch (e) {
        // Ignore
      }
    };
  }, []);

  /**
   * Trigger confetti reaction
   */
  const triggerReaction = useCallback(() => {
    if (!isMounted.current) return;
    
    setShowConfetti(true);
    setTimeout(() => {
      if (isMounted.current) {
        setShowConfetti(false);
      }
    }, 3000);
  }, []);

  /**
   * Send child's speech to AI and get response
   */
  const sendToAI = useCallback(async (childMessage: string) => {
    if (!isMounted.current || !conversationActive.current || isProcessing.current) {
      console.log('⚠️ Cannot send to AI - not ready');
      return;
    }

    if (!conversationId.current) {
      console.error('❌ No conversation ID');
      setError('Conversation not initialized');
      return;
    }

    isProcessing.current = true;

    try {
      console.log('🤖 Sending to AI:', childMessage);
      setStatus('thinking');
      setMessage('Let me think about that...');
      setIsLoading(true);
      setError(null);

      // Send to AI with conversation ID
      const response = await api.sendUserMessage(
        conversationId.current,
        childMessage,
        imageDescription
      );
      
      if (!isMounted.current || !conversationActive.current) {
        console.log('⚠️ Conversation ended during AI request');
        return;
      }

      setStatus('speaking');
      setMessage(response.message);
      setTranscript('');
      currentTranscript.current = '';

      // Handle actions based on AI decision
      console.log('🎭 AI action:', response.action, '| emotion:', response.emotion);
      
      if (response.action === 'confetti') {
        triggerReaction();
      } else if (response.action === 'clap' || response.action === 'sparkle') {
        // Could trigger different animations here
        triggerReaction();
      }

      // Speak AI response
      console.log('🔊 Speaking AI response...');
      tts.speak(
        response.message,
        // On speech end - child's turn again
        () => {
          console.log('✅ AI finished speaking');
          isProcessing.current = false;
          
          if (isMounted.current && conversationActive.current) {
            console.log('🔄 Child\'s turn now');
            setTimeout(() => {
              if (conversationActive.current && isMounted.current) {
                startListening();
              }
            }, 500);
          }
        },
        // On error
        (err) => {
          console.error('❌ TTS error:', err.message);
          isProcessing.current = false;
          
          if (isMounted.current && conversationActive.current) {
            setTimeout(() => {
              if (conversationActive.current && isMounted.current) {
                startListening();
              }
            }, 500);
          }
        }
      );

    } catch (err) {
      console.error('❌ AI response error:', err);
      isProcessing.current = false;
      
      if (isMounted.current && conversationActive.current) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to get AI response';
        setError(errorMessage);
        setMessage(errorMessage);
        
        // Try to continue conversation after error
        setTimeout(() => {
          if (conversationActive.current && isMounted.current) {
            startListening();
          }
        }, 2000);
      }
    } finally {
      if (isMounted.current) {
        setIsLoading(false);
      }
    }
  }, [triggerReaction, imageDescription]);

  /**
   * Start listening to child's speech
   */
  const startListening = useCallback(() => {
    if (!isMounted.current || !conversationActive.current) {
      console.log('⚠️ Cannot start listening - conversation not active');
      return;
    }

    console.log('👂 Starting to listen to child...');
    setStatus('listening');
    setMessage("I'm listening... Tell me what you think!");
    setTranscript('');
    currentTranscript.current = '';

    // Start speech recognition
    stt.startListening(
      // On result
      (transcript, isFinal) => {
        if (!isMounted.current || !conversationActive.current) return;
        
        console.log(`📝 ${isFinal ? 'Final' : 'Interim'}: ${transcript}`);
        setTranscript(transcript);
        currentTranscript.current = transcript;

        // When final result received, send to AI
        if (isFinal && transcript.trim().length > 0) {
          console.log('✅ Got final transcript, sending to AI...');
          stt.stopListening();
          sendToAI(transcript);
        }
      },
      // On end
      () => {
        console.log('👂 Listening ended');
        
        // If conversation still active and no transcript was captured, restart
        if (isMounted.current && conversationActive.current && !isProcessing.current) {
          const hasTranscript = currentTranscript.current.trim().length > 0;
          
          if (!hasTranscript) {
            console.log('🔄 No transcript captured, restarting listening...');
            setTimeout(() => {
              if (conversationActive.current && isMounted.current && !isProcessing.current) {
                startListening();
              }
            }, 500);
          }
        }
      },
      // On error
      (errorMessage) => {
        console.error('❌ Speech recognition error:', errorMessage);
        
        if (isMounted.current && conversationActive.current) {
          setError(errorMessage);
          setMessage(errorMessage);
          
          // Try to restart listening after error
          setTimeout(() => {
            if (conversationActive.current && isMounted.current && !isProcessing.current) {
              console.log('🔄 Restarting after error...');
              startListening();
            }
          }, 1500);
        }
      }
    );
  }, [sendToAI]);

  /**
   * Handle interruption - allow child to interrupt AI and speak
   */
  const handleInterrupt = useCallback(() => {
    if (!conversationActive.current) {
      console.log('⚠️ Cannot interrupt - conversation not active');
      return;
    }

    console.log('⚡ User interrupted AI speech');
    
    // Stop AI speech immediately
    tts.stop();
    isProcessing.current = false;
    
    // Go directly to listening
    setTimeout(() => {
      if (conversationActive.current && isMounted.current) {
        startListening();
      }
    }, 100);
  }, [startListening]);

  /**
   * Start conversation
   */
  const handleStartConversation = useCallback(() => {
    if (conversationActive.current) {
      console.log('⚠️ Conversation already active');
      return;
    }

    console.log('🚀 Starting conversation...');
    
    // Reset all state
    conversationActive.current = true;
    conversationId.current = null;
    currentTranscript.current = '';
    isProcessing.current = false;
    
    setError(null);
    setTimeLeft(initialDuration);
    setTranscript('');

    // Start timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          console.log('⏰ Time is up!');
          conversationActive.current = false;
          conversationId.current = null;
          isProcessing.current = false;
          
          tts.stop();
          stt.stopListening();
          
          setStatus('idle');
          setMessage("Time's up! That was fun! Want to chat again?");
          
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000) as unknown as number;

    // AI speaks first
    (async () => {
      if (!isMounted.current || !conversationActive.current) {
        console.log('⚠️ Cannot start - component not ready');
        return;
      }

      try {
        console.log('🤖 AI speaking first...');
        setStatus('speaking');
        setMessage('Getting ready to chat...');
        setIsLoading(true);
        setError(null);

        // Start conversation and get conversation ID
        const response = await api.startConversation(imageDescription);
        
        if (!isMounted.current || !conversationActive.current) {
          console.log('⚠️ Conversation ended during initial request');
          return;
        }

        // Store conversation ID
        conversationId.current = response.conversationId;
        console.log('🆔 Conversation ID:', response.conversationId);

        setMessage(response.message);

        // Handle actions based on AI decision
        console.log('🎭 AI action:', response.action, '| emotion:', response.emotion);
        
        if (response.action === 'confetti') {
          triggerReaction();
        } else if (response.action === 'clap' || response.action === 'sparkle') {
          // Could trigger different animations here
          triggerReaction();
        }

        // Speak the greeting
        console.log('🔊 Speaking AI greeting...');
        tts.speak(
          response.message,
          // On speech end - now child's turn
          () => {
            console.log('✅ AI finished greeting');
            
            if (isMounted.current && conversationActive.current) {
              console.log('🔄 Child\'s turn now');
              setTimeout(() => {
                if (conversationActive.current && isMounted.current) {
                  startListening();
                }
              }, 500);
            }
          },
          // On error
          (err) => {
            console.error('❌ TTS error:', err.message);
            
            if (isMounted.current && conversationActive.current) {
              setTimeout(() => {
                if (conversationActive.current && isMounted.current) {
                  startListening();
                }
              }, 500);
            }
          }
        );

      } catch (err) {
        console.error('❌ AI first speech error:', err);
        
        if (isMounted.current) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to start conversation';
          setError(errorMessage);
          setMessage(errorMessage);
          conversationActive.current = false;
          conversationId.current = null;
          setStatus('idle');
        }
      } finally {
        if (isMounted.current) {
          setIsLoading(false);
        }
      }
    })();
  }, [initialDuration, triggerReaction, startListening, imageDescription]);

  /**
   * Stop conversation
   */
  const handleStopConversation = useCallback(() => {
    console.log('🛑 Stopping conversation...');
    
    conversationActive.current = false;
    conversationId.current = null;
    isProcessing.current = false;

    // Stop all activities
    tts.stop();
    stt.stopListening();
    api.cancelRequests();

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = undefined;
    }

    setStatus('idle');
    setMessage("Okay, let's chat again soon!");
    setIsLoading(false);
    setTranscript('');
    setError(null);
  }, []);

  /**
   * Reset conversation to initial state
   */
  const resetConversation = useCallback(() => {
    handleStopConversation();
    conversationId.current = null;
    currentTranscript.current = '';
    setMessage("Hi! I'm your friend. Tap the button to start chatting!");
    setTimeLeft(initialDuration);
    setShowConfetti(false);
    setError(null);
  }, [initialDuration, handleStopConversation]);

  return {
    status,
    message,
    timeLeft,
    showConfetti,
    handleStartConversation,
    handleStopConversation,
    handleInterrupt,
    triggerReaction,
    resetConversation,
    isLoading,
    error,
    transcript,
    setImageDescription,
  };
};
