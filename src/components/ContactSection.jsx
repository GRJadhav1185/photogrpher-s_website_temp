import React, { useState } from 'react';
import { Send, Calendar, Phone, Mail, User, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { contact, brand, services } from '../siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

export default function ContactSection({ onShowToast, preselectedService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    whatsappNumber: '',
    email: '',
    eventType: preselectedService || 'Weddings',
    eventDate: '',
    location: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: [brand.colors.terracotta, '#FAF8F5', '#E2876D', brand.colors.terracottaHover]
      });

      if (onShowToast) {
        onShowToast(`✨ Thank you! Your enquiry has been received. Arjun will WhatsApp you ${contact.responseTime}.`);
      }
    }, 1000);
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${brand.fullName}! My name is ${formData.name || '[My Name]'}. I'm interested in booking your ${formData.eventType} photography package for date: ${formData.eventDate || '[Date]'} at ${formData.location || '[Location]'}. Here are details: ${formData.message || 'Please send available dates & brochure.'}`
    );
    window.open(`https://wa.me/${contact.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Decorative Warm Terracotta Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-terracotta-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Narrative & Direct Perks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Let’s Create Magic</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 tracking-tight leading-tight">
              Tell Us Your Story & Save Your Date
            </h2>

            <p className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
              We accept a limited number of 30 weddings each calendar year to ensure unmatched artistic attention for each film and photograph.
            </p>

            {/* Quick Contact Points */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center flex-shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">
                    {contact.supportTitle}
                  </h4>
                  <p className="text-xs text-charcoal-500">
                    {contact.whatsappNumber} • {contact.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200">
                <div className="w-10 h-10 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-wider">
                    {contact.inquiriesTitle}
                  </h4>
                  <p className="text-xs text-charcoal-500">
                    {contact.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Guaranteed Deliverable Points */}
            <div className="pt-2">
              <ul className="space-y-2 text-xs text-charcoal-600">
                {contact.directPerks.map((perk, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-terracotta-500" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Inline Interactive Form */}
          <div className="lg:col-span-7 bg-sand-50 rounded-3xl p-6 sm:p-10 border border-sand-200 shadow-xl">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-5 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-charcoal-900">
                  Enquiry Successfully Sent!
                </h3>
                <p className="text-charcoal-600 text-sm max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-charcoal-900">{formData.name}</span>. We are reviewing your date ({formData.eventDate || 'Upcoming'}) and our creative director will reach out via WhatsApp with our full brochure.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold uppercase tracking-wider shadow-md transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp Chat Now</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-3 rounded-full bg-white border border-sand-300 text-charcoal-700 text-xs font-semibold uppercase tracking-wider hover:bg-sand-100 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Your Full Name <span className="text-terracotta-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Maya & Arjun"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-all"
                      />
                    </div>
                  </div>

                  {/* WhatsApp Phone Number */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      WhatsApp Number <span className="text-terracotta-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="whatsappNumber"
                        required
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        placeholder="+1 (555) 019-2834"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Email Address <span className="text-terracotta-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@domain.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-all"
                      />
                    </div>
                  </div>

                  {/* Event Type / Service */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Service / Event Type
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 transition-all cursor-pointer"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.category}>
                          {s.title} ({s.category})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Event Date */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Tentative Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 transition-all"
                      />
                    </div>
                  </div>

                  {/* Venue Location */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      City / Venue Location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Lake Como, Udaipur, NYC"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Message / Details */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Tell Us About Your Vision & Special Requests
                  </label>
                  <textarea
                    rows="3"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your aesthetic, number of guests, or favorite vibe..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-sand-200 focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-100 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-all resize-none"
                  />
                </div>

                {/* Form Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-terracotta-500 hover:bg-terracotta-600 active:scale-95 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all disabled:opacity-75 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Submitting Enquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Directly</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
