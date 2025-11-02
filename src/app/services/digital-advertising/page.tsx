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
                Why Our <span className="gradient-text-primary">Ad Campaigns</span> Dominate
              </h2>
              <p className="text-xl text-white/70">
                We don't just run ads - we create conversion machines that turn your budget into profit
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "021-targeted marketing",
                  title: "Precision Targeting",
                  description: "Laser-focused targeting that reaches your ideal customers at the perfect moment.",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "007-data analytics",
                  title: "Data-Driven Optimization",
                  description: "Continuous A/B testing and optimization based on real performance data.",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "044-target",
                  title: "Multi-Platform Campaigns",
                  description: "Coordinated campaigns across Google, Facebook, Instagram, LinkedIn, and more.",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "025-video advertising",
                  title: "Creative Excellence",
                  description: "Compelling ad creatives that stop the scroll and drive action.",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "024-data chart",
                  title: "ROI Maximization",
                  description: "Every dollar spent is tracked, measured, and optimized for maximum return.",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "098-promotion",
                  title: "Campaign Management",
                  description: "Full-service campaign management from strategy to execution to reporting.",
                  color: "from-indigo-400 to-purple-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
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
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.description}</p>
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
                Dominate <span className="gradient-text-primary">Every Platform</span>
              </h2>
              <p className="text-xl text-white/70">
                Strategic advertising across all major platforms for maximum reach and impact
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Google Ads",
                  description: "Capture high-intent customers with search, display, and shopping ads",
                  iconName: "013-search",
                  features: ["Search Campaigns", "Display Network", "Shopping Ads", "YouTube Ads", "Local Campaigns", "App Promotion"]
                },
                {
                  title: "Facebook & Instagram Ads",
                  description: "Visual storytelling that drives engagement and conversions",
                  iconName: "046-social network",
                  features: ["News Feed Ads", "Story Ads", "Video Campaigns", "Carousel Ads", "Lead Generation", "Retargeting"]
                },
                {
                  title: "LinkedIn Advertising",
                  description: "B2B advertising that reaches decision makers and professionals",
                  iconName: "005-briefcase",
                  features: ["Sponsored Content", "Message Ads", "Dynamic Ads", "Text Ads", "Lead Gen Forms", "Account Targeting"]
                },
                {
                  title: "TikTok Advertising",
                  description: "Creative campaigns that capture attention on the fastest-growing platform",
                  iconName: "025-video advertising",
                  features: ["In-Feed Ads", "Branded Effects", "TopView Ads", "Branded Hashtag", "Spark Ads", "Collection Ads"]
                },
                {
                  title: "Twitter Ads",
                  description: "Real-time engagement and brand awareness campaigns",
                  iconName: "040-chat",
                  features: ["Promoted Tweets", "Promoted Accounts", "Promoted Trends", "Video Ads", "Website Cards", "App Cards"]
                },
                {
                  title: "Amazon Advertising",
                  description: "Product advertising on the world's largest marketplace",
                  iconName: "017-online shopping",
                  features: ["Sponsored Products", "Sponsored Brands", "Display Ads", "Video Ads", "Stores", "DSP Campaigns"]
                }
              ].map((platform, index) => (
                <motion.div
                  key={platform.title}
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
                      <h3 className="text-xl font-bold gradient-text-primary">{platform.title}</h3>
                      <p className="text-white/70">{platform.description}</p>
                    </div>
                  </div>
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
                <span className="gradient-text-primary">Campaign Types</span> We Master
              </h2>
              <p className="text-xl text-white/70">
                From brand awareness to direct sales - we create campaigns that achieve your specific goals
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  title: "Brand Awareness Campaigns",
                  description: "Build recognition and establish your brand in the market with strategic reach campaigns.",
                  iconName: "016-eye"
                },
                {
                  title: "Lead Generation",
                  description: "Capture qualified leads with compelling offers and optimized landing pages.",
                  iconName: "005-briefcase"
                },
                {
                  title: "E-commerce Sales",
                  description: "Drive direct sales with product ads, shopping campaigns, and retargeting.",
                  iconName: "017-online shopping"
                },
                {
                  title: "App Downloads & Engagement",
                  description: "Promote your mobile app and increase downloads, installs, and user engagement.",
                  iconName: "041-app"
                },
                {
                  title: "Local Business Promotion",
                  description: "Drive foot traffic and local awareness with geo-targeted campaigns.",
                  iconName: "023-pin"
                },
                {
                  title: "Retargeting & Remarketing",
                  description: "Re-engage website visitors and previous customers with personalized ads.",
                  iconName: "021-targeted marketing"
                }
              ].map((campaignType, index) => (
                <motion.div
                  key={campaignType.title}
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
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{campaignType.title}</h3>
                    <p className="text-white/70">{campaignType.description}</p>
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