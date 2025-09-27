import React, { useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import HeroSection from './components/Hero/HeroSection';
import FeatureCards from './components/Features/FeatureCards';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';
import useResponsive from './hooks/useResponsive';

function App() {
  const { isMobile: _isMobile } = useResponsive();

  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const href = e.target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll);
    });

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollButton = document.getElementById('scroll-to-top');
      if (scrollButton) {
        if (window.pageYOffset > 300) {
          scrollButton.style.display = 'block';
        } else {
          scrollButton.style.display = 'none';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="App">
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <FeatureCards />
        <Testimonials />
      </main>
      <Footer />

      <button
        id="scroll-to-top"
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-40 hidden"
        aria-label="Scroll to top"
        style={{ display: 'none' }}
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M5 10l7-7m0 0l7 7m-7-7v18" 
          />
        </svg>
      </button>

      {import.meta.env.NODE_ENV === 'development' && (
        <div id="dev-loader" className="fixed top-4 left-4 z-50 hidden">
          <div className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm">
            Loading...
          </div>
        </div>
      )}
    </div>
  );
}

export default App;