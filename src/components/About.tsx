'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Target, 
  Eye, 
  Award, 
  Calendar,
  Globe,
  Code,
  Lightbulb,
  Heart,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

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

export default function About() {
  const { t } = useLanguage();
  
  const milestones = [
    {
      year: "2019",
      title: t('about.milestones.milestone1.title'),
      description: t('about.milestones.milestone1.description')
    },
    {
      year: "2020",
      title: t('about.milestones.milestone2.title'),
      description: t('about.milestones.milestone2.description')
    },
    {
      year: "2022",
      title: t('about.milestones.milestone3.title'),
      description: t('about.milestones.milestone3.description')
    },
    {
      year: "2024",
      title: t('about.milestones.milestone4.title'),
      description: t('about.milestones.milestone4.description')
    }
  ];

  const values = [
    {
      icon: Code,
      title: t('about.values.value1.title'),
      description: t('about.values.value1.description')
    },
    {
      icon: Users,
      title: t('about.values.value2.title'),
      description: t('about.values.value2.description')
    },
    {
      icon: Lightbulb,
      title: t('about.values.value3.title'),
      description: t('about.values.value3.description')
    },
    {
      icon: Heart,
      title: t('about.values.value4.title'),
      description: t('about.values.value4.description')
    }
  ];

  const stats = [
    { number: 500, suffix: "+", label: t('about.stats.projectsCompleted') },
    { number: 15, suffix: "+", label: t('about.stats.countriesServed') },
    { number: 6, suffix: "", label: t('about.stats.yearsExcellence') },
    { number: 98, suffix: "%", label: t('about.stats.clientSatisfaction') }
  ];

  // State for animated stats
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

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
    <section className="py-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            {t('about.hero.title')} <span className="gradient-text-primary">{t('about.hero.company')}</span>
          </h1>
          <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
            {t('about.hero.description')}
          </p>
        </motion.div>

        {/* Mission, Vision, Purpose Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Target className="w-16 h-16 mx-auto text-cosmic-pink-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-primary">{t('about.mission.title')}</h3>
            <p className="text-white/70 leading-relaxed">
              {t('about.mission.description')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Eye className="w-16 h-16 mx-auto text-cosmic-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-secondary">{t('about.vision.title')}</h3>
            <p className="text-white/70 leading-relaxed">
              {t('about.vision.description')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Globe className="w-16 h-16 mx-auto text-cosmic-orange-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-primary">{t('about.purpose.title')}</h3>
            <p className="text-white/70 leading-relaxed">
              {t('about.purpose.description')}
            </p>
          </motion.div>
        </div>

        {/* Company Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                {t('about.story.title')} <span className="gradient-text-primary">{t('about.story.titleHighlight')}</span>
              </h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  {t('about.story.paragraph1')}
                </p>
                <p>
                  {t('about.story.paragraph2')}
                </p>
                <p>
                  {t('about.story.paragraph3')}
                </p>
              </div>
            </div>
            
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-8 text-center gradient-text-secondary">{t('about.milestones.title')}</h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold min-w-fit">
                      {milestone.year}
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{milestone.title}</h4>
                      <p className="text-white/70 text-sm">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Company Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              {t('about.values.sectionTitle')} <span className="gradient-text-primary">{t('about.values.sectionTitleHighlight')}</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              {t('about.values.sectionDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-4 rounded-xl">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-white/70 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              {t('about.stats.sectionTitle')} <span className="gradient-text-primary">{t('about.stats.sectionTitleHighlight')}</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              {t('about.stats.sectionDescription')}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center glass rounded-2xl p-8 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    delay={index * 200}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/70 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center glass rounded-3xl p-12"
        >
          <h2 className="text-4xl font-bold mb-6">
            {t('about.cta.title')} <span className="gradient-text-primary">{t('about.cta.titleHighlight')}</span>?
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto">
            {t('about.cta.description')}
          </p>
          <motion.a
            href="/contact"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-10 py-4 rounded-full text-xl font-semibold text-white hover:shadow-2xl hover:shadow-cosmic-pink-500/30 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>{t('about.cta.button')}</span>
            <ArrowRight className="w-6 h-6" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}