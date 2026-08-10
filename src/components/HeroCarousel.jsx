import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Play, MapPin, Eye } from 'lucide-react';
import { heroSlides } from '../siteConfig';

export default function HeroCarousel({ onOpenBooking, onScrollToSection, onOpenVideo }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5500);
    }
    return () => clearInterval(timerRef.current);
  }, [isPaused, currentIndex]);

  return (
    <section
      id="home"
      className="relative w-full h-[90vh] sm:h-[95vh] lg:h-screen min-h-[640px] max-h-[1050px] overflow-hidden bg-obsidian-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides with Cross-Fade */}
      {heroSlides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105 pointer-events-none'
            }`}
            style={{ transition: 'opacity 1.2s ease-in-out, transform 8s cubic-bezier(0.25, 1, 0.5, 1)' }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {/* Dark Dramatic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/95 via-obsidian-500/40 to-obsidian-900/60" />
          </div>
        );
      })}

      {/* Hero Content Overlay */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-20 sm:pb-24 lg:pb-28">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Subtle Tag / Location Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>{heroSlides[currentIndex].subtitle}</span>
            <span className="text-white/40">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-white/90">
              <MapPin className="w-3 h-3 text-gold-400" />
              {heroSlides[currentIndex].location}
            </span>
          </div>

          {/* Editorial Serif Heading */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-[1.1] tracking-tight drop-shadow-md">
            {heroSlides[currentIndex].title}
          </h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {heroSlides[currentIndex].tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded bg-black/50 backdrop-blur-sm border border-white/15 text-[11px] sm:text-xs text-white/90 uppercase tracking-wider font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Dual Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 active:scale-95 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-gold-500/25 transition-all duration-300 cursor-pointer"
            >
              <span>Book Your Date</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('gallery')}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 backdrop-blur-md border border-white/30 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer"
            >
              <Eye className="w-4 h-4 text-gold-300" />
              <span>Explore Gallery</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenVideo('film-1')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-white/90 hover:text-white font-medium text-xs sm:text-sm uppercase tracking-wider group cursor-pointer"
              title="Watch Showreel"
            >
              <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:bg-gold-500 group-hover:text-black transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <span className="hidden sm:inline">Play Showreel</span>
            </button>
          </div>
        </div>

        {/* Carousel Bottom Bar: Indicators & Arrow Controls */}
        <div className="pt-8 flex items-center justify-between border-t border-white/15 mt-6 sm:mt-8">
          {/* Progress Bars / Slide Indicators */}
          <div className="flex items-center gap-2 sm:gap-3">
            {heroSlides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className="group py-2 focus:outline-none cursor-pointer"
                  aria-label={`Go to slide ${idx + 1}`}
                >
                  <div
                    className={`h-1 rounded-full transition-all duration-500 ${
                      isActive ? 'w-8 sm:w-12 bg-gold-500' : 'w-2 sm:w-4 bg-white/30 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
            <span className="text-white/70 text-xs font-mono pl-2">
              0{currentIndex + 1} / 0{heroSlides.length}
            </span>
          </div>

          {/* Next / Prev Arrow Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 active:scale-90 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 active:scale-90 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

