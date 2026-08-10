import React, { useState } from 'react';
import { Camera, Instagram, Youtube, Mail, Phone, MapPin, Heart, ArrowUp, Send } from 'lucide-react';
import { brand, contact, footerLocations, newsletter, navLinks } from '../siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer({ onOpenBooking, onShowToast }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      if (onShowToast) {
        onShowToast(newsletter.successMessage || '📩 Subscribed! Look out for our monthly editorial lookbook.');
      }
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-obsidian-700 text-white border-t border-white/10 pt-20 pb-12 relative overflow-hidden transition-colors duration-300">
      {/* Background ambient light */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Grid: Brand + Studio Locations + Quick Links + Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Mission (Col 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-500 text-black font-bold flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-white">
                  {brand.name}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-charcoal-400">
                  {brand.fullSubtitle}
                </span>
              </div>
            </div>

            <p className="text-charcoal-300 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              {brand.mission}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${contact.whatsappRaw}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-all"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 hover:text-black text-white flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 hover:text-black text-white flex items-center justify-center transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.email}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 hover:text-black text-white flex items-center justify-center transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Studio Locations (Col 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wider">
              Studio Locations
            </h4>
            <div className="space-y-3 text-xs text-charcoal-300 font-light">
              {footerLocations.map((loc) => (
                <div key={loc.id} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-medium block">{loc.title}:</strong>
                    {loc.address}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Direct Line: {contact.directLine}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation (Col 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-300">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-gold-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter (Col 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-medium text-white tracking-wider">
              {newsletter.title}
            </h4>
            <p className="text-xs text-charcoal-400 font-light leading-relaxed">
              {newsletter.description}
            </p>

            <form onSubmit={handleNewsletter} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-gold-400"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-black transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-400">
          <div className="flex items-center gap-1">
            <span>{brand.copyright}</span>
            <span className="hidden md:inline">• Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-gold-400 hidden md:inline fill-current" />
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer" onClick={() => onOpenBooking()}>
              Reserve 2025–2026 Dates
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

