'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Target, TrendingUp, Zap, Eye, BarChart3, Rocket } from 'lucide-react';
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

    const duration = 2000; // 2 seconds
    const increment = end / (duration / 16); // 60fps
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

  return (
    <span className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function DigitalAdvertising() {
  const { t } = useLanguage();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for stats section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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
                <CustomIcon name="001-ads campaign" className="w-20 h-20 brightness-0 invert" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <Target className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('digitalAds.hero.title')} <span className="gradient-text-primary">{t('digitalAds.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('digitalAds.hero.subtitle')}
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
                <Target className="w-5 h-5 mr-2" />
                {t('digitalAds.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                {t('digitalAds.hero.ctaSecondary')}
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
                {t('digitalAds.features.title')} <span className="gradient-text-primary">{t('digitalAds.features.titleHighlight')}</span> {t('digitalAds.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('digitalAds.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "021-targeted marketing",
                  titleKey: "digitalAds.features.feature1.title",
                  descKey: "digitalAds.features.feature1.description",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "007-data analytics",
                  titleKey: "digitalAds.features.feature2.title",
                  descKey: "digitalAds.features.feature2.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "044-target",
                  titleKey: "digitalAds.features.feature3.title",
                  descKey: "digitalAds.features.feature3.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "025-video advertising",
                  titleKey: "digitalAds.features.feature4.title",
                  descKey: "digitalAds.features.feature4.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "024-data chart",
                  titleKey: "digitalAds.features.feature5.title",
                  descKey: "digitalAds.features.feature5.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "098-promotion",
                  titleKey: "digitalAds.features.feature6.title",
                  descKey: "digitalAds.features.feature6.description",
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

        {/* Advertising Platforms Section */}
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
                {t('digitalAds.platforms.title')} <span className="gradient-text-primary">{t('digitalAds.platforms.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('digitalAds.platforms.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  titleKey: "digitalAds.platforms.platform1.title",
                  descKey: "digitalAds.platforms.platform1.description",
                  iconName: "013-search",
                  features: ["digitalAds.platforms.platform1.feature1", "digitalAds.platforms.platform1.feature2", "digitalAds.platforms.platform1.feature3", "digitalAds.platforms.platform1.feature4", "digitalAds.platforms.platform1.feature5", "digitalAds.platforms.platform1.feature6"]
                },
                {
                  titleKey: "digitalAds.platforms.platform2.title",
                  descKey: "digitalAds.platforms.platform2.description",
                  iconName: "046-social network",
                  features: ["digitalAds.platforms.platform2.feature1", "digitalAds.platforms.platform2.feature2", "digitalAds.platforms.platform2.feature3", "digitalAds.platforms.platform2.feature4", "digitalAds.platforms.platform2.feature5", "digitalAds.platforms.platform2.feature6"]
                },
                {
                  titleKey: "digitalAds.platforms.platform3.title",
                  descKey: "digitalAds.platforms.platform3.description",
                  iconName: "005-briefcase",
                  features: ["digitalAds.platforms.platform3.feature1", "digitalAds.platforms.platform3.feature2", "digitalAds.platforms.platform3.feature3", "digitalAds.platforms.platform3.feature4", "digitalAds.platforms.platform3.feature5", "digitalAds.platforms.platform3.feature6"]
                },
                {
                  titleKey: "digitalAds.platforms.platform4.title",
                  descKey: "digitalAds.platforms.platform4.description",
                  iconName: "025-video advertising",
                  features: ["digitalAds.platforms.platform4.feature1", "digitalAds.platforms.platform4.feature2", "digitalAds.platforms.platform4.feature3", "digitalAds.platforms.platform4.feature4", "digitalAds.platforms.platform4.feature5", "digitalAds.platforms.platform4.feature6"]
                },
                {
                  titleKey: "digitalAds.platforms.platform5.title",
                  descKey: "digitalAds.platforms.platform5.description",
                  iconName: "040-chat",
                  features: ["digitalAds.platforms.platform5.feature1", "digitalAds.platforms.platform5.feature2", "digitalAds.platforms.platform5.feature3", "digitalAds.platforms.platform5.feature4", "digitalAds.platforms.platform5.feature5", "digitalAds.platforms.platform5.feature6"]
                },
                {
                  titleKey: "digitalAds.platforms.platform6.title",
                  descKey: "digitalAds.platforms.platform6.description",
                  iconName: "017-online shopping",
                  features: ["digitalAds.platforms.platform6.feature1", "digitalAds.platforms.platform6.feature2", "digitalAds.platforms.platform6.feature3", "digitalAds.platforms.platform6.feature4", "digitalAds.platforms.platform6.feature5", "digitalAds.platforms.platform6.feature6"]
                }
              ].map((platform, index) => (
                <motion.div
                  key={platform.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="mr-4 flex-shrink-0">
                      <CustomIcon name={platform.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold gradient-text-primary">{t(platform.titleKey)}</h3>
                      <p className="text-white/70">{t(platform.descKey)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {platform.features.map((featureKey) => (
                      <div key={featureKey} className="text-white/60 flex items-center text-sm">
                        <CustomIcon name="005-correct" className="w-3 h-3 mr-2 brightness-0 invert" />
                        {t(featureKey)}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Campaign Types Section */}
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
                <span className="gradient-text-primary">{t('digitalAds.campaigns.titleHighlight')}</span> {t('digitalAds.campaigns.title')}
              </h2>
              <p className="text-xl text-white/70">
                {t('digitalAds.campaigns.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  titleKey: "digitalAds.campaigns.campaign1.title",
                  descKey: "digitalAds.campaigns.campaign1.description",
                  iconName: "016-eye"
                },
                {
                  titleKey: "digitalAds.campaigns.campaign2.title",
                  descKey: "digitalAds.campaigns.campaign2.description",
                  iconName: "005-briefcase"
                },
                {
                  titleKey: "digitalAds.campaigns.campaign3.title",
                  descKey: "digitalAds.campaigns.campaign3.description",
                  iconName: "017-online shopping"
                },
                {
                  titleKey: "digitalAds.campaigns.campaign4.title",
                  descKey: "digitalAds.campaigns.campaign4.description",
                  iconName: "041-app"
                },
                {
                  titleKey: "digitalAds.campaigns.campaign5.title",
                  descKey: "digitalAds.campaigns.campaign5.description",
                  iconName: "023-pin"
                },
                {
                  titleKey: "digitalAds.campaigns.campaign6.title",
                  descKey: "digitalAds.campaigns.campaign6.description",
                  iconName: "021-targeted marketing"
                }
              ].map((campaignType, index) => (
                <motion.div
                  key={campaignType.titleKey}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-6 glass rounded-2xl p-6"
                >
                  <div className="flex-shrink-0">
                    <CustomIcon name={campaignType.iconName} className="w-12 h-12 brightness-0 invert" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{t(campaignType.titleKey)}</h3>
                    <p className="text-white/70">{t(campaignType.descKey)}</p>
                  </div>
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
                {t('digitalAds.stats.title')} <span className="gradient-text-primary">{t('digitalAds.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { 
                    end: 432, 
                    suffix: "%", 
                    labelKey: "digitalAds.stats.roas", 
                    iconName: "024-Grow up" 
                  },
                  { 
                    end: 67, 
                    suffix: "%", 
                    labelKey: "digitalAds.stats.cpa", 
                    iconName: "030-cash flow" 
                  },
                  { 
                    end: 95, 
                    suffix: "%", 
                    labelKey: "digitalAds.stats.retention", 
                    iconName: "022-like" 
                  }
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
                {t('digitalAds.cta.title')} <span className="gradient-text-primary">{t('digitalAds.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('digitalAds.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('digitalAds.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}