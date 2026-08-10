import React, { useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-md w-[90%] sm:w-auto bg-obsidian-200/95 text-white backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-2xl border border-gold-500/30 flex items-center justify-between gap-4 animate-fade-in-up">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gold-500 text-black flex items-center justify-center flex-shrink-0 font-bold">
          <Sparkles className="w-4 h-4" />
        </div>
        <p className="text-xs sm:text-sm font-medium leading-tight">
          {message}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-full text-charcoal-400 hover:text-white transition-colors cursor-pointer"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

