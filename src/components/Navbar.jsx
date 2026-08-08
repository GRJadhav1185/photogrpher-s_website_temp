import React, { useState, useEffect } from 'react';
import { Camera, Menu, X, Sparkles, Calendar } from 'lucide-react';
import { brand, navLinks } from '../siteConfig';

export default function Navbar({ onOpenBooking, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled
            ? 'bg-sand-50/90 backdrop-blur-md shadow-sm border-b border-sand-200/60 py-3.5'
            : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Stylized Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label={`${brand.fullName} Home`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${isScrolled ? 'bg-terracotta-500 text-white' : 'bg-white/20 backdrop-blur-md text-white border border-white/30'
              }`}>
              <Camera className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-xl sm:text-2xl font-bold tracking-wider transition-colors ${isScrolled ? 'text-charcoal-900 group-hover:text-terracotta-500' : 'text-white group-hover:text-terracotta-300'
                }`}>
                {brand.logoText}
              </span>
              <span className={`text-[10px] tracking-[0.25em] uppercase font-sans font-medium ${isScrolled ? 'text-charcoal-400' : 'text-white/80'
                }`}>
                {brand.logoSubtext}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 relative ${isScrolled
                      ? isActive
                        ? 'text-terracotta-500 font-semibold'
                        : 'text-charcoal-600 hover:text-terracotta-500 hover:bg-sand-100'
                      : isActive
                        ? 'text-white font-semibold'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-terracotta-500 rounded-full animate-fade-in" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Primary Enquiry Now CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 active:scale-95 text-white font-medium text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              <span>Enquiry Now</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled
                  ? 'text-charcoal-800 hover:bg-sand-100'
                  : 'text-white hover:bg-white/20'
                }`}
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Off-canvas Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-sand-50 shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-sand-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-terracotta-500 text-white flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <span className="font-serif text-lg font-bold text-charcoal-900 tracking-wider">
                  {brand.logoText}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full text-charcoal-500 hover:bg-sand-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-charcoal-700 hover:text-terracotta-500 hover:bg-sand-100 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-sand-200 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm tracking-wide shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Enquiry Now</span>
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-charcoal-500 pt-2">
              <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
              <span>{brand.availabilityNotice}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
