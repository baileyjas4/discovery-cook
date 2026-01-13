import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div style={{
      backgroundColor: '#f8d7da',
      color: '#721c24',
      padding: '40px 20px',
      borderRadius: '10px',
      margin: '20px 0',
      textAlign: 'center',
      border: '1px solid #f5c6cb'
    }}>
      <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Oops! Something went wrong</h3>
      <p style={{ marginBottom: '20px', fontSize: '1rem', lineHeight: '1.5' }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary" style={{ marginTop: '10px' }}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
