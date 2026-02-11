import { useState, useCallback, useRef } from 'react';

export type ToastType = 'error' | 'success' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

const TOAST_DURATION = 4000;

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = `toast-${++counterRef.current}`;
    setToasts(prev => [...prev, { id, type, message }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, TOAST_DURATION);

    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const error = useCallback((message: string) => addToast('error', message), [addToast]);
  const success = useCallback((message: string) => addToast('success', message), [addToast]);
  const info = useCallback((message: string) => addToast('info', message), [addToast]);

  return { toasts, error, success, info, removeToast };
}
