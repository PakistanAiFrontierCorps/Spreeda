import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI = null;
let model = null;

// Available Gemini models
export const AVAILABLE_MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash (Preview)', description: 'Latest Gemini 3 preview' },
  { id: 'gemini-3-pro-image-preview', name: 'Gemini 3 Pro Image (Preview)', description: 'Image-focused Gemini 3' },
  { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', description: 'Most capable 2.5 model' },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast 2.5 model' },
  { id: 'gemini-2.5-flash-preview-09-2025', name: 'Gemini 2.5 Flash Preview (Sep 2025)', description: 'Preview variant' },
  { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash Lite', description: 'Lightweight variant' },
  { id: 'gemini-2.5-flash-lite-preview-09-2025', name: 'Gemini 2.5 Flash Lite Preview', description: 'Lite preview' },
  { id: 'gemini-2.5-flash-native-audio-preview-12-2025', name: 'Gemini 2.5 Flash Audio', description: 'Audio-focused' },
  { id: 'gemini-2.5-flash-image', name: 'Gemini 2.5 Flash Image', description: 'Image generation' },
  { id: 'gemini-2.5-flash-preview-tts', name: 'Gemini 2.5 Flash TTS', description: 'Text-to-speech' },
  { id: 'gemini-2.5-pro-preview-tts', name: 'Gemini 2.5 Pro TTS', description: 'Pro text-to-speech' },
  { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Stable 2.0 flash' },
  { id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash Lite', description: 'Lightweight 2.0' },
  { id: 'imagen-4.0-generate-001', name: 'Imagen 4.0', description: 'Image generation' },
  { id: 'imagen-4.0-ultra-generate-001', name: 'Imagen 4.0 Ultra', description: 'Ultra quality images' },
  { id: 'imagen-4.0-fast-generate-001', name: 'Imagen 4.0 Fast', description: 'Fast image gen' },
  { id: 'gemini-embedding-001', name: 'Gemini Embedding', description: 'Text embeddings' },
  { id: 'gemini-robotics-er-1.5-preview', name: 'Gemini Robotics ER 1.5', description: 'Robotics preview' },
  { id: 'gemini-2.5-computer-use-preview-10-2025', name: 'Gemini 2.5 Computer Use', description: 'Computer control' },
  { id: 'gemma-3', name: 'Gemma 3', description: 'Open model' },
  { id: 'gemma-3n', name: 'Gemma 3N', description: 'Nano variant' },
];

// Initialize the Gemini API
export const initializeGemini = (apiKey, modelId = 'gemini-1.5-pro') => {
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
