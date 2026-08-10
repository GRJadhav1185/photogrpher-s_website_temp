import React, { useState } from 'react';
import { Film, Play, Clock, Video } from 'lucide-react';
import { films } from '../siteConfig';

export default function FilmsSection({ onOpenVideo }) {
  const [activeFilmCategory, setActiveFilmCategory] = useState('All');

  const categories = ['All', 'Weddings', 'Reception', 'Baby Shower', 'Pre-Wedding'];

  const filteredFilms = activeFilmCategory === 'All'
    ? films
    : films.filter((film) => film.category.toLowerCase() === activeFilmCategory.toLowerCase() || (activeFilmCategory === 'Baby Shower' && film.category.includes('Baby')));

  return (
    <section id="films" className="py-24 sm:py-32 bg-obsidian-700 text-white relative overflow-hidden transition-colors duration-300">
      {/* Background cinematic aura */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-gold-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-gold-300 border border-white/15 text-xs font-semibold uppercase tracking-widest">
              <Film className="w-3.5 h-3.5 text-gold-400" />
              <span>4K Ultra-HD Motion Pictures</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white tracking-tight">
              Our Films
            </h2>
            <p className="text-charcoal-300 text-sm sm:text-base font-light">
              Crafted like bespoke short indie cinema. Experience the laughter, tears, and vows in fluid 4K 10-bit cinema motion.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilmCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  activeFilmCategory === category
                    ? 'bg-gold-500 text-black font-semibold shadow-lg'
                    : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Video Thumbnails Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredFilms.map((film) => (
            <div
              key={film.id}
              onClick={() => onOpenVideo(film)}
              className="group relative bg-obsidian-200 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/50 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-black">
                <img
                  src={film.thumbnail}
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 group-hover:via-black/20 transition-all" />

                {/* Badges on Top */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase text-white/90 border border-white/15">
                    {film.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-black text-[11px] font-mono font-semibold">
                    <Clock className="w-3 h-3 text-black" />
                    {film.duration}
                  </span>
                </div>

                {/* Center Stylized Play Button Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-gold-500 group-hover:text-black group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Bottom Film Title on Thumbnail */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-gold-300 text-xs font-mono">
                    {film.couple} • {film.location}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-light text-white leading-snug drop-shadow-sm">
                    {film.title}
                  </h3>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-5 flex items-center justify-between text-xs text-charcoal-300 border-t border-white/5">
                <span className="font-mono text-gold-400 font-medium">
                  {film.resolution || '4K Cinema HDR'}
                </span>
                <span className="hover:text-white flex items-center gap-1 group-hover:text-gold-300 transition-colors">
                  <Video className="w-3.5 h-3.5 text-gold-400" />
                  <span>Watch Trailer</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

