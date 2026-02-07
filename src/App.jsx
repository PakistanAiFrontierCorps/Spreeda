import React, { useState, useEffect } from 'react';
import ChatTabs from './components/ChatTabs';
import ChatWindow from './components/ChatWindow';
import { initializeGemini, isGeminiInitialized, sendMessage, AVAILABLE_MODELS } from './services/geminiService';
import './App.css';

function App() {
  const [tabs, setTabs] = useState([
    { id: 1, name: 'Chat 1', messages: [] }
  ]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [nextTabId, setNextTabId] = useState(2);
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.0-flash');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);

  // Load API key and model from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('gemini_api_key');
    const savedModel = localStorage.getItem('gemini_model');

    if (savedModel) {
      const modelExists = AVAILABLE_MODELS.some(m => m.id === savedModel);
      if (modelExists) {
        setSelectedModel(savedModel);
      } else {
        // Fallback if saved model is no longer available
        setSelectedModel('gemini-2.0-flash');
        localStorage.setItem('gemini_model', 'gemini-2.0-flash');
      }
    }

    if (savedApiKey) {
      setApiKey(savedApiKey);
      try {
        // Use the model we just validated/set (but we can't read state immediately, so recalc)
        const modelToUse = savedModel && AVAILABLE_MODELS.some(m => m.id === savedModel)
          ? savedModel
          : 'gemini-2.0-flash';

        initializeGemini(savedApiKey, modelToUse);
      } catch (error) {
        console.error('Failed to initialize Gemini:', error);
      }
    }
  }, []);

  const handleApiKeySubmit = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      try {
        initializeGemini(apiKey.trim(), selectedModel);
        localStorage.setItem('gemini_api_key', apiKey.trim());
        localStorage.setItem('gemini_model', selectedModel);
        setShowApiKeyModal(false);
      } catch (error) {
        alert('Failed to initialize Gemini API. Please check your API key.');
      }
    }
  };

  const handleNewTab = () => {
    const newTab = {
      id: nextTabId,
      name: `Chat ${nextTabId}`,
      messages: []
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(nextTabId);
    setNextTabId(nextTabId + 1);
  };

  const handleCloseTab = (tabId) => {
    if (tabs.length === 1) return;

    const newTabs = tabs.filter(tab => tab.id !== tabId);
    setTabs(newTabs);

    if (activeTabId === tabId) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const handleRenameTab = (tabId, newName) => {
    setTabs(tabs.map(tab =>
      tab.id === tabId ? { ...tab, name: newName } : tab
    ));
  };

  const handleSendMessage = async (messageText) => {
    if (!isGeminiInitialized()) {
      alert('Please configure your Gemini API key first.');
      setShowApiKeyModal(true);
      return;
    }

    const activeTab = tabs.find(tab => tab.id === activeTabId);
    if (!activeTab) return;

    // Add user message
    const userMessage = {
      role: 'user',
      content: messageText,
      timestamp: Date.now()
    };

    const updatedMessages = [...activeTab.messages, userMessage];
    setTabs(tabs.map(tab =>
      tab.id === activeTabId ? { ...tab, messages: updatedMessages } : tab
    ));

    setIsLoading(true);

    try {
      // Prepare chat history for Gemini
      const chatHistory = activeTab.messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // Get AI response
      const response = await sendMessage(messageText, chatHistory);

      // Add AI message
      const aiMessage = {
        role: 'model',
        content: response,
        timestamp: Date.now()
      };

      setTabs(tabs.map(tab =>
        tab.id === activeTabId
          ? { ...tab, messages: [...updatedMessages, aiMessage] }
          : tab
      ));
    } catch (error) {
      console.error('Error getting response:', error);
      const errorMessage = {
        role: 'model',
        content: `Sorry, I encountered an error: ${error.message}`,
        timestamp: Date.now()
      };

      setTabs(tabs.map(tab =>
        tab.id === activeTabId
          ? { ...tab, messages: [...updatedMessages, errorMessage] }
          : tab
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleModelChange = (newModel) => {
    setSelectedModel(newModel);
    localStorage.setItem('gemini_model', newModel);
    // Reinitialize Gemini with new model
    if (apiKey) {
      try {
        initializeGemini(apiKey, newModel);
      } catch (error) {
        console.error('Failed to reinitialize with new model:', error);
      }
    }
  };

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  return (
    <div className="app">
      {showApiKeyModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2 className="gradient-text">Welcome to Spreeda Chatbot</h2>
              <p>Enter your Google Gemini API key to get started</p>
            </div>
            <form onSubmit={handleApiKeySubmit} className="modal-form">
              <input
                type="password"
                className="api-key-input"
                placeholder="Enter your Gemini API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                autoFocus
              />
              <div className="model-selector">
                <label htmlFor="model-select">Select Model:</label>
                <select
                  id="model-select"
                  className="model-select"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                >
                  {AVAILABLE_MODELS.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name} - {model.description}
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setShowApiKeyModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  {localStorage.getItem('gemini_api_key') ? 'Update API Key' : 'Start Chatting'}
                </button>
              </div>
              <p className="modal-hint">
                Get your API key from{' '}
                <a
                  href="https://makersuite.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google AI Studio
                </a>
              </p>
            </form>
          </div>
        </div>
      )}

      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <img src="/favicon.svg" alt="Spreeda Logo" className="logo-image" />
            <h1 className="gradient-text">Spreeda Chatbot</h1>
          </div>
          <button
            className="settings-button"
            onClick={() => setShowApiKeyModal(true)}
            title="Settings"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
            </svg>
          </button>
        </div>
      </header>

      <ChatTabs
        tabs={tabs}
        activeTabId={activeTabId}
        onTabChange={setActiveTabId}
        onNewTab={handleNewTab}
        onCloseTab={handleCloseTab}
        onRenameTab={handleRenameTab}
      />

      {activeTab && (
        <ChatWindow
          messages={activeTab.messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          selectedModel={selectedModel}
          onModelChange={handleModelChange}
        />
      )}
    </div>
  );
}

export default App;
