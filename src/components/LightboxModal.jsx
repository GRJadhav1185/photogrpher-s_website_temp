import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Camera, MapPin, Calendar, Heart, Share2 } from 'lucide-react';

export default function LightboxModal({ images, activeIndex, onClose, onNavigate }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentImage = images[activeIndex];

  // Handle keyboard navigation: ArrowLeft, ArrowRight, Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setIsZoomed(false);
        onNavigate((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setIsZoomed(false);
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  if (!currentImage) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-fade-in">
      {/* Top Header Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-black/80 to-transparent text-white">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-mono text-gold-300">
            {activeIndex + 1} / {images.length}
          </span>
          <span className="hidden sm:inline text-xs uppercase tracking-widest text-white/70">
            {currentImage.category}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsZoomed(!isZoomed)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title={isZoomed ? 'Zoom Out' : 'Zoom In'}
            aria-label="Toggle Image Zoom"
          >
            {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setLiked(!liked)}
            className={`p-2.5 rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
              liked ? 'bg-gold-500 text-black' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            title="Save to Favorites"
            aria-label="Like photo"
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors relative cursor-pointer"
            title="Share Link"
            aria-label="Share photo"
          >
            <Share2 className="w-5 h-5" />
            {copied && (
              <span className="absolute -bottom-8 right-0 bg-gold-500 text-black font-semibold text-[10px] px-2 py-0.5 rounded whitespace-nowrap shadow-md">
                Link Copied!
              </span>
            )}
          </button>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-gold-500 hover:bg-gold-600 text-black transition-all transform hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
            title="Close Lightbox (Esc)"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-12 md:p-16 select-none">
        <div
          className={`relative max-w-full max-h-[85vh] transition-transform duration-300 ${
            isZoomed ? 'scale-125 sm:scale-150 cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <img
            src={currentImage.image}
            alt={currentImage.title}
            className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl mx-auto"
          />
        </div>
      </div>

      {/* Left / Right Arrow Navigation */}
      <button
        type="button"
        onClick={() => {
          setIsZoomed(false);
          onNavigate((activeIndex - 1 + images.length) % images.length);
        }}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-gold-500 hover:text-black text-white border border-white/20 flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={() => {
          setIsZoomed(false);
          onNavigate((activeIndex + 1) % images.length);
        }}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-gold-500 hover:text-black text-white border border-white/20 flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Photo Details Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif text-xl sm:text-2xl font-light text-white tracking-wide">
              {currentImage.title}
            </h3>
            <p className="text-white/70 text-xs sm:text-sm font-light">
              {currentImage.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-white/75 font-mono">
            {currentImage.couple && (
              <span className="flex items-center gap-1">
                <span className="text-gold-400">♥</span> {currentImage.couple}
              </span>
            )}
            {currentImage.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                {currentImage.location}
              </span>
            )}
            {currentImage.camera && (
              <span className="hidden md:flex items-center gap-1 text-white/50">
                <Camera className="w-3.5 h-3.5" />
                {currentImage.camera}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

