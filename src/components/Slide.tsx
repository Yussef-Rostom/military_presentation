import React from 'react';
import { motion } from 'framer-motion';
import type { SlideData } from '../data/slides';
import { VisualPlaceholder } from './VisualPlaceholder';

interface SlideProps {
  slide: SlideData;
}

export const Slide: React.FC<SlideProps> = ({ slide }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
        ease: 'easeOut' as const,
        duration: 0.5
      }
    },
    exit: { 
      opacity: 0, 
      transition: { duration: 0.3, ease: 'easeIn' as const } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5,
        ease: 'easeOut' as const
      } 
    }
  };

  const isEven = slide.id % 2 === 0;

  if (slide.id === 1) {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full h-full flex flex-col items-center justify-center p-8 md:p-12 lg:p-20 relative"
      >
        <div className="max-w-5xl text-center z-10 space-y-16">
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_0_30px_rgba(212,175,55,0.25)]"
          >
            {slide.title}
          </motion.h1>
          
          <div className="flex flex-col gap-6 items-center w-full max-w-3xl mx-auto">
            {slide.points.map((point, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="flex items-center text-center p-6 rounded-none border-l-2 border-r-2 border-brand-primary/20 bg-dark-surface/40 backdrop-blur-md w-full relative group hover:bg-dark-surface/60 transition-colors duration-300"
              >
                <div className="absolute left-0 top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex-1">
                  <p className="text-xl md:text-2xl font-medium text-slate-300 leading-relaxed font-sans">
                    {point}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full h-full flex items-center justify-center p-8 md:p-12 lg:p-20 relative"
    >
      <div className={`w-full max-w-7xl mx-auto flex flex-col ${!slide.noVisual ? (isEven ? 'lg:flex-row-reverse' : 'lg:flex-row') : ''} gap-12 lg:gap-20 items-center relative z-10`}>
        
        {/* Content Side */}
        <div className={`${slide.noVisual ? 'w-full max-w-4xl' : 'flex-1'} flex flex-col justify-center space-y-8 w-full`}>
          <motion.h1 
            variants={itemVariants}
            className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white border-b-2 border-brand-primary/20 pb-6 inline-block ${slide.noVisual ? 'text-center' : ''}`}
          >
            {slide.title}
          </motion.h1>
          
          <div className="space-y-4 mt-8 w-full">
            {slide.points.map((point, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="flex items-start p-6 surface-panel bg-dark-surface/60 backdrop-blur-md group hover:bg-dark-surface transition-all duration-300 w-full border-l-4 border-l-transparent hover:border-l-brand-primary"
              >
                <div className="w-2 h-2 rotate-45 mt-3 ml-6 flex-shrink-0 bg-brand-primary shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <p className="text-xl md:text-2xl font-medium text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual Side */}
        {!slide.noVisual && (
          <motion.div 
            variants={itemVariants}
            className="flex-1 w-full relative flex justify-center"
          >
            <div className="w-full max-w-lg aspect-square relative before:absolute before:inset-0 before:border before:border-brand-primary/20 before:translate-x-4 before:translate-y-4 before:-z-10">
              {slide.imageUrl && slide.id !== 1 ? (
                <img 
                  src={slide.imageUrl} 
                  alt={slide.title} 
                  className="w-full h-full object-cover surface-panel min-h-[300px] md:min-h-[400px] grayscale hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100"
                />
              ) : (
                <VisualPlaceholder type={slide.placeholderType} />
              )}
            </div>
          </motion.div>
        )}

      </div>
    </motion.div>
  );
};
