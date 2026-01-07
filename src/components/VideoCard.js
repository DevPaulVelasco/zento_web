import React from 'react';
import { Play, Clock, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoCard = ({ course, onClick }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => onClick(course)}
      className="group cursor-pointer flex flex-col w-[280px] md:w-[320px] flex-shrink-0"
    >
      
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 shadow-lg">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300">
             <Play fill="white" className="w-6 h-6 text-white ml-1" />
          </div>
        </div>

        
        <div className="absolute top-3 left-3 flex gap-2">
            
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-primary/90 text-white rounded-md backdrop-blur-sm shadow-sm">
                {course.category}
            </span>
        </div>
        
        
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md text-white text-xs font-medium px-2 py-1 rounded-lg">
          <Clock size={12} />
          <span>{course.duration || "4h 20m"}</span>
        </div>
      </div>

      
      <div className="pt-4 px-1 flex flex-col gap-1">
        
        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        
        
        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <span className="font-medium hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                {course.instructor}
            </span>
            <BadgeCheck size={14} className="text-blue-500" />
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;