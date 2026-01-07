import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, ChevronRight, ChevronLeft } from 'lucide-react';

const HeroCarousel = ({ courses, onPlay }) => {
  // Filtramos solo los cursos destacados
  const featuredCourses = courses.filter(c => c.featured);
  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 8000); 
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === featuredCourses.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? featuredCourses.length - 1 : prev - 1));
  };

  if (featuredCourses.length === 0) return null;

  return (
    <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden bg-black group">
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          
          <img 
            src={featuredCourses[currentIndex].image} 
            alt={featuredCourses[currentIndex].title} 
            className="w-full h-full object-cover opacity-60"
          />
          
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full mt-20">
          <motion.div 
            key={`content-${currentIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-xl space-y-6"
          >
            <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-md uppercase tracking-wider mb-2">
              Novedad Destacada
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
              {featuredCourses[currentIndex].title}
            </h1>
            <p className="text-lg text-gray-200 line-clamp-3">
              {featuredCourses[currentIndex].description}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => onPlay(featuredCourses[currentIndex])}
                className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-full transition-all transform hover:scale-105"
              >
                <Play fill="currentColor" className="w-5 h-5" />
                Comenzar Curso
              </button>
              <button className="flex items-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-full border border-white/20 transition-all">
                <Info className="w-5 h-5" />
                Más Información
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      
      <div className="absolute bottom-10 right-10 flex gap-2 z-20">
        {featuredCourses.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentIndex ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
      
      
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-primary text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hidden md:block">
        <ChevronLeft size={30} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-primary text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hidden md:block">
        <ChevronRight size={30} />
      </button>
    </div>
  );
};

export default HeroCarousel;