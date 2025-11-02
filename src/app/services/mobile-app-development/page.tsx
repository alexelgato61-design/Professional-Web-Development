'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Smartphone, Users, Code, Zap, Shield, Rocket } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomIcon from '@/components/CustomIcon';
import { useLanguage } from '@/contexts/LanguageContext';

// Animated Counter Component
function AnimatedCounter({ 
  end, 
  suffix = "",
  prefix = "",
  delay = 0,
  isVisible = false
}: { 
  end: number; 
  suffix?: string;
  prefix?: string;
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
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function MobileAppDevelopment() {
  const { t } = useLanguage();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isStatsVisible]);

  return (
    <div className="min-h-screen bg-cosmic-navy-900 text-white overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cosmic-navy-800 via-cosmic-navy-900 to-cosmic-navy-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-cosmic-purple-500/10 via-transparent to-cosmic-blue-500/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cosmic-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cosmic-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 flex justify-center"
            >
              <div className="relative">
                <CustomIcon name="015-smartphone" className="w-20 h-20 brightness-0 invert" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <Code className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('mobileApp.hero.title')} <span className="gradient-text-primary">{t('mobileApp.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('mobileApp.hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                {t('mobileApp.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Zap className="w-5 h-5 mr-2" />
                {t('mobileApp.hero.ctaSecondary')}
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                {t('mobileApp.features.title')} <span className="gradient-text-primary">{t('mobileApp.features.titleHighlight')}</span> {t('mobileApp.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('mobileApp.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "041-app",
                  titleKey: "mobileApp.feature.crossPlatform.title",
                  descriptionKey: "mobileApp.feature.crossPlatform.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "019-interaction",
                  titleKey: "mobileApp.feature.uxDesign.title",
                  descriptionKey: "mobileApp.feature.uxDesign.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "020-performance",
                  titleKey: "mobileApp.feature.performance.title",
                  descriptionKey: "mobileApp.feature.performance.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "034-shield",
                  titleKey: "mobileApp.feature.security.title",
                  descriptionKey: "mobileApp.feature.security.description",
                  color: "from-red-400 to-orange-500"
                },
                {
                  iconName: "api-integration",
                  titleKey: "mobileApp.feature.integration.title",
                  descriptionKey: "mobileApp.feature.integration.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "007-cloud",
                  titleKey: "mobileApp.feature.scalable.title",
                  descriptionKey: "mobileApp.feature.scalable.description",
                  color: "from-indigo-400 to-purple-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-2xl p-8 text-center group cursor-pointer"
                >
                  <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                    <CustomIcon name={feature.iconName} className="w-16 h-16 brightness-0 invert" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{t(feature.titleKey)}</h3>
                  <p className="text-white/70 leading-relaxed">{t(feature.descriptionKey)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* App Types Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                {t('mobileApp.appTypes.title')} <span className="gradient-text-primary">{t('mobileApp.appTypes.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('mobileApp.appTypes.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  titleKey: "mobileApp.appType.ecommerce.title",
                  descriptionKey: "mobileApp.appType.ecommerce.description",
                  iconName: "017-online shopping",
                  features: ["Payment Integration", "Product Catalogs", "Order Tracking", "Push Notifications"]
                },
                {
                  titleKey: "mobileApp.appType.social.title",
                  descriptionKey: "mobileApp.appType.social.description",
                  iconName: "046-social network",
                  features: ["Real-time Chat", "Social Feeds", "Media Sharing", "User Profiles"]
                },
                {
                  titleKey: "mobileApp.appType.business.title",
                  descriptionKey: "mobileApp.appType.business.description",
                  iconName: "037-project management",
                  features: ["Task Management", "Team Collaboration", "Document Sharing", "Analytics"]
                },
                {
                  titleKey: "mobileApp.appType.healthcare.title",
                  descriptionKey: "mobileApp.appType.healthcare.description",
                  iconName: "016-health clinic",
                  features: ["Health Tracking", "Appointment Booking", "Telemedicine", "Fitness Goals"]
                },
                {
                  titleKey: "mobileApp.appType.education.title",
                  descriptionKey: "mobileApp.appType.education.description",
                  iconName: "011-education",
                  features: ["Course Management", "Interactive Content", "Progress Tracking", "Assessments"]
                },
                {
                  titleKey: "mobileApp.appType.entertainment.title",
                  descriptionKey: "mobileApp.appType.entertainment.description",
                  iconName: "048-movie",
                  features: ["Media Streaming", "Content Management", "User Engagement", "Offline Mode"]
                }
              ].map((appType, index) => (
                <motion.div
                  key={appType.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="mb-6 text-center">
                    <CustomIcon name={appType.iconName} className="w-12 h-12 brightness-0 invert mx-auto" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary text-center">{t(appType.titleKey)}</h3>
                  <p className="text-white/70 mb-6 text-center">{t(appType.descriptionKey)}</p>
                  <ul className="space-y-2">
                    {appType.features.map((feature) => (
                      <li key={feature} className="text-white/60 flex items-center">
                        <CustomIcon name="005-correct" className="w-4 h-4 mr-3 brightness-0 invert" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                {t('mobileApp.process.title')} <span className="gradient-text-primary">{t('mobileApp.process.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('mobileApp.process.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  titleKey: "mobileApp.process.step1.title",
                  descriptionKey: "mobileApp.process.step1.description"
                },
                {
                  step: "2",
                  titleKey: "mobileApp.process.step2.title",
                  descriptionKey: "mobileApp.process.step2.description"
                },
                {
                  step: "3",
                  titleKey: "mobileApp.process.step3.title",
                  descriptionKey: "mobileApp.process.step3.description"
                },
                {
                  step: "4",
                  titleKey: "mobileApp.process.step4.title",
                  descriptionKey: "mobileApp.process.step4.description"
                },
                {
                  step: "5",
                  titleKey: "mobileApp.process.step5.title",
                  descriptionKey: "mobileApp.process.step5.description"
                },
                {
                  step: "6",
                  titleKey: "mobileApp.process.step6.title",
                  descriptionKey: "mobileApp.process.step6.description"
                }
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-6 glass rounded-2xl p-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-black text-white">{process.step}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{t(process.titleKey)}</h3>
                    <p className="text-white/70">{t(process.descriptionKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Metrics */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              ref={statsRef}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12 text-center"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-12">
                {t('mobileApp.stats.title')} <span className="gradient-text-primary">{t('mobileApp.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { number: 4.8, suffix: "★", labelKey: "mobileApp.stats.rating", iconName: "022-like" },
                  { number: 300, suffix: "%", labelKey: "mobileApp.stats.engagement", iconName: "046-social network" },
                  { number: 99.9, suffix: "%", labelKey: "mobileApp.stats.uptime", iconName: "043-success" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.labelKey}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="mb-4 flex justify-center">
                      <CustomIcon name={stat.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div className="text-4xl font-black gradient-text-primary mb-2">
                      <AnimatedCounter 
                        end={stat.number} 
                        suffix={stat.suffix}
                        delay={index * 200}
                        isVisible={isStatsVisible}
                      />
                    </div>
                    <div className="text-white/70">{t(stat.labelKey)}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                {t('mobileApp.cta.title')} <span className="gradient-text-primary">{t('mobileApp.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('mobileApp.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('mobileApp.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}