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
    <section id="testimonials" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-xs font-semibold tracking-widest uppercase">
            <Heart className="w-3.5 h-3.5 fill-terracotta-500 text-terracotta-500" />
            <span>Love Letters & Reviews</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 tracking-tight">
            Client Words & Cherished Stories
          </h2>

          <p className="text-charcoal-500 text-sm sm:text-base font-light">
            Real experiences from couples and families who entrusted us with their most milestone memories.
          </p>
        </div>

        {/* Testimonials Carousel Display */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="relative bg-sand-50 rounded-3xl p-8 sm:p-12 md:p-16 border border-sand-200 shadow-lg">
            {/* Giant Quote Icon */}
            <div className="absolute top-8 right-8 text-sand-300">
              <Quote className="w-16 h-16 sm:w-24 sm:h-24 opacity-40 rotate-180" />
            </div>

            <div className="relative z-10 space-y-8">
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-charcoal-800 leading-relaxed italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-6 border-t border-sand-200">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].author}
                    className="w-14 h-14 rounded-full object-cover border-2 border-terracotta-500"
                  />
                  <div>
                    <h4 className="font-serif text-lg font-medium text-charcoal-900">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="text-xs text-charcoal-500">
                      {testimonials[currentIndex].event}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-terracotta-600 font-medium">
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
                    className="w-10 h-10 rounded-full bg-white hover:bg-terracotta-500 hover:text-white text-charcoal-700 border border-sand-200 flex items-center justify-center transition-colors shadow-sm"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full bg-white hover:bg-terracotta-500 hover:text-white text-charcoal-700 border border-sand-200 flex items-center justify-center transition-colors shadow-sm"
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
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-terracotta-500' : 'w-2 bg-sand-300'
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
