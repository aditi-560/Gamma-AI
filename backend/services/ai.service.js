import axios from "axios";
import { systemPrompt } from "../utils/systemPrompt.js";

/**
 * AI Service
 * OPTIMIZED: Better error handling, retry logic, and fallback responses
 */

const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

/**
 * Delay helper for retries
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Generate fallback response when API is unavailable
 */
const getFallbackResponse = (message) => {
  const isInitial = !message || message.trim().length === 0;
  
  const initialResponses = [
    {
      message: "Hi! Look at this cute puppy! What color do you think it is?",
      action: "sparkle",
      emotion: "excited"
    },
    {
      message: "Hello friend! Can you see the puppy? What's it doing?",
      action: "none",
      emotion: "curious"
    },
    {
      message: "Wow! Look at this adorable puppy! Do you like dogs?",
      action: "sparkle",
      emotion: "happy"
    },
  ];
  
  const followUpResponses = [
    {
      message: "That's a great answer! Can you guess what the puppy wants?",
      action: "confetti",
      emotion: "excited"
    },
    {
      message: "You're so smart! What do you think the puppy is thinking?",
      action: "clap",
      emotion: "happy"
    },
    {
      message: "Wonderful! Do you want to tell me more about puppies?",
      action: "sparkle",
      emotion: "curious"
    },
    {
      message: "Amazing! What's your favorite thing about this puppy?",
      action: "confetti",
      emotion: "excited"
    },
  ];
  
  const responses = isInitial ? initialResponses : followUpResponses;
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  return {
    ...randomResponse,
    status: "speaking"
  };
};

/**
 * Call OpenAI API with retry logic
 */
const callOpenAI = async (messages, apiKey, retryCount = 0) => {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages,
        temperature: 0.7,
        max_tokens: 150, // Limit response length for children
        presence_penalty: 0.6, // Encourage variety
        frequency_penalty: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000, // 15 second timeout
      }
    );

    return response.data;
  } catch (error) {
    // Retry on network errors or rate limits
    if (retryCount < MAX_RETRIES && 
        (error.code === 'ECONNABORTED' || 
         error.response?.status === 429 || 
         error.response?.status >= 500)) {
      
      console.log(`⚠️  Retry attempt ${retryCount + 1}/${MAX_RETRIES}`);
      await delay(RETRY_DELAY * (retryCount + 1));
      return callOpenAI(messages, apiKey, retryCount + 1);
    }
    
    throw error;
  }
};

/**
 * Parse AI response - handle both JSON and plain text
 */
const parseAIResponse = (text) => {
  try {
    // Try to parse as JSON first
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Validate required fields
      if (parsed.message && typeof parsed.message === 'string') {
        return {
          message: parsed.message.trim(),
          action: parsed.action || 'none',
          emotion: parsed.emotion || 'happy',
          status: 'speaking'
        };
      }
    }
    
    // Fallback to plain text
    console.log('⚠️ AI did not return JSON, using plain text');
    return {
      message: text.trim(),
      action: 'none',
      emotion: 'happy',
      status: 'speaking'
    };
  } catch (error) {
    console.error('❌ Failed to parse AI response:', error);
    return {
      message: text.trim(),
      action: 'none',
      emotion: 'happy',
      status: 'speaking'
    };
  }
};

/**
 * Generate AI response
 * ENHANCED: AI decides actions intelligently, returns structured response
 */
export const generateAIResponse = async (message, imageDescription, history = []) => {
  const apiKey = process.env.OPENAI_API_KEY;
  
  // Use fallback if no valid API key
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey.length < 20) {
    console.log('⚠️  Using fallback responses (no valid API key)');
    return getFallbackResponse(message);
  }

  try {
    // Build messages array with system prompt and history
    const messages = [
      { role: "system", content: systemPrompt(imageDescription) }
    ];

    // Add conversation history (last 10 messages to keep context manageable)
    const recentHistory = history.slice(-10);
    messages.push(...recentHistory);

    // Add current message if provided
    if (message && message.trim().length > 0) {
      messages.push({ role: "user", content: message });
    } else if (messages.length === 1) {
      // First message - greeting
      messages.push({ role: "user", content: "Hi! Let's talk about this image!" });
    }

    console.log(`🤖 Sending to OpenAI with ${messages.length} messages (${recentHistory.length} history)`);

    const data = await callOpenAI(messages, apiKey);

    // Validate response
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid API response structure');
    }

    const text = data.choices[0].message.content.trim();
    console.log('📝 Raw AI response:', text);

    // Parse response (JSON or plain text)
    const parsed = parseAIResponse(text);

    // Ensure response is not too long
    if (parsed.message.length > 200) {
      parsed.message = parsed.message.substring(0, 197) + '...';
    }

    console.log('✨ Parsed response:', parsed);

    return parsed;
  } catch (error) {
    console.error('❌ OpenAI API Error:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });

    // Return fallback on error
    return getFallbackResponse(message);
  }
};
