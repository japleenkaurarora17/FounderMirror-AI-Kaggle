import React from 'react';
import { useToast } from '../hooks/useToast';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-lg transition-all duration-300 animate-fade-in ${
              isSuccess ? 'bg-card-dark/95 border-emerald-500/30 text-emerald-400' :
              isError ? 'bg-card-dark/95 border-rose-500/30 text-rose-400' :
              'bg-card-dark/95 border-primary/30 text-secondary'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {isSuccess && <CheckCircle size={18} className="text-emerald-400" />}
              {isError && <AlertCircle size={18} className="text-rose-400" />}
              {isInfo && <Info size={18} className="text-secondary" />}
            </div>
            
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">{toast.title}</h4>
              {toast.description && (
                <p className="text-xs text-gray-400 mt-1">{toast.description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
