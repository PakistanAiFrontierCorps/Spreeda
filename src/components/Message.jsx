import React from 'react';
import './Message.css';

const Message = ({ message, isUser }) => {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(message.content);
    };

    return (
        <div className={`message ${isUser ? 'message-user' : 'message-ai'}`}>
            <div className="message-header">
                <div className="message-avatar">
                    {isUser ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    )}
                </div>
                <div className="message-info">
                    <span className="message-sender">{isUser ? 'You' : 'Spreeda AI'}</span>
                    <span className="message-time">{formatTime(message.timestamp)}</span>
                </div>
                <button
                    className="message-copy"
                    onClick={copyToClipboard}
                    title="Copy message"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
            <div className="message-content">
                {message.content}
            </div>
        </div>
    );
};

export default Message;
