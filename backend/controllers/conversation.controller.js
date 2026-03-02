import { generateAIResponse } from "../services/ai.service.js";
import { v4 as uuidv4 } from 'uuid';

/**
 * Conversation Controller
 * ENHANCED: Separate endpoints for start and message, with conversation history
 */

// In-memory conversation storage (use Redis/DB in production)
const conversations = new Map();

/**
 * Start a new conversation
 */
export const startConversation = async (req, res, next) => {
  try {
    const { imageDescription } = req.body;

    // Validation
    if (!imageDescription || typeof imageDescription !== 'string') {
      return res.status(400).json({ 
        error: "Image description is required and must be a string" 
      });
    }

    // Generate conversation ID
    const conversationId = uuidv4();

    console.log(`🆕 Starting new conversation:`, {
      conversationId,
      hasImage: !!imageDescription,
      timestamp: new Date().toISOString()
    });

    // Initialize conversation history
    const history = [];

    // Get AI greeting
    const aiResponse = await generateAIResponse('', imageDescription, history);

    // Store conversation
    conversations.set(conversationId, {
      id: conversationId,
      imageDescription,
      history: [
        { role: 'assistant', content: aiResponse.message }
      ],
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    });

    console.log(`✅ Conversation started:`, {
      conversationId,
      messageLength: aiResponse.message.length
    });

    res.json({
      conversationId,
      ...aiResponse
    });
  } catch (error) {
    console.error('❌ Start conversation error:', error);
    next(error);
  }
};

/**
 * Send message in existing conversation
 */
export const sendMessage = async (req, res, next) => {
  try {
    const { conversationId, message, imageDescription } = req.body;

    // Validation
    if (!conversationId || typeof conversationId !== 'string') {
      return res.status(400).json({ 
        error: "Conversation ID is required" 
      });
    }

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ 
        error: "Message is required and must be a string" 
      });
    }

    // Get conversation
    const conversation = conversations.get(conversationId);
    
    if (!conversation) {
      return res.status(404).json({ 
        error: "Conversation not found. Please start a new conversation." 
      });
    }

    console.log(`💬 Processing message:`, {
      conversationId,
      messageLength: message.length,
      historyLength: conversation.history.length,
      timestamp: new Date().toISOString()
    });

    // Add user message to history
    conversation.history.push({
      role: 'user',
      content: message
    });

    // Get AI response with full history
    const aiResponse = await generateAIResponse(
      message, 
      imageDescription || conversation.imageDescription,
      conversation.history
    );

    // Add AI response to history
    conversation.history.push({
      role: 'assistant',
      content: aiResponse.message
    });

    // Update last activity
    conversation.lastActivity = new Date().toISOString();

    console.log(`✅ Message processed:`, {
      conversationId,
      historyLength: conversation.history.length,
      responseLength: aiResponse.message.length
    });

    res.json(aiResponse);
  } catch (error) {
    console.error('❌ Send message error:', error);
    next(error);
  }
};
