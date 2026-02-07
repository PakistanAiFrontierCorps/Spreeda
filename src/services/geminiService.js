import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI = null;
let model = null;

// Available Gemini models
// Available Gemini models
export const AVAILABLE_MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash (Preview)', description: 'Latest Preview' },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast & Efficient' },
  { id: 'gemini-2.5-flash-preview-09-2025', name: 'Gemini 2.5 Flash (Preview)', description: 'Preview 09-2025' },
  { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Stable Flash' },
];

// Initialize the Gemini API
export const initializeGemini = (apiKey, modelId = 'gemini-2.0-flash') => {
  if (!apiKey) {
    throw new Error('API key is required');
  }

  genAI = new GoogleGenerativeAI(apiKey);
  model = genAI.getGenerativeModel({ model: modelId });
};

// Check if Gemini is initialized
export const isGeminiInitialized = () => {
  return genAI !== null && model !== null;
};

// Send a message and get response
export const sendMessage = async (message, chatHistory = []) => {
  if (!isGeminiInitialized()) {
    throw new Error('Gemini API not initialized. Please provide an API key.');
  }

  try {
    // Create chat with history
    const chat = model.startChat({
      history: chatHistory.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.9,
        topP: 1,
        topK: 1,
      },
    });

    // Send message and get response
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error sending message:', error);
    throw new Error(`Failed to get response: ${error.message}`);
  }
};

// Stream response (for future enhancement)
export const sendMessageStream = async (message, chatHistory = [], onChunk) => {
  if (!isGeminiInitialized()) {
    throw new Error('Gemini API not initialized. Please provide an API key.');
  }

  try {
    const chat = model.startChat({
      history: chatHistory.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      })),
    });

    const result = await chat.sendMessageStream(message);

    let fullText = '';
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      fullText += chunkText;
      if (onChunk) {
        onChunk(chunkText, fullText);
      }
    }

    return fullText;
  } catch (error) {
    console.error('Error streaming message:', error);
    throw new Error(`Failed to stream response: ${error.message}`);
  }
};
