import React from 'react';
import { createPortal } from 'react-dom';
import type { Toast as ToastData, ToastType } from '../../hooks/useToast';

/* ─── Icons ─── */
const icons: Record<ToastType, React.ReactNode> = {
  error: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
    </svg>
  ),
  success: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
  ),
  info: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
    </svg>
  ),
};

const colorMap: Record<ToastType, { bg: string; border: string; text: string; icon: string }> = {
  error:   { bg: 'bg-white dark:bg-slate-800',    border: 'border-rose-200 dark:border-rose-800',    text: 'text-rose-700 dark:text-rose-300',    icon: 'text-rose-500 dark:text-rose-400' },
  success: { bg: 'bg-white dark:bg-slate-800', border: 'border-emerald-200 dark:border-emerald-800', text: 'text-emerald-700 dark:text-emerald-300', icon: 'text-emerald-500 dark:text-emerald-400' },
  info:    { bg: 'bg-white dark:bg-slate-800',    border: 'border-blue-200 dark:border-blue-800',    text: 'text-blue-700 dark:text-blue-300',    icon: 'text-blue-500 dark:text-blue-400' },
};

/* ─── Single Toast Item ─── */
function ToastItem({ toast, onDismiss }: { key?: React.Key; toast: ToastData; onDismiss: (id: string) => void }) {
  const colors = colorMap[toast.type];

  return (
    <div
      className={`toast-enter flex items-start gap-2.5 px-4 py-3 rounded-xl border max-w-sm ${colors.bg} ${colors.border}`}
      style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)' }}
      role="alert"
    >
      <div className={`flex-shrink-0 mt-0.5 ${colors.icon}`}>{icons[toast.type]}</div>
      <p className={`text-xs font-medium leading-relaxed flex-1 ${colors.text}`}>{toast.message}</p>
      <button
        onClick={() => onDismiss(toast.id)}
        className={`flex-shrink-0 mt-0.5 opacity-40 hover:opacity-70 transition-opacity cursor-pointer ${colors.text}`}
        aria-label="Dismiss"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

/* ─── Toast Container ─── */
export default function ToastContainer({ toasts, onDismiss }: {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return createPortal(
    <div className="toast-container">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body
  );
}
