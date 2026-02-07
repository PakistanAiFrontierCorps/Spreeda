import React, { useState, useRef, useEffect } from 'react';
import { AVAILABLE_MODELS } from '../services/geminiService';
import './MessageInput.css';

const MessageInput = ({ onSendMessage, disabled, selectedModel, onModelChange }) => {
    const [message, setMessage] = useState('');
    const textareaRef = useRef(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [message]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSendMessage(message.trim());
            setMessage('');
            // Keep focus on textarea after sending
            setTimeout(() => {
                textareaRef.current?.focus();
            }, 0);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form className="message-input-container" onSubmit={handleSubmit}>
            <div className="model-selector-bar">
                <label htmlFor="model-select-input">Model:</label>
                <select
                    id="model-select-input"
                    className="model-select-input"
                    value={selectedModel}
                    onChange={(e) => onModelChange(e.target.value)}
                    disabled={disabled}
                >
                    {AVAILABLE_MODELS.map((model) => (
                        <option key={model.id} value={model.id}>
                            {model.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="message-input-wrapper">
                <textarea
                    ref={textareaRef}
                    className="message-input"
                    placeholder="Type your message... (Shift+Enter for new line)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    readOnly={disabled}
                    rows={1}
                />
                <button
                    type="submit"
                    className="send-button"
                    disabled={!message.trim() || disabled}
                    title="Send message"
                >
                    {disabled ? (
                        <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" opacity="0.25" />
                            <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                    )}
                </button>
            </div>
        </form>
    );
};

export default MessageInput;
