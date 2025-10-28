import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onClose, type = 'error' }) => {
  return (
    <div className={`message-box ${type}`}>
      <span className="message-icon">
        {type === 'error' ? '⚠️' : type === 'success' ? '✅' : 'ℹ️'}
      </span>
      <span className="message-text">{message}</span>
      {onClose && (
        <button className="message-close" onClick={onClose} title="Close">
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
