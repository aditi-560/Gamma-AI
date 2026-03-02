/**
 * Text-to-Speech Utility
 * Uses Web Speech API to speak AI responses
 */

class TextToSpeechService {
  private synthesis: SpeechSynthesis;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    this.synthesis = window.speechSynthesis;
    
    // Load voices
    this.loadVoices();
    
    // Voices might load asynchronously
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = () => {
        this.loadVoices();
      };
    }
  }

  private loadVoices() {
    this.voices = this.synthesis.getVoices();
    console.log('🔊 Available voices:', this.voices.length);
  }

  /**
   * Get a child-friendly voice
   */
  private getChildFriendlyVoice(): SpeechSynthesisVoice | null {
    // Prefer female voices as they're often perceived as friendlier for children
    const preferredVoices = [
      'Google UK English Female',
      'Microsoft Zira',
      'Samantha',
      'Karen',
      'Victoria',
      'Fiona',
      'Google US English',
    ];

    // Try to find preferred voice
    for (const voiceName of preferredVoices) {
      const voice = this.voices.find(v => v.name.includes(voiceName));
      if (voice) {
        console.log('🎤 Using voice:', voice.name);
        return voice;
      }
    }

    // Fallback to any English female voice
    const femaleVoice = this.voices.find(v => 
      v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
    );
    if (femaleVoice) {
      console.log('🎤 Using voice:', femaleVoice.name);
      return femaleVoice;
    }

    // Fallback to any English voice
    const englishVoice = this.voices.find(v => v.lang.startsWith('en'));
    if (englishVoice) {
      console.log('🎤 Using voice:', englishVoice.name);
      return englishVoice;
    }

    // Use default voice
    console.log('🎤 Using default voice');
    return this.voices[0] || null;
  }

  /**
   * Speak the given text
   */
  speak(text: string, onEnd?: () => void, onError?: (error: Error) => void): void {
    // Stop any ongoing speech
    this.stop();

    if (!text || text.trim().length === 0) {
      console.warn('⚠️ No text to speak');
      return;
    }

    console.log('🔊 Speaking:', text);

    const utterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance = utterance;

    // Set voice
    const voice = this.getChildFriendlyVoice();
    if (voice) {
      utterance.voice = voice;
    }

    // Configure for children
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.1; // Slightly higher pitch (friendlier)
    utterance.volume = 1.0; // Full volume

    // Event handlers
    utterance.onend = () => {
      console.log('✅ Speech completed');
      this.currentUtterance = null;
      onEnd?.();
    };

    utterance.onerror = (event) => {
      // Ignore "interrupted" and "canceled" errors - they're expected when we stop speech
      if (event.error === 'interrupted' || event.error === 'canceled') {
        console.log('ℹ️ Speech interrupted (normal)');
        this.currentUtterance = null;
        // Don't call onEnd or onError - just clean up
        return;
      }
      
      console.error('❌ Speech error:', event.error);
      this.currentUtterance = null;
      onError?.(new Error(event.error));
    };

    utterance.onstart = () => {
      console.log('🎤 Speech started');
    };

    // Speak
    this.synthesis.speak(utterance);
  }

  /**
   * Stop current speech
   */
  stop(): void {
    if (this.synthesis.speaking) {
      console.log('🛑 Stopping speech');
      this.synthesis.cancel();
      this.currentUtterance = null;
    }
  }

  /**
   * Pause current speech
   */
  pause(): void {
    if (this.synthesis.speaking && !this.synthesis.paused) {
      console.log('⏸️ Pausing speech');
      this.synthesis.pause();
    }
  }

  /**
   * Resume paused speech
   */
  resume(): void {
    if (this.synthesis.paused) {
      console.log('▶️ Resuming speech');
      this.synthesis.resume();
    }
  }

  /**
   * Check if currently speaking
   */
  isSpeaking(): boolean {
    return this.synthesis.speaking;
  }

  /**
   * Check if speech synthesis is supported
   */
  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }
}

// Export singleton instance
export const tts = new TextToSpeechService();
