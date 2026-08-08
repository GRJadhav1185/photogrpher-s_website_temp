import React from 'react';
import { BookOpen, ArrowRight, Clock, Calendar } from 'lucide-react';
import { blogPosts } from '../siteConfig';

export default function BlogSection({ onOpenBooking }) {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-sand-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-sand-200">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-xs font-semibold uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guides & Behind The Scenes</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-900 tracking-tight">
              Stories & Journal
            </h2>
            <p className="text-charcoal-500 text-sm sm:text-base font-light">
              Wedding planning advice, location scouting diaries, and insights into our bespoke editing craft.
            </p>
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-sand-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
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
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-charcoal-900 text-xs font-semibold uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-charcoal-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-terracotta-500" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-terracotta-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-light text-charcoal-900 group-hover:text-terracotta-500 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-charcoal-500 font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="p-6 pt-0 border-t border-sand-100 mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenBooking(`Interested in guide: ${post.title}`)}
                  className="text-xs uppercase font-semibold tracking-wider text-terracotta-500 hover:text-terracotta-600 inline-flex items-center gap-1.5 pt-4 transition-colors"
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
