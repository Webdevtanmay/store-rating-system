import React, { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info', duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="custom-toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`custom-toast toast-${t.type}`}>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2">
                {t.type === 'success' && <i className="bi bi-check-circle-fill text-success fs-5"></i>}
                {t.type === 'danger' && <i className="bi bi-exclamation-triangle-fill text-danger fs-5"></i>}
                {t.type === 'warning' && <i className="bi bi-exclamation-circle-fill text-warning fs-5"></i>}
                {t.type === 'info' && <i className="bi bi-info-circle-fill text-info fs-5"></i>}
                <span className="fw-medium">{t.message}</span>
              </div>
              <button 
                type="button" 
                className="btn-close btn-close-white ms-3" 
                style={{ fontSize: '0.75rem' }} 
                onClick={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
              ></button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
export default ToastContext;
