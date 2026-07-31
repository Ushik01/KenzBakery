import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 animate-fade-in max-w-md w-11/12">
      <div className="bg-amber-900 text-amber-50 px-5 py-3.5 rounded-2xl shadow-2xl border border-amber-600/40 flex items-center gap-3 text-sm font-medium backdrop-blur-md">
        <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
        <span className="flex-1">{toastMessage}</span>
      </div>
    </div>
  );
};
