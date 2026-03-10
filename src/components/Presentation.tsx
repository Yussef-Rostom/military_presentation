import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { slides } from '../data/slides';
import { Slide } from './Slide';

export const Presentation: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        handleNext(); 
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const progress = ((currentIndex + 1) / slides.length) * 100;

  return (
    <div className="w-screen h-screen bg-dark-bg text-slate-200 overflow-hidden relative flex flex-col bg-tech-pattern">
      <div className="bg-circuit-overlay" />

      {/* Persistent Logos - Top Corners */}
      <div className="absolute top-5 right-6 z-30">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white p-1.5 shadow-[0_0_15px_rgba(212,175,55,0.25)] ring-2 ring-brand-primary/30">
          <img src="/military.png" alt="الدفاع الشعبي والعسكري" className="w-full h-full object-contain rounded-full" />
        </div>
      </div>
      <div className="absolute top-5 left-6 z-30">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white p-1.5 shadow-[0_0_15px_rgba(212,175,55,0.25)] ring-2 ring-brand-primary/30">
          <img src="/minia_university.png" alt="كلية الحاسبات والمعلومات - جامعة المنيا" className="w-full h-full object-contain rounded-full" />
        </div>
      </div>
      
      {/* Sleek Top Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-dark-surface z-30">
        <motion.div 
          className="h-full bg-brand-primary shadow-[0_0_10px_rgba(212,175,55,0.8)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Main Slide Area */}
      <div className="flex-1 relative z-10 w-full">
        <AnimatePresence mode="popLayout">
          <Slide key={currentIndex} slide={slides[currentIndex]} />
        </AnimatePresence>
      </div>

      {/* Minimalist Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
        <div className="surface-panel px-6 py-2 flex items-center gap-8 backdrop-blur-md bg-dark-surface/90 border border-brand-primary/20 subtle-border">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`p-2 transition-colors duration-200 rounded-sm ${
              currentIndex === 0 
                ? 'opacity-30 cursor-not-allowed text-slate-500' 
                : 'text-brand-primary hover:bg-brand-primary/10 hover:text-white cursor-pointer'
            }`}
            aria-label="السابق"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-1.5 font-bold tracking-widest text-slate-400 font-mono text-sm">
            <span className="text-white">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="text-brand-primary/50">/</span>
            <span>{String(slides.length).padStart(2, '0')}</span>
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === slides.length - 1}
            className={`p-2 transition-colors duration-200 rounded-sm ${
              currentIndex === slides.length - 1 
                ? 'opacity-30 cursor-not-allowed text-slate-500' 
                : 'text-brand-primary hover:bg-brand-primary/10 hover:text-white cursor-pointer'
            }`}
            aria-label="التالي"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
