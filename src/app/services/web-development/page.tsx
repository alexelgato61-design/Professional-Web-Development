'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Globe, Code, Zap, Shield, Search, Rocket } from 'lucide-react';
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

export default function WebDevelopment() {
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
                <CustomIcon name="031-website" className="w-20 h-20 brightness-0 invert" />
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
              {t('webDev.hero.title')} <span className="gradient-text-primary">{t('webDev.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('webDev.hero.subtitle')}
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
                <Globe className="w-5 h-5 mr-2" />
                {t('webDev.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Zap className="w-5 h-5 mr-2" />
                {t('webDev.hero.ctaSecondary')}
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
                {t('webDev.features.title')} <span className="gradient-text-primary">{t('webDev.features.titleHighlight')}</span> {t('webDev.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('webDev.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "020-performance",
                  titleKey: "webDev.feature.performance.title",
                  descriptionKey: "webDev.feature.performance.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "015-smartphone",
                  titleKey: "webDev.feature.mobile.title",
                  descriptionKey: "webDev.feature.mobile.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "013-search",
                  titleKey: "webDev.feature.seo.title",
                  descriptionKey: "webDev.feature.seo.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "034-shield",
                  titleKey: "webDev.feature.security.title",
                  descriptionKey: "webDev.feature.security.description",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "007-data analytics",
                  titleKey: "webDev.feature.analytics.title",
                  descriptionKey: "webDev.feature.analytics.description",
                  color: "from-purple-400 to-indigo-500"
                },
                {
                  iconName: "033-setting",
                  titleKey: "webDev.feature.cms.title",
                  descriptionKey: "webDev.feature.cms.description",
                  color: "from-pink-400 to-red-500"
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
                  <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    <CustomIcon name={feature.iconName} className="w-16 h-16 brightness-0 invert" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{t(feature.titleKey)}</h3>
                  <p className="text-white/70 leading-relaxed">{t(feature.descriptionKey)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Website Types Section */}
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
                {t('webDev.websiteTypes.title')} <span className="gradient-text-primary">{t('webDev.websiteTypes.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('webDev.websiteTypes.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  titleKey: "webDev.websiteType.business.title",
                  descriptionKey: "webDev.websiteType.business.description",
                  iconName: "005-company",
                  features: ["Company Portfolios", "Service Showcases", "Contact Forms", "Team Profiles"]
                },
                {
                  titleKey: "webDev.websiteType.ecommerce.title",
                  descriptionKey: "webDev.websiteType.ecommerce.description",
                  iconName: "017-online shopping",
                  features: ["Product Catalogs", "Shopping Carts", "Payment Integration", "Order Management"]
                },
                {
                  titleKey: "webDev.websiteType.landing.title",
                  descriptionKey: "webDev.websiteType.landing.description",
                  iconName: "021-targeted marketing",
                  features: ["Lead Generation", "A/B Testing", "Conversion Tracking", "Campaign Integration"]
                },
                {
                  titleKey: "webDev.websiteType.corporate.title",
                  descriptionKey: "webDev.websiteType.corporate.description",
                  iconName: "005-dashboard",
                  features: ["User Dashboards", "Admin Panels", "Multi-user Access", "Advanced Analytics"]
                },
                {
                  titleKey: "webDev.websiteType.cms.title",
                  descriptionKey: "webDev.websiteType.cms.description",
                  iconName: "033-setting",
                  features: ["Content Editing", "Media Management", "SEO Tools", "User Permissions"]
                },
                {
                  titleKey: "webDev.websiteType.webapp.title",
                  descriptionKey: "webDev.websiteType.webapp.description",
                  iconName: "041-app",
                  features: ["Custom Functionality", "Real-time Features", "API Integration", "Database Management"]
                }
              ].map((websiteType, index) => (
                <motion.div
                  key={websiteType.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="mr-4 flex-shrink-0">
                      <CustomIcon name={websiteType.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold gradient-text-primary">{t(websiteType.titleKey)}</h3>
                      <p className="text-white/70">{t(websiteType.descriptionKey)}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {websiteType.features.map((feature) => (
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

        {/* Tech Stack Section */}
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
                {t('webDev.techStack.title')} <span className="gradient-text-primary">{t('webDev.techStack.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('webDev.techStack.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6 gradient-text-primary">{t('webDev.techStack.frontend')}</h3>
                <ul className="space-y-4">
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="030-programming" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">React & Next.js</span>
                      <p className="text-sm text-white/50">For lightning-fast, SEO-friendly websites</p>
                    </div>
                  </li>
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="002-code" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">TypeScript</span>
                      <p className="text-sm text-white/50">For reliable, bug-free code</p>
                    </div>
                  </li>
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="060-code" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">Tailwind CSS</span>
                      <p className="text-sm text-white/50">For beautiful, responsive designs</p>
                    </div>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6 gradient-text-primary">{t('webDev.techStack.backend')}</h3>
                <ul className="space-y-4">
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="032-server" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">Node.js & Express</span>
                      <p className="text-sm text-white/50">For powerful server-side functionality</p>
                    </div>
                  </li>
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="007-cloud" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">Cloud Hosting</span>
                      <p className="text-sm text-white/50">Scalable, reliable hosting solutions</p>
                    </div>
                  </li>
                  <li className="flex items-center text-white/70">
                    <CustomIcon name="003-big data" className="w-6 h-6 mr-4 brightness-0 invert" />
                    <div>
                      <span className="font-semibold">Database Management</span>
                      <p className="text-sm text-white/50">Secure, optimized data storage</p>
                    </div>
                  </li>
                </ul>
              </motion.div>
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
                {t('webDev.stats.title')} <span className="gradient-text-primary">{t('webDev.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { number: 95, suffix: "+", labelKey: "webDev.stats.pagespeed", iconName: "020-performance" },
                  { number: 400, suffix: "%", labelKey: "webDev.stats.traffic", iconName: "024-Grow up" },
                  { number: 99.9, suffix: "%", labelKey: "webDev.stats.uptime", iconName: "043-success" }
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
                {t('webDev.cta.title')} <span className="gradient-text-primary">{t('webDev.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('webDev.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('webDev.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}