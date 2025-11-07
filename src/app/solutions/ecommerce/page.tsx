'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { ShoppingCart, CreditCard, Truck, Shield, TrendingUp, Zap } from 'lucide-react';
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
    const timer = setTimeout(() => setShouldStart(true), delay);
    return () => clearTimeout(timer);
  }, [isVisible, delay, shouldStart]);

  useEffect(() => {
    if (!shouldStart) return;
    const duration = 2000;
    const increment = end / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, shouldStart]);

  return <span className="tabular-nums">{prefix}{count}{suffix}</span>;
}

export default function Ecommerce() {
  const { t } = useLanguage();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsStatsVisible(true);
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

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
                <ShoppingCart className="w-20 h-20 text-cosmic-green-500" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">$</span>
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('ecommerce.hero.title')} <span className="gradient-text-primary">{t('ecommerce.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('ecommerce.hero.subtitle')}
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
                <ShoppingCart className="w-5 h-5 mr-2" />
                {t('ecommerce.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                {t('ecommerce.hero.ctaSecondary')}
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
                {t('ecommerce.features.title')} <span className="gradient-text-primary">{t('ecommerce.features.titleHighlight')}</span> {t('ecommerce.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('ecommerce.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "012-payment",
                  titleKey: "ecommerce.features.feature1.title",
                  descKey: "ecommerce.features.feature1.description",
                  color: "from-green-400 to-emerald-500"
                },
                {
                  iconName: "034-shield",
                  titleKey: "ecommerce.features.feature2.title",
                  descKey: "ecommerce.features.feature2.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "020-store front",
                  titleKey: "ecommerce.features.feature3.title",
                  descKey: "ecommerce.features.feature3.description",
                  color: "from-orange-400 to-red-500"
                },
                {
                  iconName: "041-app",
                  titleKey: "ecommerce.features.feature4.title",
                  descKey: "ecommerce.features.feature4.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "024-data chart",
                  titleKey: "ecommerce.features.feature5.title",
                  descKey: "ecommerce.features.feature5.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "035-shopping bag",
                  titleKey: "ecommerce.features.feature6.title",
                  descKey: "ecommerce.features.feature6.description",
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
                  <p className="text-white/70 leading-relaxed">{t(feature.descKey)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Store Types Section */}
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
                {t('ecommerce.storeTypes.title')} <span className="gradient-text-primary">{t('ecommerce.storeTypes.titleHighlight')}</span> {t('ecommerce.storeTypes.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('ecommerce.storeTypes.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  titleKey: "ecommerce.storeTypes.type1.title",
                  descKey: "ecommerce.storeTypes.type1.description",
                  examples: ["ecommerce.storeTypes.type1.example1", "ecommerce.storeTypes.type1.example2", "ecommerce.storeTypes.type1.example3", "ecommerce.storeTypes.type1.example4"]
                },
                {
                  titleKey: "ecommerce.storeTypes.type2.title",
                  descKey: "ecommerce.storeTypes.type2.description",
                  examples: ["ecommerce.storeTypes.type2.example1", "ecommerce.storeTypes.type2.example2", "ecommerce.storeTypes.type2.example3", "ecommerce.storeTypes.type2.example4"]
                },
                {
                  titleKey: "ecommerce.storeTypes.type3.title",
                  descKey: "ecommerce.storeTypes.type3.description",
                  examples: ["ecommerce.storeTypes.type3.example1", "ecommerce.storeTypes.type3.example2", "ecommerce.storeTypes.type3.example3", "ecommerce.storeTypes.type3.example4"]
                },
                {
                  titleKey: "ecommerce.storeTypes.type4.title",
                  descKey: "ecommerce.storeTypes.type4.description",
                  examples: ["ecommerce.storeTypes.type4.example1", "ecommerce.storeTypes.type4.example2", "ecommerce.storeTypes.type4.example3", "ecommerce.storeTypes.type4.example4"]
                }
              ].map((type, index) => (
                <motion.div
                  key={type.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{t(type.titleKey)}</h3>
                  <p className="text-white/70 mb-4">{t(type.descKey)}</p>
                  <ul className="space-y-2">
                    {type.examples.map((exampleKey) => (
                      <li key={exampleKey} className="text-sm text-white/60">• {t(exampleKey)}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Metrics */}
        <section className="py-16 px-6" ref={statsRef}>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12 text-center"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-12">
                {t('ecommerce.stats.title')} <span className="gradient-text-primary">{t('ecommerce.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { end: 250, suffix: "%", labelKey: "ecommerce.stats.sales", iconName: "024-Grow up" },
                  { end: 47, suffix: "%", labelKey: "ecommerce.stats.conversion", iconName: "044-target" },
                  { end: 89, suffix: "%", labelKey: "ecommerce.stats.satisfaction", iconName: "022-like" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.labelKey}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="mb-2 flex justify-center">
                      <CustomIcon name={stat.iconName} className="w-10 h-10 brightness-0 invert" />
                    </div>
                    <div className="text-4xl font-black gradient-text-primary mb-2">
                      <AnimatedCounter 
                        end={stat.end} 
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
                {t('ecommerce.cta.title')} <span className="gradient-text-primary">{t('ecommerce.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('ecommerce.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                {t('ecommerce.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}