import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { contact } from '../siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const concierge = contact.concierge;

  const handleLaunchWhatsApp = (msg) => {
    const messageToSend = msg || customMsg || 'Hello GURPhoto & Cinema! I’d like to inquire about wedding photography availability & pricing.';
    const encoded = encodeURIComponent(messageToSend);
    window.open(`https://wa.me/${contact.whatsappRaw}?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expandable Quick Chat Card */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white dark:bg-obsidian-200 rounded-3xl shadow-2xl border border-sand-200 dark:border-white/15 overflow-hidden animate-fade-in-up transition-colors duration-300">
          {/* Card Header */}
          <div className="p-4 bg-[#25D366] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={concierge.avatar}
                  alt={concierge.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-200 border-2 border-[#25D366] rounded-full" />
              </div>
              <div>
                <h4 className="font-semibold text-sm leading-tight text-white flex items-center gap-1.5">
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{concierge.name}</span>
                </h4>
                <p className="text-[11px] text-white/90 flex items-center gap-1">
                  <span>● {concierge.status}</span> • {concierge.replyTime}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-black/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body Bubble */}
          <div className="p-4 bg-sand-50 dark:bg-obsidian-300 space-y-3">
            <div className="bg-white dark:bg-obsidian-100 p-3.5 rounded-2xl rounded-tl-none border border-sand-200 dark:border-white/10 text-xs text-charcoal-800 dark:text-charcoal-200 shadow-sm leading-relaxed">
              {concierge.greeting}
            </div>

            {/* Quick Prompt Chips */}
            <div className="space-y-1.5 pt-1">
              {concierge.quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleLaunchWhatsApp(prompt.text)}
                  className="w-full text-left text-[11px] p-2.5 bg-white dark:bg-obsidian-100 hover:bg-[#25D366]/10 hover:text-[#128C7E] dark:hover:text-[#25D366] rounded-xl border border-sand-200 dark:border-white/10 text-charcoal-700 dark:text-charcoal-300 transition-colors font-medium flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] flex-shrink-0" />
                    <span>{prompt.label}</span>
                  </span>
                  <span className="text-[#25D366] font-bold">→</span>
                </button>
              ))}
            </div>

            {/* Input Message */}
            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Type your message on WhatsApp..."
                onKeyDown={(e) => e.key === 'Enter' && handleLaunchWhatsApp()}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-obsidian-100 border border-sand-200 dark:border-white/15 text-charcoal-900 dark:text-white placeholder:text-charcoal-400 dark:placeholder:text-charcoal-500 focus:outline-none focus:border-[#25D366]"
              />
              <button
                type="button"
                onClick={() => handleLaunchWhatsApp()}
                className="p-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl shadow-md transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Send via WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Primary Circular WhatsApp Button with Real WhatsApp Logo */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
        aria-label="Instant WhatsApp Chat"
        title="Chat on WhatsApp"
      >
        {/* Subtle pulsing outer ring in WhatsApp green */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 pointer-events-none" />

        {/* Unread notification badge */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-gold-500 border-2 border-white rounded-full" />

        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-sm" />
        )}
      </button>
    </div>
  );
}

