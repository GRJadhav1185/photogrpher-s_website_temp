import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle, isScrolled = false, className = '' }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex items-center justify-center p-2 rounded-full transition-all duration-300 transform active:scale-90 focus:outline-none ${
        isDark
          ? 'bg-obsidian-200/80 hover:bg-obsidian-100 text-gold-400 border border-gold-500/30 shadow-[0_0_12px_rgba(212,175,55,0.15)]'
          : 'bg-sand-200 hover:bg-sand-300 text-charcoal-800 border border-sand-300 shadow-sm'
      } ${className}`}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
        {/* Sun Icon for Light mode */}
        <Sun
          className={`w-4 h-4 transition-all duration-500 transform ${
            isDark
              ? 'opacity-0 rotate-90 scale-50 pointer-events-none absolute'
              : 'opacity-100 rotate-0 scale-100 text-amber-600'
          }`}
        />

        {/* Moon Icon for Dark mode */}
        <Moon
          className={`w-4 h-4 transition-all duration-500 transform ${
            isDark
              ? 'opacity-100 rotate-0 scale-100 text-gold-400 fill-gold-400/20'
              : 'opacity-0 -rotate-90 scale-50 pointer-events-none absolute'
          }`}
        />
      </div>
    </button>
  );
}
