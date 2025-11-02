'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Link, Zap, Shield, Code, Globe, Rocket } from 'lucide-react';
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

export default function APIIntegration() {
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
                <CustomIcon name="api-integration" className="w-20 h-20 brightness-0 invert" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <Link className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('apiIntegration.hero.title')} <span className="gradient-text-primary">{t('apiIntegration.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('apiIntegration.hero.subtitle')}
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
                <Link className="w-5 h-5 mr-2" />
                {t('apiIntegration.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Zap className="w-5 h-5 mr-2" />
                {t('apiIntegration.hero.ctaSecondary')}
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
                {t('apiIntegration.features.title')} <span className="gradient-text-primary">{t('apiIntegration.features.titleHighlight')}</span> {t('apiIntegration.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('apiIntegration.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "013-data link",
                  titleKey: "apiIntegration.feature.dataFlow.title",
                  descriptionKey: "apiIntegration.feature.dataFlow.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "034-shield",
                  titleKey: "apiIntegration.feature.security.title",
                  descriptionKey: "apiIntegration.feature.security.description",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "001-agile",
                  titleKey: "apiIntegration.feature.automation.title",
                  descriptionKey: "apiIntegration.feature.automation.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "041-web development",
                  titleKey: "apiIntegration.feature.customApi.title",
                  descriptionKey: "apiIntegration.feature.customApi.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "007-data analytics",
                  titleKey: "apiIntegration.feature.monitoring.title",
                  descriptionKey: "apiIntegration.feature.monitoring.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "007-cloud",
                  titleKey: "apiIntegration.feature.scalable.title",
                  descriptionKey: "apiIntegration.feature.scalable.description",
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

        {/* Integration Types Section */}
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
                {t('apiIntegration.types.title')} <span className="gradient-text-primary">{t('apiIntegration.types.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('apiIntegration.types.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  titleKey: "apiIntegration.type.payment.title",
                  descriptionKey: "apiIntegration.type.payment.description",
                  iconName: "012-payment",
                  features: ["Stripe Integration", "PayPal Express", "Apple Pay", "Google Pay", "Recurring Billing", "Refund Processing"]
                },
                {
                  titleKey: "apiIntegration.type.crm.title",
                  descriptionKey: "apiIntegration.type.crm.description",
                  iconName: "005-briefcase",
                  features: ["Salesforce API", "HubSpot Integration", "Pipedrive Sync", "Lead Management", "Contact Sync", "Sales Analytics"]
                },
                {
                  titleKey: "apiIntegration.type.ecommerce.title",
                  descriptionKey: "apiIntegration.type.ecommerce.description",
                  iconName: "017-online shopping",
                  features: ["Shopify API", "WooCommerce", "Inventory Sync", "Order Management", "Product Updates", "Price Synchronization"]
                },
                {
                  titleKey: "apiIntegration.type.social.title",
                  descriptionKey: "apiIntegration.type.social.description",
                  iconName: "046-social network",
                  features: ["Facebook API", "Instagram Integration", "Twitter Automation", "LinkedIn Posts", "Social Analytics", "Content Scheduling"]
                },
                {
                  titleKey: "apiIntegration.type.email.title",
                  descriptionKey: "apiIntegration.type.email.description",
                  iconName: "013-email",
                  features: ["Mailchimp API", "Campaign Monitor", "Email Automation", "Subscriber Sync", "List Management", "Analytics Integration"]
                },
                {
                  titleKey: "apiIntegration.type.cloud.title",
                  descriptionKey: "apiIntegration.type.cloud.description",
                  iconName: "007-cloud",
                  features: ["Google Drive API", "Dropbox Integration", "AWS S3", "File Synchronization", "Backup Automation", "Access Control"]
                }
              ].map((integrationType, index) => (
                <motion.div
                  key={integrationType.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="mr-4 flex-shrink-0">
                      <CustomIcon name={integrationType.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold gradient-text-primary">{t(integrationType.titleKey)}</h3>
                      <p className="text-white/70">{t(integrationType.descriptionKey)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {integrationType.features.map((feature) => (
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

        {/* Integration Process Section */}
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
                {t('apiIntegration.process.title')} <span className="gradient-text-primary">{t('apiIntegration.process.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('apiIntegration.process.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  titleKey: "apiIntegration.process.analysis.title",
                  descriptionKey: "apiIntegration.process.analysis.description",
                  iconName: "003-analytic"
                },
                {
                  step: "2",
                  titleKey: "apiIntegration.process.strategy.title",
                  descriptionKey: "apiIntegration.process.strategy.description",
                  iconName: "013-strategic plan"
                },
                {
                  step: "3",
                  titleKey: "apiIntegration.process.development.title",
                  descriptionKey: "apiIntegration.process.development.description",
                  iconName: "030-programming"
                },
                {
                  step: "4",
                  titleKey: "apiIntegration.process.security.title",
                  descriptionKey: "apiIntegration.process.security.description",
                  iconName: "034-shield"
                },
                {
                  step: "5",
                  titleKey: "apiIntegration.process.testing.title",
                  descriptionKey: "apiIntegration.process.testing.description",
                  iconName: "030-testing"
                },
                {
                  step: "6",
                  titleKey: "apiIntegration.process.deployment.title",
                  descriptionKey: "apiIntegration.process.deployment.description",
                  iconName: "007-presentation"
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
                  <div className="flex-shrink-0">
                    <CustomIcon name={process.iconName} className="w-10 h-10 brightness-0 invert" />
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
                {t('apiIntegration.stats.title')} <span className="gradient-text-primary">{t('apiIntegration.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { 
                    end: 99.9, 
                    suffix: "%", 
                    labelKey: "apiIntegration.stats.uptime", 
                    iconName: "043-success" 
                  },
                  { 
                    end: 75, 
                    suffix: "%", 
                    labelKey: "apiIntegration.stats.timeSavings", 
                    iconName: "015-time management" 
                  },
                  { 
                    end: 90, 
                    suffix: "%", 
                    labelKey: "apiIntegration.stats.errorReduction", 
                    iconName: "005-correct" 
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
                {t('apiIntegration.cta.title')} <span className="gradient-text-primary">{t('apiIntegration.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('apiIntegration.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('apiIntegration.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}