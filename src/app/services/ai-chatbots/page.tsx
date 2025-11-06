'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Bot, MessageCircle, Zap, Brain, Shield, Rocket } from 'lucide-react';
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

export default function AIChatbots() {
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
                <CustomIcon name="ai-integration" className="w-20 h-20 brightness-0 invert" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cosmic-pink-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('aiChatbots.hero.title')} <span className="gradient-text-primary">{t('aiChatbots.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('aiChatbots.hero.subtitle')}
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
                <Bot className="w-5 h-5 mr-2" />
                {t('aiChatbots.hero.ctaPrimary')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Brain className="w-5 h-5 mr-2" />
                {t('aiChatbots.hero.ctaSecondary')}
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
                {t('aiChatbots.features.title')} <span className="gradient-text-primary">{t('aiChatbots.features.titleHighlight')}</span> {t('aiChatbots.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('aiChatbots.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "023-natural language processing",
                  titleKey: "aiChatbots.feature.nlp.title",
                  descriptionKey: "aiChatbots.feature.nlp.description",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "017-call center",
                  titleKey: "aiChatbots.feature.support247.title",
                  descriptionKey: "aiChatbots.feature.support247.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "005-neural network",
                  titleKey: "aiChatbots.feature.learning.title",
                  descriptionKey: "aiChatbots.feature.learning.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "013-data link",
                  titleKey: "aiChatbots.feature.integration.title",
                  descriptionKey: "aiChatbots.feature.integration.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "026-communication",
                  titleKey: "aiChatbots.feature.multichannel.title",
                  descriptionKey: "aiChatbots.feature.multichannel.description",
                  color: "from-red-400 to-pink-500"
                },
                {
                  iconName: "007-data analytics",
                  titleKey: "aiChatbots.feature.analytics.title",
                  descriptionKey: "aiChatbots.feature.analytics.description",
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

        {/* Chatbot Types Section */}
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
                {t('aiChatbots.solutions.title')} <span className="gradient-text-primary">{t('aiChatbots.solutions.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('aiChatbots.solutions.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Customer Support Bots",
                  description: "Handle common inquiries, troubleshooting, and support tickets automatically",
                  iconName: "025-headphone",
                  features: ["FAQ Automation", "Ticket Creation", "Issue Resolution", "Escalation Management"]
                },
                {
                  title: "Sales Assistant Bots",
                  description: "Qualify leads, showcase products, and guide customers through the sales process",
                  iconName: "005-briefcase",
                  features: ["Lead Qualification", "Product Recommendations", "Quote Generation", "Appointment Booking"]
                },
                {
                  title: "E-commerce Bots",
                  description: "Personal shopping assistants that help customers find and purchase products",
                  iconName: "017-online shopping",
                  features: ["Product Search", "Order Tracking", "Return Processing", "Inventory Inquiries"]
                },
                {
                  title: "Booking & Scheduling Bots",
                  description: "Automate appointments, reservations, and scheduling processes",
                  iconName: "003-calendar",
                  features: ["Appointment Booking", "Calendar Integration", "Reminder Notifications", "Rescheduling"]
                },
                {
                  title: "Internal Business Bots",
                  description: "Help employees with HR, IT support, and internal processes",
                  iconName: "012-employees",
                  features: ["HR Inquiries", "IT Support", "Policy Information", "Internal Tools Access"]
                },
                {
                  title: "Educational Bots",
                  description: "Interactive learning experiences and educational support",
                  iconName: "011-education",
                  features: ["Course Guidance", "Quiz Creation", "Progress Tracking", "Learning Resources"]
                }
              ].map((botType, index) => (
                <motion.div
                  key={botType.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="mr-4 flex-shrink-0">
                      <CustomIcon name={botType.iconName} className="w-12 h-12 brightness-0 invert" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold gradient-text-primary">{botType.title}</h3>
                      <p className="text-white/70">{botType.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {botType.features.map((feature) => (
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

        {/* AI Capabilities Section */}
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
                {t('aiChatbots.capabilities.title')} <span className="gradient-text-primary">{t('aiChatbots.capabilities.titleHighlight')}</span>
              </h2>
              <p className="text-xl text-white/70">
                {t('aiChatbots.capabilities.subtitle')}
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  titleKey: "aiChatbots.capability.intent.title",
                  descriptionKey: "aiChatbots.capability.intent.description",
                  iconName: "016-eye"
                },
                {
                  titleKey: "aiChatbots.capability.sentiment.title",
                  descriptionKey: "aiChatbots.capability.sentiment.description",
                  iconName: "022-like"
                },
                {
                  titleKey: "aiChatbots.capability.multilang.title",
                  descriptionKey: "aiChatbots.capability.multilang.description",
                  iconName: "023-global connection"
                },
                {
                  titleKey: "aiChatbots.capability.context.title",
                  descriptionKey: "aiChatbots.capability.context.description",
                  iconName: "010-knowledge"
                },
                {
                  titleKey: "aiChatbots.capability.learning.title",
                  descriptionKey: "aiChatbots.capability.learning.description",
                  iconName: "042-ai setting"
                },
                {
                  titleKey: "aiChatbots.capability.handoff.title",
                  descriptionKey: "aiChatbots.capability.handoff.description",
                  iconName: "046-teamwork"
                }
              ].map((capability, index) => (
                <motion.div
                  key={capability.titleKey}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-6 glass rounded-2xl p-6"
                >
                  <div className="flex-shrink-0">
                    <CustomIcon name={capability.iconName} className="w-12 h-12 brightness-0 invert" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{t(capability.titleKey)}</h3>
                    <p className="text-white/70">{t(capability.descriptionKey)}</p>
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
                {t('aiChatbots.stats.title')} <span className="gradient-text-primary">{t('aiChatbots.stats.titleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { number: 87, suffix: "%", labelKey: "aiChatbots.stats.resolution", iconName: "043-success" },
                  { number: 60, suffix: "%", labelKey: "aiChatbots.stats.cost", iconName: "030-cash flow" },
                  { number: 24, suffix: "/7", labelKey: "aiChatbots.stats.availability", iconName: "015-time management" }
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
                {t('aiChatbots.cta.title')} <span className="gradient-text-primary">{t('aiChatbots.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('aiChatbots.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                {t('aiChatbots.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}