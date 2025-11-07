'use client';

import { motion } from 'framer-motion';
import { Settings, Award } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import CustomIcon from './icons/CustomIcon';

// Animated Counter Component for Features Stats
function AnimatedCounter({ 
  value, 
  delay = 0,
  isVisible = false
}: { 
  value: string; 
  delay?: number;
  isVisible?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState('0')
  const [shouldStart, setShouldStart] = useState(false)

  useEffect(() => {
    if (!isVisible || shouldStart) return

    // Start animation when visible with delay
    const timer = setTimeout(() => {
      setShouldStart(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [isVisible, delay, shouldStart])

  useEffect(() => {
    if (!shouldStart) return

    // Extract numeric value and suffix/prefix
    const numMatch = value.match(/(\d+(?:\.\d+)?)/)
    const num = numMatch ? parseFloat(numMatch[1]) : 0
    const prefix = value.substring(0, value.indexOf(numMatch?.[1] || ''))
    const suffix = value.substring((value.indexOf(numMatch?.[1] || '') + (numMatch?.[1]?.length || 0)))

    if (num === 0) {
      setDisplayValue(value)
      return
    }

    const duration = 2000
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Smooth easing
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = num * easeOutQuart
      
      // Format based on original value
      let formattedValue: string
      if (value.includes('.')) {
        formattedValue = currentValue.toFixed(1)
      } else {
        formattedValue = Math.round(currentValue).toString()
      }
      
      setDisplayValue(prefix + formattedValue + suffix)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value, shouldStart])
  
  return <span>{displayValue}</span>
}

const getFeatures = (t: (key: string) => string) => [
  {
    iconName: "050-website", // Website/Web development icon
    title: t("features.websiteCustomization.title") || "Website Customization",
    description: t("features.websiteCustomization.description") || "Transform existing websites with modern designs, improved functionality, and better performance.",
    gradient: "from-cosmic-pink-500 to-cosmic-orange-500"
  },
  {
    iconName: "001-megaphone", // Marketing/promotion icon
    title: t("features.socialMedia.title") || "Social Media Marketing", 
    description: t("features.socialMedia.description") || "Strategic social media campaigns that build brand awareness and drive customer engagement.",
    gradient: "from-cosmic-purple-500 to-cosmic-blue-500"
  },
  {
    iconName: "030-programming", // Programming/development icon
    title: t("features.customDev.title") || "Custom Development",
    description: t("features.customDev.description") || "Tailored software solutions designed specifically for your business needs and requirements.",
    gradient: "from-cosmic-cyan-400 to-cosmic-blue-500"
  },
  {
    iconName: "013-data link", // API/data connection icon
    title: t("features.apiIntegration.title") || "API Integration",
    description: t("features.apiIntegration.description") || "Seamless third-party integrations and custom API development for enhanced functionality.",
    gradient: "from-cosmic-magenta-500 to-cosmic-pink-500"
  },
  {
    iconName: "009-design thinking", // AI/intelligence icon
    title: t("features.aiIntegration.title") || "AI Integration",
    description: t("features.aiIntegration.description") || "Intelligent AI solutions and chatbots that automate processes and enhance user experiences.",
    gradient: "from-cosmic-pink-500 to-cosmic-orange-500"
  },
  {
    iconName: "025-headphone", // Support/customer service icon
    title: t("features.freeSupport.title") || "Free Support",
    description: t("features.freeSupport.description") || "Comprehensive support and maintenance services to ensure your projects run smoothly 24/7.",
    gradient: "from-cosmic-purple-500 to-cosmic-blue-500"
  }
];

export default function Features() {
  const { t } = useLanguage();
  const features = getFeatures(t);
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Intersection observer for stats animation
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
    <section id="features" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="gradient-text-secondary">{t('features.title')}</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-3xl p-8 text-center group hover:shadow-2xl hover:shadow-white/10 transition-all duration-300"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                <CustomIcon 
                  name={feature.iconName} 
                  className="w-16 h-16 mx-auto brightness-0 invert" 
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                {feature.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature Showcase Cards */}
        <motion.div 
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass rounded-3xl p-12 group hover:scale-105 transition-all duration-300">
            <div className="mb-6">
              <Settings className="w-12 h-12" />
            </div>
            <h3 className="text-3xl font-bold mb-6 gradient-text-primary">
              {t('features.fullStack.title')}
            </h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              {t('features.fullStack.description')}
            </p>
            <ul className="space-y-3">
              {[
                t('features.fullStack.item1'),
                t('features.fullStack.item2'),
                t('features.fullStack.item3'),
                t('features.fullStack.item4')
              ].map((item) => (
                <li key={item} className="flex items-center text-white/80">
                  <span className="text-cosmic-cyan-400 mr-3">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-12 group hover:scale-105 transition-all duration-300">
            <div className="mb-6">
              <Award className="w-12 h-12" />
            </div>
            <h3 className="text-3xl font-bold mb-6 gradient-text-secondary">
              {t('features.excellence.title')}
            </h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              {t('features.excellence.description')}
            </p>
            <div 
              className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center"
              ref={statsRef}
            >
              <div className="space-y-2">
                <div className="text-2xl sm:text-3xl font-bold gradient-text-primary">
                  <AnimatedCounter 
                    value="200+"
                    delay={0}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/60 text-sm sm:text-base">{t('features.excellence.projects')}</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl sm:text-3xl font-bold gradient-text-primary">
                  <AnimatedCounter 
                    value="98%"
                    delay={200}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/60 text-sm sm:text-base leading-tight">{t('features.excellence.clients')}</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl sm:text-3xl font-bold gradient-text-primary">
                  <AnimatedCounter 
                    value="6Y"
                    delay={400}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/60 text-sm sm:text-base">{t('features.excellence.experience')}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}