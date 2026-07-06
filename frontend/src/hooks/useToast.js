import { useState, useCallback, useEffect } from 'react';

let toastListeners = [];
let toasts = [];

export function useToast() {
  const [localToasts, setLocalToasts] = useState(toasts);

  useEffect(() => {
    toastListeners.push(setLocalToasts);
    return () => {
      toastListeners = toastListeners.filter(listener => listener !== setLocalToasts);
    };
  }, []);

  const toast = useCallback(({ title, description, type = 'success', duration = 3000 }) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast = { id, title, description, type };
    
    toasts = [...toasts, newToast];
    toastListeners.forEach(listener => listener(toasts));

    setTimeout(() => {
      toasts = toasts.filter(t => t.id !== id);
      toastListeners.forEach(listener => listener(toasts));
    }, duration);
  }, []);

  return { toasts: localToasts, toast };
}
