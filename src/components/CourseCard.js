import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, SignalHigh } from 'lucide-react'; // Iconos para metadatos

const CourseCard = ({ title, image, videoUrl, category, onPlay }) => {
  
  const handleClick = () => {
    if (videoUrl && onPlay) {
      onPlay(videoUrl);
    }
  };

  
  const fakeDuration = "2h 45m";
  const fakeLevel = "Intermedio";

  return (
    <motion.div 
      
      className="relative w-[300px] md:w-[340px] rounded-2xl cursor-pointer overflow-hidden group border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111] shadow-sm dark:shadow-none flex flex-col"
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 } 
      }}
      onClick={handleClick}
    >
      
      <div className="relative h-[180px] w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        
        <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/40"></div>

        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 shadow-lg">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>

        
        <div className="absolute top-3 left-3">
           <span className="text-[10px] font-bold tracking-wider uppercase text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
             {category}
           </span>
        </div>
      </div>

      
      <div className="p-5 flex flex-col flex-1 justify-between border-t border-slate-100 dark:border-white/5">
        <div>
            
            <h4 className="text-slate-900 dark:text-white font-bold text-lg leading-tight mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
            </h4>
        </div>
        
        
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{fakeDuration}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <SignalHigh className="w-4 h-4" />
                <span>{fakeLevel}</span>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;