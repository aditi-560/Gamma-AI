import axios, { AxiosError } from 'axios';
import type { AxiosInstance } from 'axios';
import type { APIResponse } from '../types/status';

/**
 * API Service Layer
 * Handles all backend communication for AI conversation
 * ENHANCED: Better error messages and debugging
 */

class APIService {
  private api: AxiosInstance;
  private abortController: AbortController | null = null;

  constructor() {
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    
    console.log('🔧 API Service initialized with baseURL:', baseURL);
    
    this.api = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        console.log('📤 API Request:', config.method?.toUpperCase(), config.url, config.data);
        
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: AxiosError) => {
        console.error('❌ Request setup error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor with detailed error handling
    this.api.interceptors.response.use(
      (response) => {
        console.log('✅ API Response:', response.status, response.data);
        return response;
      },
      (error: AxiosError) => {
        if (error.response) {
          // Server responded with error status
          console.error('❌ Server Error:', {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data,
            url: error.config?.url
          });
        } else if (error.request) {
          // Request made but no response
          console.error('❌ Network Error: No response received from server', {
            url: error.config?.url,
            baseURL: error.config?.baseURL,
            message: error.message
          });
        } else {
          // Something else happened
          console.error('❌ Request Error:', error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Cancel any ongoing requests
   */
  cancelRequests(): void {
    if (this.abortController) {
      console.log('🛑 Cancelling ongoing requests');
      this.abortController.abort();
      this.abortController = null;
    }
  }

  /**
   * Get user-friendly error message
   */
  private getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        // Server responded with error
        const data = error.response.data as { error?: string; message?: string };
        return data.error || data.message || `Server error: ${error.response.status}`;
      } else if (error.request) {
        // No response received
        return 'Cannot connect to server. Make sure the backend is running on http://localhost:5000';
      } else {
        return error.message || 'Request failed';
      }
    }
    return 'An unexpected error occurred';
  }

  /**
   * Start a new conversation session
   */
  async startConversation(imageDescription: string): Promise<APIResponse & { conversationId: string }> {
    try {
      console.log('🚀 Starting conversation...', { imageDescription });
      
      this.cancelRequests();
      this.abortController = new AbortController();

      const response = await this.api.post<APIResponse & { conversationId: string }>(
        '/conversation/start',
        { imageDescription },
        { signal: this.abortController.signal }
      );
      
      console.log('✨ Conversation started:', response.data);
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log('⚠️ Request was cancelled');
        throw new Error('Request cancelled');
      }
      
      const errorMessage = this.getErrorMessage(error);
      console.error('💥 Start conversation failed:', errorMessage);
      throw new Error(errorMessage);
    } finally {
      this.abortController = null;
    }
  }

  /**
   * Send user message to AI in existing conversation
   */
  async sendUserMessage(conversationId: string, text: string, imageDescription: string): Promise<APIResponse> {
    try {
      console.log('💬 Sending message...', { conversationId, text, imageDescription });
      
      this.cancelRequests();
      this.abortController = new AbortController();

      const response = await this.api.post<APIResponse>(
        '/conversation/message',
        { 
          conversationId,
          message: text,
          imageDescription,
          timestamp: new Date().toISOString(),
        },
        { signal: this.abortController.signal }
      );
      
      console.log('✨ Message response received:', response.data);
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log('⚠️ Request was cancelled');
        throw new Error('Request cancelled');
      }
      
      const errorMessage = this.getErrorMessage(error);
      console.error('💥 Message failed:', errorMessage);
      throw new Error(errorMessage);
    } finally {
      this.abortController = null;
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{ healthy: boolean; message: string }> {
    try {
      console.log('🏥 Checking backend health...');
      const response = await this.api.get('/health', { timeout: 5000 });
      console.log('✅ Backend is healthy:', response.data);
      return { healthy: true, message: 'Backend is running' };
    } catch (error) {
      const errorMessage = this.getErrorMessage(error);
      console.error('❌ Backend health check failed:', errorMessage);
      return { healthy: false, message: errorMessage };
    }
  }
}

// Export singleton instance
export const api = new APIService();
