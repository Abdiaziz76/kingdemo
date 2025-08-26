'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToForm = () => {
    const formElement = document.getElementById('lead-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: 'url("https://kingsdevelopersapi.co.ke/projects/12/image-1723549459990-548094835.jpg?w=1920&q=100")'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />
      
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center space-y-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          
          {/* Subtitle */}
                      <div className="inline-flex items-center gap-3 bg-black/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-white font-medium tracking-wide text-sm uppercase">
              Exclusive Launch
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.9] tracking-tight">
            Own a Piece of
            <span className="block text-primary font-light italic">Kilimani</span>
          </h1>
          
          {/* Subheadline */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white/95 font-light tracking-wide">
              Luxury 2 & 3 Bedroom Apartments
            </h2>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xl font-semibold">From Kshs 13.5M</span>
              </div>
              <div className="w-1 h-1 bg-white/70 rounded-full"></div>
              <span className="font-medium text-white/90">Spacious Units</span>
              <div className="w-1 h-1 bg-white/70 rounded-full"></div>
              <span className="font-medium text-white/90">Prime Location</span>
            </div>
          </div>
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button 
              onClick={scrollToForm}
              className="group relative bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-semibold text-lg tracking-wide transition-all duration-300 hover:shadow-2xl hover:shadow-primary/25 transform hover:-translate-y-1"
            >
              <span className="relative z-10">Book a Site Visit</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <button 
              onClick={scrollToForm}
              className="group border-2 border-white/30 hover:border-white text-white hover:bg-white hover:text-secondary px-8 py-4 rounded-2xl font-semibold text-lg tracking-wide transition-all duration-300 backdrop-blur-sm"
            >
              Download Brochure
            </button>
          </div>

          {/* Features Strip */}
          <div className="hidden lg:flex justify-center items-center gap-12 pt-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">108-142</div>
              <div className="text-sm uppercase tracking-wider text-white/80">Sqm</div>
            </div>
            <div className="w-px h-12 bg-white/30"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm uppercase tracking-wider text-white/80">Security</div>
            </div>
            <div className="w-px h-12 bg-white/30"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Premium</div>
              <div className="text-sm uppercase tracking-wider text-white/80">Amenities</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Elegant Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
