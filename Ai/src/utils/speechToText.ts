/**
 * Speech-to-Text Utility
 * Uses Web Speech API to convert child's voice to text
 */

type SpeechRecognitionEvent = {
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
        confidence: number;
      };
      isFinal: boolean;
    };
    length: number;
  };
};

type SpeechRecognitionErrorEvent = {
  error: string;
  message: string;
};

class SpeechToTextService {
  private recognition: any = null;
  private isListening = false;

  constructor() {
    // Check for browser support
    const SpeechRecognition = 
      (window as any).SpeechRecognition || 
      (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.setupRecognition();
      console.log('🎤 Speech Recognition initialized');
    } else {
      console.warn('⚠️ Speech Recognition not supported in this browser');
    }
  }

  private setupRecognition() {
    if (!this.recognition) return;

    // Configuration for children's speech
    this.recognition.continuous = false; // Stop after one phrase
    this.recognition.interimResults = true; // Show interim results
    this.recognition.lang = 'en-US'; // English
    this.recognition.maxAlternatives = 1;
  }

  /**
   * Start listening to child's voice
   */
  startListening(
    onResult: (transcript: string, isFinal: boolean) => void,
    onEnd: () => void,
    onError: (error: string) => void
  ): void {
    if (!this.recognition) {
      onError('Speech recognition not supported');
      return;
    }

    if (this.isListening) {
      console.warn('⚠️ Already listening');
      return;
    }

    console.log('🎤 Starting to listen...');
    this.isListening = true;

    // Handle results
    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      const results = event.results;
      const lastResult = results[results.length - 1];
      const transcript = lastResult[0].transcript;
      const isFinal = lastResult.isFinal;

      console.log(`🎤 ${isFinal ? 'Final' : 'Interim'} transcript:`, transcript);
      onResult(transcript, isFinal);
    };

    // Handle end
    this.recognition.onend = () => {
      console.log('🎤 Listening ended');
      this.isListening = false;
      onEnd();
    };

    // Handle errors
    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('❌ Speech recognition error:', event.error);
      this.isListening = false;
      
      let errorMessage = 'Could not understand. Please try again!';
      
      switch (event.error) {
        case 'no-speech':
          errorMessage = "I didn't hear anything. Try speaking louder!";
          break;
        case 'audio-capture':
          errorMessage = 'Microphone not found. Please check your microphone!';
          break;
        case 'not-allowed':
          errorMessage = 'Microphone permission denied. Please allow microphone access!';
          break;
        case 'network':
          errorMessage = 'Network error. Please check your connection!';
          break;
      }
      
      onError(errorMessage);
    };

    // Start recognition
    try {
      this.recognition.start();
    } catch (error) {
      console.error('❌ Failed to start recognition:', error);
      this.isListening = false;
      onError('Failed to start listening. Please try again!');
    }
  }

  /**
   * Stop listening
   */
  stopListening(): void {
    if (this.recognition && this.isListening) {
      console.log('🛑 Stopping listening...');
      this.recognition.stop();
      this.isListening = false;
    }
  }

  /**
   * Check if currently listening
   */
  isCurrentlyListening(): boolean {
    return this.isListening;
  }

  /**
   * Check if speech recognition is supported
   */
  isSupported(): boolean {
    return this.recognition !== null;
  }
}

// Export singleton instance
export const stt = new SpeechToTextService();
