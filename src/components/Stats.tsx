'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Briefcase, Star } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import IconSlider from './IconSlider';
import sliderIcons from '../utils/sliderIcons';

const getStats = (t: (key: string) => string) => [
  { number: 200, suffix: "+", label: t("stats.projects"), icon: Briefcase },
  { number: 150, suffix: "+", label: t("hero.clients"), icon: Users },
  { number: 98, suffix: "%", label: t("stats.satisfaction"), icon: Star },
  { number: 6, suffix: "Y", label: t("stats.experience"), icon: BookOpen }
];

// Animated Counter Component
function AnimatedCounter({ 
  end, 
  suffix = "",
  delay = 0,
  isVisible = false
}: { 
  end: number; 
  suffix?: string;
  delay?: number;
  isVisible?: boolean;
}) {
  const [count, setCount] = useState(0);
  const [shouldStart, setShouldStart] = useState(false);

  useEffect(() => {
    if (!isVisible || shouldStart) return;

    // Start animation when visible with delay
    const timer = setTimeout(() => {
      setShouldStart(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, delay, shouldStart]);

  useEffect(() => {
    if (!shouldStart) return;

    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth easing
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.round(end * easeOutQuart);
      
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, shouldStart]);
  
  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const stats = getStats(t);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [isStatsVisible]);

  return (
    <section className="pt-16 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-12">
            <span className="gradient-text-primary">{t('stats.title')}</span>
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center group glass rounded-2xl p-6 lg:p-8 border border-white/10 hover:border-cosmic-pink-500/30 transition-all duration-300"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-cosmic-pink-500" />
                </div>
                <div className="text-3xl lg:text-4xl xl:text-5xl font-black gradient-text-primary mb-2 leading-none">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    delay={index * 200}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/70 text-sm lg:text-base font-medium leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Icon Slider Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-0"
        >
          <IconSlider icons={sliderIcons} speed={40} />
        </motion.div>

      </div>
    </section>
  );
}