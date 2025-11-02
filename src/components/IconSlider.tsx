'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IconSliderProps {
  icons: string[];
  speed?: number;
}

export default function IconSlider({ icons, speed = 30 }: IconSliderProps) {
  const [duplicatedIcons, setDuplicatedIcons] = useState<string[]>([]);

  useEffect(() => {
    // Duplicate icons to create seamless loop
    setDuplicatedIcons([...icons, ...icons, ...icons]);
  }, [icons]);

  return (
    <div className="w-full overflow-hidden py-0 mt-10">
      <div className="relative">
        <motion.div
          className="flex gap-8 items-center"
          animate={{
            x: [`0%`, `-${100 / 3}%`],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: speed,
              ease: "linear",
            },
          }}
          
          style={{ width: '300%' }}
        >
          {duplicatedIcons.map((icon, index) => (
            <motion.div
              key={`${icon}-${index}`}
              className="flex-shrink-0 w-16 h-16 md:w-10 md:h-10 opacity-50 hover:opacity-100 transition-opacity duration-300"
              whileHover={{ scale: 1.04 }}
            >
              <img 
                src={`/icons/${icon}`} 
                alt={`Technology ${icon.replace('.svg', '').replace(/^\d+-/, '')}`}
                className="w-full h-full object-contain filter brightness-0 invert"
              />
            </motion.div>
          ))}
        </motion.div>
        
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-cosmic-dark to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-cosmic-dark to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
}