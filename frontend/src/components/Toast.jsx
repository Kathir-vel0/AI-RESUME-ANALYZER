import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export const showToast = (message, type = 'success', duration = 3000) => {
  const event = new CustomEvent('show-toast', {
    detail: { id: Date.now() + Math.random().toString(), message, type, duration }
  });
  window.dispatchEvent(event);
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleShowToast = (e) => {
      const { id, message, type, duration } = e.detail;
      setToasts((prev) => [...prev, { id, message, type, duration }]);
      
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    };

    window.addEventListener('show-toast', handleShowToast);
    return () => window.removeEventListener('show-toast', handleShowToast);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="text-emerald-400 w-5 h-5 flex-shrink-0" />;
      case 'error':
        return <XCircle className="text-red-400 w-5 h-5 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="text-amber-400 w-5 h-5 flex-shrink-0" />;
      default:
        return <Info className="text-sky-400 w-5 h-5 flex-shrink-0" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/30 shadow-emerald-500/5';
      case 'error':
        return 'border-red-500/30 shadow-red-500/5';
      case 'warning':
        return 'border-amber-500/30 shadow-amber-500/5';
      default:
        return 'border-sky-500/30 shadow-sky-500/5';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-md w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl glass-card border ${getBorderColor(toast.type)} shadow-lg`}
          >
            <div className="flex items-center gap-3">
              {getIcon(toast.type)}
              <span className="text-sm font-semibold tracking-wide text-saas-text leading-tight">
                {toast.message}
              </span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 ml-4 rounded-lg text-saas-muted hover:text-saas-text hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
