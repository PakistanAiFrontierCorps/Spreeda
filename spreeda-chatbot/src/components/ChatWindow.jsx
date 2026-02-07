import React, { useRef, useEffect } from 'react';
import Message from './Message';
import MessageInput from './MessageInput';
import './ChatWindow.css';

const ChatWindow = ({ messages, onSendMessage, isLoading, selectedModel, onModelChange }) => {
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="chat-window">
            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <h2 className="gradient-text">Welcome to Spreeda Chatbot</h2>
                        <p>Start a conversation with AI powered by Google Gemini</p>
                        <div className="suggestions">
                            <button
                                className="suggestion-chip"
                                onClick={() => onSendMessage("What can you help me with?")}
                            >
                                What can you help me with?
                            </button>
                            <button
                                className="suggestion-chip"
                                onClick={() => onSendMessage("Tell me a fun fact")}
                            >
                                Tell me a fun fact
                            </button>
                            <button
                                className="suggestion-chip"
                                onClick={() => onSendMessage("Help me brainstorm ideas")}
                            >
                                Help me brainstorm ideas
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        {messages.map((msg, index) => (
                            <Message
                                key={index}
                                message={msg}
                                isUser={msg.role === 'user'}
                            />
                        ))}
                        {isLoading && (
                            <div className="loading-indicator">
                                <div className="loading-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <span className="loading-text">Spreeda is thinking...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>
            <MessageInput
                onSendMessage={onSendMessage}
                disabled={isLoading}
                selectedModel={selectedModel}
                onModelChange={onModelChange}
            />
        </div>
    );
};

export default ChatWindow;
