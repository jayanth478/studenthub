import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Helper to provide nice educational mock answers when API key is missing
const getMockResponse = (message) => {
  const msg = message.toLowerCase();
  if (msg.includes('db') || msg.includes('database') || msg.includes('normaliz')) {
    return `### Database Normalization Explained

Database normalization is the process of structuring a database in accordance with a series of so-called normal forms in order to reduce data redundancy and improve data integrity. It was first proposed by Edgar F. Codd.

#### Key Normal Forms:
1. **First Normal Form (1NF)**: 
   - Each column must contain atomic (indivisible) values.
   - No repeating groups or arrays.
2. **Second Normal Form (2NF)**:
   - Must be in 1NF.
   - All non-key attributes must be fully functionally dependent on the primary key (no partial dependency).
3. **Third Normal Form (3NF)**:
   - Must be in 2NF.
   - No transitive dependencies (non-key columns should not depend on other non-key columns).

Is there a specific normal form or example you would like to explore in detail?`;
  }

  if (msg.includes('study tip') || msg.includes('tips') || msg.includes('how to study')) {
    return `Here are some highly effective study tips:
1. **The Pomodoro Technique**: Study for 25 minutes, then take a 5-minute break. Use the Pomodoro module here in StudentHub!
2. **Active Recall**: Test yourself instead of just re-reading text.
3. **Spaced Repetition**: Review concepts over increasing intervals of time (1 day, 3 days, 1 week, etc.).
4. **Feynman Technique**: Try explaining the concept to a 10-year-old. This highlights gaps in your understanding.`;
  }

  if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
    return `Hello! I'm Jarvis, your AI academic assistant. How can I help you with your studies today? You can ask me to explain concepts, suggest study tips, or review material.`;
  }

  return `I received your message: "${message}". 

*(Note: Jarvis is running in demo mode since a GEMINI_API_KEY has not been configured in the backend .env. Please add your key to get live AI responses!)*

Here are some things we can discuss:
- Database normalization
- High-performance study tips
- How to structure your study schedule`;
};

// @desc    Chat with Jarvis AI
// @route   POST /api/jarvis/chat
// @access  Private
router.post('/chat', protect, async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Please provide a message' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_google_gemini_api_key') {
    // Return mock response
    setTimeout(() => {
      return res.json({ response: getMockResponse(message) });
    }, 800); // simulate network latency
    return;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Format chat history for Gemini API
    // System instruction can be prepended or set in model settings
    const systemPrompt = `You are Jarvis, a premium, highly intelligent academic assistant on the StudentHub platform. 
Your goal is to help students with academic subjects, explaining complex concepts clearly, creating study guides, proposing flashcards, and maintaining an encouraging, intellectual tone. Keep formatting clear using Markdown.`;

    const chatHistory = [
      {
        role: 'user',
        parts: [{ text: systemPrompt }]
      },
      {
        role: 'model',
        parts: [{ text: 'Understood. I will act as Jarvis, the premium academic assistant.' }]
      }
    ];

    if (history && Array.isArray(history)) {
      history.forEach(item => {
        chatHistory.push({
          role: item.sender === 'user' ? 'user' : 'model',
          parts: [{ text: item.text }]
        });
      });
    }

    // Add current user prompt
    chatHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const chat = model.startChat({
      history: chatHistory.slice(0, -1) // pass historical turns
    });

    const result = await chat.sendMessage(message);
    const responseText = result.response.text();

    res.json({ response: responseText });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ message: 'Error communicating with Jarvis AI. ' + error.message });
  }
});

export default router;
