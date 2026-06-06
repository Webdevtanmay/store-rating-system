import React from 'react';

const LoadingSpinner = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div 
        className="d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100 h-100"
        style={{ 
          backgroundColor: 'var(--bg-primary)', 
          zIndex: 9999, 
          opacity: 0.9 
        }}
      >
        <div className="text-center">
          <div className="spinner-border text-info" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-info fw-semibold">Loading Store Rating System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center my-4 py-4 w-100">
      <div className="spinner-border text-info" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
