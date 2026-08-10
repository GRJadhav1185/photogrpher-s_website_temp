import React, { useState } from 'react';
import { Sparkles, CheckCircle2, HeartHandshake, Eye } from 'lucide-react';
import { services } from '../siteConfig';

export default function ServicesSection({ onOpenBooking, onFilterGallery }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Weddings', 'Reception', 'Pre-Wedding', 'Baby Shoots', 'Editorial'];

  const filteredServices = selectedCategory === 'All'
    ? services
    : services.filter(s => s.category === selectedCategory || (selectedCategory === 'Weddings' && s.category === 'Elopement'));

  return (
    <section id="services" className="py-24 sm:py-32 bg-sand-50 dark:bg-obsidian relative overflow-hidden transition-colors duration-300">
      {/* Decorative background aura */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/10 dark:bg-gold-500/5 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sand-300/30 dark:bg-obsidian-100/50 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/10 text-gold-800 dark:text-gold-400 border border-gold-300/60 dark:border-gold-500/20 text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
            <span>Bespoke Photography & Cinema</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 dark:text-white tracking-tight">
            OUR SERVICES
          </h2>

          <p className="text-charcoal-600 dark:text-charcoal-300 text-base sm:text-lg font-light leading-relaxed">
            From regal palace weddings to intimate newborn moments, every story is documented with timeless color harmony, raw emotive honesty, and cinematic light.
          </p>

          {/* Service Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gold-500 text-black font-semibold shadow-md'
                    : 'bg-white dark:bg-obsidian-200 text-charcoal-700 dark:text-charcoal-300 hover:bg-sand-100 dark:hover:bg-obsidian-100 border border-sand-200 dark:border-white/10 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white dark:bg-obsidian-200 rounded-2xl overflow-hidden border border-sand-200 dark:border-white/10 shadow-sm hover:shadow-xl dark:hover:border-gold-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-charcoal-900">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Category & Pricing Tags */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold tracking-wider uppercase border border-white/20">
                    {service.category}
                  </span>
                </div>

                {service.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-gold-500 text-black text-xs font-semibold tracking-wide shadow-md">
                      ★ Most Cherished
                    </span>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-gold-300 font-mono text-sm tracking-wide font-medium">
                    {service.price}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-white drop-shadow-sm">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-charcoal-600 dark:text-charcoal-300 text-sm leading-relaxed font-light">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2 pt-2 border-t border-sand-200 dark:border-white/10">
                  <span className="text-xs uppercase tracking-wider font-semibold text-charcoal-500 dark:text-charcoal-400">
                    What's Included:
                  </span>
                  <ul className="space-y-1.5 pt-1">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-charcoal-800 dark:text-charcoal-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dual Action Buttons: "See Album" & "Book This Service" */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-sand-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => onFilterGallery(service.galleryFilter || service.category)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-sand-100 dark:bg-obsidian-300 hover:bg-sand-200 dark:hover:bg-obsidian-100 active:scale-95 text-charcoal-800 dark:text-charcoal-200 text-xs font-semibold tracking-wide border border-sand-200 dark:border-white/10 transition-all duration-200 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                    <span>See Album</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 active:scale-95 text-black text-xs font-semibold tracking-wide shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
                  >
                    <HeartHandshake className="w-3.5 h-3.5" />
                    <span>Book Service</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

