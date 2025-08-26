'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const sliderImages = [
  {
    src: 'https://kingsdevelopersapi.co.ke/projects/12/image-1723549459990-548094835.jpg?w=1920&q=100',
    alt: 'Kings Courtyard Exterior View',
    title: 'Modern Architecture'
  },
  {
    src: 'https://kingsdevelopersapi.co.ke/projects/12/image-1723549449903-277026691.jpg?w=1920&q=100',
    alt: 'Spacious Living Room',
    title: 'Luxury Interiors'
  },
  {
    src: 'https://kingsdevelopersapi.co.ke/projects/12/image-1723549442242-948120690.jpg?w=1920&q=100',
    alt: 'Master Bedroom',
    title: 'Comfortable Bedrooms'
  },
  {
    src: 'https://kingsdevelopersapi.co.ke/projects/12/image-1723549437949-896893702.jpg?w=1920&q=100',
    alt: 'Rooftop Amenities',
    title: 'Premium Amenities'
  },
];

export default function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === sliderImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? sliderImages.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === sliderImages.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-3 bg-gray-100 px-6 py-3 rounded-full shadow-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-gray-800 font-medium tracking-wide text-sm uppercase">
              Gallery
            </span>
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight">
            Experience
            <span className="block text-primary font-light italic">Kings Courtyard</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Take a virtual tour of our luxury apartments and discover the premium amenities 
            that define sophisticated living in Kilimani
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Image Display */}
          <div className="relative h-[60vh] lg:h-[70vh] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={sliderImages[currentIndex].src}
              alt={sliderImages[currentIndex].alt}
              fill
              className="object-cover transition-all duration-700 ease-out"
              priority={currentIndex === 0}
            />
            
            {/* Elegant Overlay with title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h3 className="text-white text-2xl sm:text-3xl font-serif font-light tracking-wide">
                    {sliderImages[currentIndex].title}
                  </h3>
                  <div className="w-12 h-px bg-primary mt-4"></div>
                </div>
              </div>
            </div>
            
            {/* Minimalist Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full transition-all duration-300 hover:scale-110 flex items-center justify-center border border-white/20"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            
            <button
              onClick={goToNext}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full transition-all duration-300 hover:scale-110 flex items-center justify-center border border-white/20"
              aria-label="Next image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>

          {/* Premium Thumbnail Navigation */}
          <div className="flex justify-center mt-8 gap-4">
            {sliderImages.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative group overflow-hidden rounded-xl transition-all duration-500 ease-out ${
                  currentIndex === index 
                    ? 'w-24 h-24 ring-2 ring-primary ring-offset-4 ring-offset-white scale-110 shadow-lg' 
                    : 'w-20 h-20 opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-all duration-300 group-hover:scale-110"
                />
                <div className={`absolute inset-0 transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-primary/20' 
                    : 'bg-black/20 group-hover:bg-black/10'
                }`}></div>
              </button>
            ))}
          </div>

          {/* Elegant Progress Indicators */}
          <div className="flex justify-center mt-8 gap-3">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1 rounded-full transition-all duration-500 ease-out ${
                  currentIndex === index 
                    ? 'w-8 bg-primary' 
                    : 'w-2 bg-gray-300 hover:bg-gray-400 hover:w-4'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
