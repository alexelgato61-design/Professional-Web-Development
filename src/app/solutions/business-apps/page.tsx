'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Smartphone, Users, BarChart3, Zap, Shield, Cloud } from 'lucide-react';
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

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 2000, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * end);
      
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [shouldStart, end]);

  return (
    <span className="font-bold text-white">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function BusinessApps() {
  const { t } = useLanguage();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsStatsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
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
                <Smartphone className="w-20 h-20 text-cosmic-blue-500" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('businessApps.hero.title')} <span className="gradient-text-primary">{t('businessApps.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('businessApps.hero.subtitle')}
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
                {t('businessApps.hero.cta')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                {t('businessApps.hero.portfolio')}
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
                {t('businessApps.features.title')} <span className="gradient-text-primary">{t('businessApps.features.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('businessApps.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "046-teamwork",
                  title: "Team Collaboration",
                  description: "Get your team working together like they're in a buddy movie - smooth, efficient, and occasionally hilarious!",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "007-data analytics",
                  title: "Smart Analytics",
                  description: "Turn your data into insights so clear, even your intern will sound like a business genius in meetings!",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "007-cloud",
                  title: "Cloud Powered",
                  description: "Access your business from anywhere - your office, the beach, or hiding in the bathroom during family dinner!",
                  color: "from-purple-400 to-blue-500"
                },
                {
                  iconName: "001-agile",
                  title: "Automation Magic",
                  description: "Let robots handle the boring stuff while you focus on world domination (or at least lunch planning)!",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "014-data security",
                  title: "Enterprise Security",
                  description: "Your business data is protected better than a royal family secret. Fort Knox has nothing on us!",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "015-smartphone",
                  title: "Mobile First",
                  description: "Works perfectly on phones, tablets, and that weird smartwatch your CEO insists on using!",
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
                {t('businessApps.appTypes.title')} <span className="gradient-text-primary">{t('businessApps.appTypes.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('businessApps.appTypes.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Project Management Apps",
                  iconName: "037-project management",
                  description: "Keep projects on track without the chaos",
                  features: ["Task tracking", "Team collaboration", "Timeline management", "Resource allocation"]
                },
                {
                  title: "CRM & Sales Apps",
                  iconName: "005-briefcase",
                  description: "Turn leads into loyal customers",
                  features: ["Contact management", "Sales pipeline", "Follow-up automation", "Performance tracking"]
                },
                {
                  title: "Inventory Management",
                  iconName: "008-box",
                  description: "Know what you have, where it is, always",
                  features: ["Stock tracking", "Low stock alerts", "Supplier management", "Order automation"]
                },
                {
                  title: "Employee Management",
                  iconName: "012-employees",
                  description: "Make HR tasks actually manageable",
                  features: ["Time tracking", "Performance reviews", "Scheduling", "Benefits management"]
                },
                {
                  title: "Financial Dashboards",
                  iconName: "022-financial",
                  description: "See your money flow in real-time",
                  features: ["Revenue tracking", "Expense management", "Profit analysis", "Financial reporting"]
                },
                {
                  title: "Custom Workflows",
                  iconName: "033-setting",
                  description: "Whatever your business does, we'll app-ify it",
                  features: ["Process automation", "Custom forms", "Approval workflows", "Integration ready"]
                }
              ].map((appType, index) => (
                <motion.div
                  key={appType.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="mr-4 flex-shrink-0">
                      <CustomIcon name={appType.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold gradient-text-primary">{appType.title}</h3>
                      <p className="text-white/70">{appType.description}</p>
                    </div>
                  </div>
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

        {/* Success Stories */}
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
                {t('businessApps.stats.title')} <span className="gradient-text-primary">{t('businessApps.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { end: 73, suffix: "%", labelKey: "businessApps.stats.timeSaved", iconName: "015-time management" },
                  { end: 156, suffix: "%", labelKey: "businessApps.stats.productivity", iconName: "024-Grow up" },
                  { end: 91, suffix: "%", labelKey: "businessApps.stats.satisfaction", iconName: "022-like" }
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
                {t('businessApps.process.title')} <span className="gradient-text-primary">{t('businessApps.process.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('businessApps.process.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "Discovery Call",
                  description: "We learn about your business, your pain points, and your dreams (business dreams, mostly)."
                },
                {
                  step: "2",
                  title: "Design & Planning",
                  description: "We create wireframes and plan the user experience that'll make your team happy."
                },
                {
                  step: "3",
                  title: "Development Magic",
                  description: "Our developers work their coding wizardry to bring your app to life."
                },
                {
                  step: "4",
                  title: "Testing & Refinement",
                  description: "We test everything until it's bulletproof (and user-proof too)."
                },
                {
                  step: "5",
                  title: "Launch & Training",
                  description: "We launch your app and train your team so they can use it like pros."
                },
                {
                  step: "6",
                  title: "Ongoing Support",
                  description: "We stick around to help, update, and make improvements as your business grows."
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
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{process.title}</h3>
                    <p className="text-white/70">{process.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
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
                {t('businessApps.cta.title')} <span className="gradient-text-primary">{t('businessApps.cta.titleHighlight')}</span> {t('businessApps.cta.titleEnd')}
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('businessApps.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Smartphone className="w-6 h-6 mr-3" />
                {t('businessApps.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}