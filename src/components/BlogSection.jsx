import React from 'react';
import { BookOpen, ArrowRight, Clock, Calendar } from 'lucide-react';
import { blogPosts } from '../siteConfig';

export default function BlogSection({ onOpenBooking }) {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-sand-50 dark:bg-obsidian relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-sand-200 dark:border-white/10">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/10 text-gold-800 dark:text-gold-400 border border-gold-300/60 dark:border-gold-500/20 text-xs font-semibold uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
              <span>Guides & Behind The Scenes</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 dark:text-white tracking-tight">
              Stories & Journal
            </h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 text-sm sm:text-base font-light">
              Wedding planning advice, location scouting diaries, and insights into our bespoke editing craft.
            </p>
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white dark:bg-obsidian-200 rounded-2xl overflow-hidden border border-sand-200 dark:border-white/10 shadow-sm hover:shadow-xl dark:hover:border-gold-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail with hover zoom */}
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider border border-white/20">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-charcoal-500 dark:text-charcoal-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-500" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-light text-charcoal-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-charcoal-600 dark:text-charcoal-300 font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="p-6 pt-0 border-t border-sand-200 dark:border-white/10 mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenBooking(`Interested in guide: ${post.title}`)}
                  className="text-xs uppercase font-semibold tracking-wider text-gold-600 dark:text-gold-400 hover:text-gold-700 dark:hover:text-gold-300 inline-flex items-center gap-1.5 pt-4 transition-colors cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

