'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // 1. SCROLL TRIGGER: Logic found in 'gradientOptions'
      setScrolled(currentScrollY > 50);

      // 2. SCROLL BACK BEHAVIOR: Logic found in 'tweak-fixed-header-style'
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false); // Hide on scroll down
      } else {
        setVisible(true);  // Show on scroll up
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 w-full z-[1000] transition-transform duration-700 ease-sqs ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav 
        className={`w-full px-[4vw] md:px-[3.75vw] transition-all duration-500 ease-sqs ${
          scrolled 
            ? 'bg-sand/95 backdrop-blur-sm shadow-sm py-4' 
            : 'bg-transparent py-6 md:py-10'
        }`}
      >
        <div className="max-w-[1500px] mx-auto flex justify-between items-center text-charcoal">
          
          {/* LOGO: Dr. Maya Reynolds (Playfair Display, Italic) */}
          <div className="header-title z-50">
            <Link 
              href="/" 
              className="text-[clamp(1.5rem,4vw,2rem)] font-serif italic font-medium tracking-tight leading-none hover:opacity-70 transition-opacity duration-300"
            >
              Dr. Maya Reynolds
            </Link>
          </div>

          {/* DESKTOP NAV: Lato, Uppercase, Wide Tracking */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="/about" className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold hover:text-sage transition-colors duration-300">
              About
            </Link>
            <Link href="/services" className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold hover:text-sage transition-colors duration-300">
              Services
            </Link>
            <Link href="/faq" className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold hover:text-sage transition-colors duration-300">
              FAQ
            </Link>
            <Link href="/contact" className="text-[11px] font-sans uppercase tracking-[0.2em] font-bold hover:text-sage transition-colors duration-300">
              Contact
            </Link>
          </div>

          {/* MOBILE BURGER: Matches 'burger' class metrics (1px thickness, wide spacing) */}
          <button 
            className="md:hidden flex flex-col justify-center items-end w-10 h-10 group focus:outline-none z-50"
            aria-label="Menu"
          >
            <div className="space-y-[6px]">
              <span className="block w-8 h-[1px] bg-charcoal transition-transform duration-300 ease-sqs group-hover:-translate-x-1"></span>
              <span className="block w-8 h-[1px] bg-charcoal transition-transform duration-300 ease-sqs group-hover:translate-x-0"></span>
            </div>
          </button>

        </div>
      </nav>
    </header>
  );
}