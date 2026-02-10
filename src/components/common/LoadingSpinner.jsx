import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'primary',
  fullPage = false,
  text = 'Loading...'
}) => {
  const spinnerClasses = [
    'spinner',
    `spinner-${size}`,
    `spinner-${color}`,
    fullPage && 'spinner-full-page'
  ].filter(Boolean).join(' ');

  if (fullPage) {
    return (
      <div className="spinner-overlay">
        <div className={spinnerClasses}>
          <div className="spinner-circle"></div>
          {text && <div className="spinner-text">{text}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className={spinnerClasses}>
      <div className="spinner-circle"></div>
      {text && <div className="spinner-text">{text}</div>}
    </div>
  );
};

export default LoadingSpinner;