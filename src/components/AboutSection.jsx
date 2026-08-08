import React from 'react';
import { Camera, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { about, aboutStats, brand } from '../siteConfig';

export default function AboutSection({ onOpenBooking }) {
  return (
    <section id="about" className="py-24 sm:py-32 bg-sand-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: Founder Story + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Artistic Visual Composite */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-charcoal-900 aspect-[4/5]">
                <img
                  src={about.director.image}
                  alt={`${brand.name} Lead Photographer & Creative Director`}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-terracotta-300 text-xs uppercase tracking-widest font-mono">
                    {about.director.role}
                  </span>
                  <h4 className="font-serif text-2xl font-light">
                    {about.director.name}
                  </h4>
                </div>
              </div>

              {/* Floating Decorative Milestone Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white rounded-2xl p-5 shadow-xl border border-sand-200 flex items-center gap-4 max-w-xs animate-float">
                <div className="w-12 h-12 rounded-full bg-terracotta-500 text-white flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-charcoal-900">
                    {about.director.awardTitle}
                  </div>
                  <div className="text-[11px] text-charcoal-500">
                    {about.director.awardSubtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Narrative & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{about.badge}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 tracking-tight leading-tight">
              {about.headlineMain} <br className="hidden sm:inline" />
              <span className="italic font-normal text-terracotta-500">{about.headlineHighlight}</span>
            </h2>

            {about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-charcoal-600 text-base sm:text-lg font-light leading-relaxed">
                {p}
              </p>
            ))}

            {/* Philosophy Pill Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {about.pillars.map((pillar, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-sand-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-charcoal-900 font-medium text-sm">
                    {idx === 0 ? (
                      <Camera className="w-4 h-4 text-terracotta-500" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-terracotta-500" />
                    )}
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs text-charcoal-500 font-light">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 active:scale-95 text-white font-medium text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                <span>{about.ctaText}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Studio Stats Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mt-20 pt-12 border-t border-sand-200">
          {aboutStats.map((stat, idx) => (
            <div key={idx} className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-sand-200">
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-terracotta-500">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-charcoal-700 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
