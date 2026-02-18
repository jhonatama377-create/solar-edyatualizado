
import React, { useEffect, useState } from 'react';
import type { ToastType } from '../types';
import { CheckCircleIcon, XCircleIcon } from './IconComponents';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const toastConfig = {
  success: {
    icon: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
    bg: 'bg-green-50',
    borderColor: 'border-green-300',
    textColor: 'text-green-800',
  },
  error: {
    icon: <XCircleIcon className="w-6 h-6 text-red-500" />,
    bg: 'bg-red-50',
    borderColor: 'border-red-300',
    textColor: 'text-red-800',
  },
};

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const config = toastConfig[type];
  
  useEffect(() => {
    // Mount animation
    setIsVisible(true);
    
    // Auto-dismiss
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Allow time for unmount animation before calling onClose
      setTimeout(onClose, 300);
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [onClose]);

  return (
    <div 
      className={`fixed top-5 right-5 z-[100] w-full max-w-sm p-4 border rounded-lg shadow-lg flex items-start transition-all duration-300 ease-in-out ${config.bg} ${config.borderColor} ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
      role="alert"
    >
      <div className="flex-shrink-0">
        {config.icon}
      </div>
      <div className="ml-3">
        <p className={`text-sm font-medium ${config.textColor}`}>{message}</p>
      </div>
    </div>
  );
};
