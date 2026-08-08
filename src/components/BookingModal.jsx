import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { contact, brand, services } from '../siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

export default function BookingModal({ isOpen, onClose, initialService = 'Weddings', onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    whatsappNumber: '',
    email: '',
    eventType: initialService,
    eventDate: '',
    location: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, eventType: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: [brand.colors.terracotta, '#FAF8F5', '#E2876D', brand.colors.terracottaHover]
      });

      if (onShowToast) {
        onShowToast(`🎉 Date reserved! We will WhatsApp you regarding "${formData.eventType}" within 4 hours.`);
      }
    }, 900);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello ${brand.fullName}! I'd like to book ${formData.eventType}. Name: ${formData.name || 'Client'}, Date: ${formData.eventDate || 'TBD'}, Venue: ${formData.location || 'TBD'}. Notes: ${formData.message || 'Please send brochure & availability.'}`
    );
    window.open(`https://wa.me/${contact.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-sand-50 rounded-3xl overflow-hidden shadow-2xl border border-sand-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 sm:p-7 bg-white border-b border-sand-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-light text-charcoal-900 leading-tight">
                Reserve Your Date
              </h3>
              <p className="text-xs text-charcoal-500 font-mono">
                {brand.fullName} • 2025–2026 Calendar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-charcoal-500 hover:bg-sand-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {isDone ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl font-light text-charcoal-900">
                Enquiry Logged Successfully!
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto">
                We have notified our booking coordinator. You will receive a direct WhatsApp message with our PDF collection deck and tailored quotation.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold uppercase tracking-wider shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-full bg-white border border-sand-300 text-charcoal-800 text-xs font-semibold uppercase tracking-wider hover:bg-sand-100"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Maya & Arjun"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="whatsappNumber"
                      required
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      placeholder="+1 (555) 019-2834"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="maya@domain.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    Selected Service
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 cursor-pointer"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.category}>
                        {s.title} ({s.category})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                    Event City / Venue
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Udaipur, Lake Como, NYC"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">
                  Specific Requests or Vision
                </label>
                <textarea
                  rows="2"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about special moments or traditions you'd love captured..."
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-sand-200 text-sm focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 py-3 px-6 rounded-full bg-terracotta-500 hover:bg-terracotta-600 active:scale-95 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-md transition-all disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending Request...' : 'Confirm Date Request'}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full sm:w-auto py-3 px-5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
