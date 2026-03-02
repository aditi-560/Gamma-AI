/**
 * AI Conversation Status Types
 * ENHANCED: Added emotion and expanded action types
 */

export type Status = 'idle' | 'listening' | 'thinking' | 'speaking';

export type Action = 'confetti' | 'clap' | 'sparkle' | 'none';

export type Emotion = 'excited' | 'curious' | 'happy' | 'thoughtful';

export interface ConversationState {
  status: Status;
  message: string;
  timeLeft: number;
  showConfetti: boolean;
}

export interface APIResponse {
  message: string;
  status: Status;
  action?: Action;
  emotion?: Emotion;
}

export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ErrorResponse {
  error: string;
  message?: string;
  statusCode?: number;
}
