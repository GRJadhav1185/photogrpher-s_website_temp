import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import LightboxModal from './components/LightboxModal';
import FilmsSection from './components/FilmsSection';
import VideoModal from './components/VideoModal';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import Toast from './components/Toast';
import { films, gallery } from './siteConfig';

export default function App() {
  // Theme State (Dark Mode default with localStorage persistence)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Modal & Interactive States
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingService, setSelectedBookingService] = useState('Weddings');

  const [lightboxImages, setLightboxImages] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const [activeFilmModal, setActiveFilmModal] = useState(null);

  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('home');
  const [toastMessage, setToastMessage] = useState('');

  // ScrollSpy for Active Section Tracking in Navigation
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'services', 'gallery', 'films', 'about', 'testimonials', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Handlers
  const handleOpenBooking = (serviceName = 'Weddings') => {
    setSelectedBookingService(serviceName);
    setBookingModalOpen(true);
  };

  const handleOpenLightbox = (imagesList, index) => {
    setLightboxImages(imagesList);
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxImages(null);
  };

  const handleOpenVideo = (filmOrId) => {
    if (typeof filmOrId === 'string') {
      const found = films.find((f) => f.id === filmOrId) || films[0];
      setActiveFilmModal(found);
    } else {
      setActiveFilmModal(filmOrId);
    }
  };

  const handleCloseVideo = () => {
    setActiveFilmModal(null);
  };

  const handleFilterGalleryFromService = (categoryName) => {
    setGalleryCategoryFilter(categoryName);
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      const navOffset = 80;
      const elementPosition = galleryEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollToSection = (sectionId) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-sand-50 dark:bg-obsidian text-charcoal-900 dark:text-charcoal-100 flex flex-col relative selection:bg-gold-500 selection:text-black transition-colors duration-300">
      {/* Sticky Top Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking('General Enquiry')}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Single-Page Content */}
      <main className="flex-1 w-full">
        {/* Full-width edge-to-edge Hero Carousel */}
        <HeroCarousel
          onOpenBooking={() => handleOpenBooking('Wedding Photography')}
          onScrollToSection={handleScrollToSection}
          onOpenVideo={handleOpenVideo}
        />

        {/* Services Section with "See Album" & "Book This Service" */}
        <ServicesSection
          onOpenBooking={handleOpenBooking}
          onFilterGallery={handleFilterGalleryFromService}
        />

        {/* Interactive Gallery Section (Masonry + Filter Tabs) */}
        <GallerySection
          onOpenLightbox={handleOpenLightbox}
          activeCategoryFilter={galleryCategoryFilter}
          onFilterChange={setGalleryCategoryFilter}
        />

        {/* Films / Videography Section (Video Thumbnails + Play Badges) */}
        <FilmsSection onOpenVideo={handleOpenVideo} />

        {/* Studio Philosophy, Founder Narrative & Stats */}
        <AboutSection onOpenBooking={() => handleOpenBooking('Studio Visit & Consultation')} />

        {/* Client Testimonials & Love Stories */}
        <TestimonialsSection />

        {/* Blog & Educational Guides */}
        <BlogSection onOpenBooking={handleOpenBooking} />

        {/* Inline Contact & Enquiry Form with WhatsApp Option */}
        <ContactSection
          onShowToast={showToast}
          preselectedService={selectedBookingService}
        />
      </main>

      {/* Standard Studio Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking('General Enquiry')}
        onShowToast={showToast}
      />

      {/* Floating Action Button (WhatsApp instant chat) */}
      <WhatsAppFAB />

      {/* Fullscreen Lightbox Overlay Modal */}
      {lightboxImages && (
        <LightboxModal
          images={lightboxImages}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}

      {/* Centered Video Player Modal Overlay */}
      {activeFilmModal && (
        <VideoModal film={activeFilmModal} onClose={handleCloseVideo} />
      )}

      {/* Date Booking / Enquiry Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialService={selectedBookingService}
        onShowToast={showToast}
      />

      {/* Interactive Toast Notifications */}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
