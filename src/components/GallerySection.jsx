import React, { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { gallery } from '../siteConfig';

export default function GallerySection({ onOpenLightbox, activeCategoryFilter, onFilterChange }) {
  const [hoveredId, setHoveredId] = useState(null);

  const categories = ['All', 'Weddings', 'Pre-Wedding', 'Receptions', 'Baby Shoots', 'Editorial'];

  const filteredItems = activeCategoryFilter === 'All'
    ? gallery
    : gallery.filter((item) => item.category === activeCategoryFilter);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-white dark:bg-obsidian-400 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-sand-200 dark:border-white/10">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/10 text-gold-800 dark:text-gold-400 border border-gold-300/60 dark:border-gold-500/20 text-xs font-semibold tracking-widest uppercase">
              <Camera className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
              <span>Curated Visual Collections</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 dark:text-white tracking-tight">
              Our Gallery
            </h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 text-sm sm:text-base font-light">
              Click on any photograph to launch the interactive full-screen cinema lightbox. Use your keyboard arrow keys to wander through our stories.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onFilterChange(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  activeCategoryFilter === category
                    ? 'bg-gold-500 text-black font-semibold shadow-sm'
                    : 'bg-sand-50 dark:bg-obsidian-200 text-charcoal-700 dark:text-charcoal-300 hover:bg-sand-100 dark:hover:bg-obsidian-100 border border-sand-200 dark:border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry Layout */}
        <div className="masonry-grid mt-12">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="masonry-item relative group rounded-2xl overflow-hidden cursor-pointer bg-charcoal-900 border border-sand-200/80 dark:border-white/10 shadow-sm hover:shadow-2xl dark:hover:border-gold-500/40 transition-all duration-500"
              onClick={() => onOpenLightbox(filteredItems, index)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Hover Glass Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-gold-500 text-black flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Maximize2 className="w-4 h-4 text-black font-bold" />
                  </div>
                </div>

                <div className="space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-gold-300 text-xs font-mono">
                    {item.couple || item.location}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-xs line-clamp-2 pt-1 font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-sand-50 dark:bg-obsidian-200 rounded-2xl border border-dashed border-sand-300 dark:border-white/10 my-8">
            <p className="text-charcoal-600 dark:text-charcoal-400 text-sm">No photographs found for this category filter.</p>
            <button
              type="button"
              onClick={() => onFilterChange('All')}
              className="mt-3 px-4 py-2 rounded-full bg-gold-500 text-black text-xs font-semibold cursor-pointer"
            >
              View All Photos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

