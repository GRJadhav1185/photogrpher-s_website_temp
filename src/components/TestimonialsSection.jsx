import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, Heart } from 'lucide-react';
import { testimonials } from '../siteConfig';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-white dark:bg-obsidian-300 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/10 text-gold-800 dark:text-gold-400 border border-gold-300/60 dark:border-gold-500/20 text-xs font-semibold tracking-widest uppercase">
            <Heart className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            <span>Love Letters & Reviews</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 dark:text-white tracking-tight">
            Client Words & Cherished Stories
          </h2>

          <p className="text-charcoal-600 dark:text-charcoal-300 text-sm sm:text-base font-light">
            Real experiences from couples and families who entrusted us with their most milestone memories.
          </p>
        </div>

        {/* Testimonials Carousel Display */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="relative bg-sand-50 dark:bg-obsidian-200 rounded-3xl p-8 sm:p-12 md:p-16 border border-sand-200 dark:border-white/10 shadow-lg">
            {/* Giant Quote Icon */}
            <div className="absolute top-8 right-8 text-sand-300 dark:text-white/5">
              <Quote className="w-16 h-16 sm:w-24 sm:h-24 opacity-60 rotate-180" />
            </div>

            <div className="relative z-10 space-y-8">
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-charcoal-900 dark:text-charcoal-100 leading-relaxed italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-6 border-t border-sand-200 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gold-500"
                  />
                  <div>
                    <h4 className="font-serif text-lg font-medium text-charcoal-900 dark:text-white">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="text-xs text-charcoal-600 dark:text-charcoal-400">
                      {testimonials[currentIndex].event}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-gold-600 dark:text-gold-400 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      {testimonials[currentIndex].verified}
                    </span>
                  </div>
                </div>

                {/* Carousel Navigation Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full bg-white dark:bg-obsidian-100 hover:bg-gold-500 hover:text-black dark:hover:bg-gold-500 dark:hover:text-black text-charcoal-700 dark:text-charcoal-200 border border-sand-200 dark:border-white/10 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full bg-white dark:bg-obsidian-100 hover:bg-gold-500 hover:text-black dark:hover:bg-gold-500 dark:hover:text-black text-charcoal-700 dark:text-charcoal-200 border border-sand-200 dark:border-white/10 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex ? 'w-8 bg-gold-500' : 'w-2 bg-sand-300 dark:bg-white/20'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

