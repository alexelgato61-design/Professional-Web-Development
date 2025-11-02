'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Share2, TrendingUp, Users, Heart, MessageCircle, Rocket } from 'lucide-react';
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

export default function SocialMediaMarketing() {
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
                <CustomIcon name="social-media-marketing" className="w-20 h-20 brightness-0 invert" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <Heart className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('socialMedia.hero.title')} <span className="gradient-text-primary">{t('socialMedia.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('socialMedia.hero.subtitle')}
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
                <Share2 className="w-5 h-5 mr-2" />
                {t('socialMedia.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                {t('socialMedia.hero.ctaSecondary')}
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
                {t('socialMedia.features.title')} <span className="gradient-text-primary">{t('socialMedia.features.titleHighlight')}</span> {t('socialMedia.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('socialMedia.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "009-design thinking",
                  titleKey: "socialMedia.feature.strategy.title",
                  descriptionKey: "socialMedia.feature.strategy.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "046-social network",
                  titleKey: "socialMedia.feature.community.title",
                  descriptionKey: "socialMedia.feature.community.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "007-data analytics",
                  titleKey: "socialMedia.feature.analytics.title",
                  descriptionKey: "socialMedia.feature.analytics.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "001-megaphone",
                  titleKey: "socialMedia.feature.multiPlatform.title",
                  descriptionKey: "socialMedia.feature.multiPlatform.description",
                  color: "from-orange-400 to-red-500"
                },
                {
                  iconName: "021-targeted marketing",
                  titleKey: "socialMedia.feature.advertising.title",
                  descriptionKey: "socialMedia.feature.advertising.description",
                  color: "from-pink-400 to-red-500"
                },
                {
                  iconName: "019-interaction",
                  titleKey: "socialMedia.feature.engagement.title",
                  descriptionKey: "socialMedia.feature.engagement.description",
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

        {/* Social Platforms Section */}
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
                {t('socialMedia.platforms.title')} <span className="gradient-text-primary">{t('socialMedia.platforms.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('socialMedia.platforms.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  titleKey: "socialMedia.platform.facebook.title",
                  descriptionKey: "socialMedia.platform.facebook.description",
                  iconName: "046-social network",
                  features: ["Business Pages", "Facebook Groups", "Event Marketing", "Messenger Bots", "Video Content", "Live Streaming"]
                },
                {
                  titleKey: "socialMedia.platform.instagram.title",
                  descriptionKey: "socialMedia.platform.instagram.description",
                  iconName: "048-movie",
                  features: ["Feed Optimization", "Story Marketing", "Reels Creation", "IGTV Content", "Shopping Integration", "Influencer Partnerships"]
                },
                {
                  titleKey: "socialMedia.platform.linkedin.title",
                  descriptionKey: "socialMedia.platform.linkedin.description",
                  iconName: "005-briefcase",
                  features: ["Company Pages", "Thought Leadership", "Industry Insights", "Professional Networking", "B2B Lead Generation", "Content Marketing"]
                },
                {
                  titleKey: "socialMedia.platform.twitter.title",
                  descriptionKey: "socialMedia.platform.twitter.description",
                  iconName: "040-chat",
                  features: ["Tweet Strategies", "Hashtag Research", "Twitter Threads", "Community Management", "Crisis Management", "Trending Topics"]
                },
                {
                  titleKey: "socialMedia.platform.tiktok.title",
                  descriptionKey: "socialMedia.platform.tiktok.description",
                  iconName: "025-video advertising",
                  features: ["Viral Content", "Trend Analysis", "Creative Campaigns", "Music Integration", "Hashtag Challenges", "Influencer Collabs"]
                },
                {
                  titleKey: "socialMedia.platform.youtube.title",
                  descriptionKey: "socialMedia.platform.youtube.description",
                  iconName: "048-movie",
                  features: ["Channel Optimization", "Video SEO", "Thumbnail Design", "Content Planning", "Audience Retention", "Monetization"]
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
                  <div className="mb-6 text-center">
                    <CustomIcon name={platform.iconName} className="w-12 h-12 brightness-0 invert mx-auto" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary text-center">{t(platform.titleKey)}</h3>
                  <p className="text-white/70 mb-6 text-center">{t(platform.descriptionKey)}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {platform.features.map((feature) => (
                      <div key={feature} className="text-white/60 flex items-center text-sm">
                        <CustomIcon name="005-correct" className="w-3 h-3 mr-2 brightness-0 invert" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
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
                {t('socialMedia.services.title')} <span className="gradient-text-primary">{t('socialMedia.services.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('socialMedia.services.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  titleKey: "socialMedia.service.strategy.title",
                  descriptionKey: "socialMedia.service.strategy.description",
                  iconName: "013-strategic plan"
                },
                {
                  titleKey: "socialMedia.service.content.title",
                  descriptionKey: "socialMedia.service.content.description",
                  iconName: "009-design thinking"
                },
                {
                  titleKey: "socialMedia.service.management.title",
                  descriptionKey: "socialMedia.service.management.description",
                  iconName: "025-headphone"
                },
                {
                  titleKey: "socialMedia.service.advertising.title",
                  descriptionKey: "socialMedia.service.advertising.description",
                  iconName: "001-ads campaign"
                },
                {
                  titleKey: "socialMedia.service.influencer.title",
                  descriptionKey: "socialMedia.service.influencer.description",
                  iconName: "005-supporter"
                },
                {
                  titleKey: "socialMedia.service.reporting.title",
                  descriptionKey: "socialMedia.service.reporting.description",
                  iconName: "007-data analytics"
                }
              ].map((service, index) => (
                <motion.div
                  key={service.titleKey}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-6 glass rounded-2xl p-6"
                >
                  <div className="flex-shrink-0">
                    <CustomIcon name={service.iconName} className="w-12 h-12 brightness-0 invert" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{t(service.titleKey)}</h3>
                    <p className="text-white/70">{t(service.descriptionKey)}</p>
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
                {t('socialMedia.stats.title')} <span className="gradient-text-primary">{t('socialMedia.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { 
                    end: 500, 
                    suffix: "%", 
                    labelKey: "socialMedia.stats.engagement", 
                    iconName: "019-interaction" 
                  },
                  { 
                    end: 250, 
                    suffix: "%", 
                    labelKey: "socialMedia.stats.followers", 
                    iconName: "046-social network" 
                  },
                  { 
                    end: 180, 
                    suffix: "%", 
                    labelKey: "socialMedia.stats.traffic", 
                    iconName: "024-Grow up" 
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
                {t('socialMedia.cta.title')} <span className="gradient-text-primary">{t('socialMedia.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('socialMedia.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('socialMedia.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}