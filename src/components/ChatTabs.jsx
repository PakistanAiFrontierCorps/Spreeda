import React from 'react';
import './ChatTabs.css';

const ChatTabs = ({ tabs, activeTabId, onTabChange, onNewTab, onCloseTab, onRenameTab }) => {
    const handleRename = (tabId, currentName) => {
        const newName = prompt('Enter new chat name:', currentName);
        if (newName && newName.trim()) {
            onRenameTab(tabId, newName.trim());
        }
    };

    return (
        <div className="chat-tabs-container">
            <div className="chat-tabs">
                {tabs.map((tab) => (
                    <div
                        key={tab.id}
                        className={`chat-tab ${activeTabId === tab.id ? 'active' : ''}`}
                        onClick={() => onTabChange(tab.id)}
                    >
                        <span
                            className="tab-name"
                            onDoubleClick={() => handleRename(tab.id, tab.name)}
                            title="Double-click to rename"
                        >
                            {tab.name}
                        </span>
                        {tabs.length > 1 && (
                            <button
                                className="tab-close"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onCloseTab(tab.id);
                                }}
                                title="Close tab"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        )}
                    </div>
                ))}
                <button className="new-tab-button" onClick={onNewTab} title="New chat">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default ChatTabs;
