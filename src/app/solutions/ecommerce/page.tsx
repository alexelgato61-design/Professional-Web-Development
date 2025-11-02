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
              E-commerce <span className="gradient-text-primary">Solutions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              Turn your passion into profit! We build online stores that don't just sell products - 
              they create shopping experiences so delightful, customers can't help but come back for more!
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
                Launch My Store
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                See Success Stories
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
                Why Our <span className="gradient-text-primary">Stores</span> Are Irresistible
              </h2>
              <p className="text-xl text-white/70">
                We don't just build shops - we create digital shopping paradises!
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "012-payment",
                  title: "Payment Magic",
                  description: "Accept everything from credit cards to crypto! Making it easier to take their money (in the nicest way).",
                  color: "from-green-400 to-emerald-500"
                },
                {
                  iconName: "034-shield",
                  title: "Fort Knox Security",
                  description: "Your customers' data is safer than the Queen's crown jewels. SSL, encryption, the works!",
                  color: "from-blue-400 to-cyan-500"
                },
                {
                  iconName: "020-store front",
                  title: "Shipping Simplified",
                  description: "From local delivery to worldwide shipping - we make logistics look like child's play.",
                  color: "from-orange-400 to-red-500"
                },
                {
                  iconName: "041-app",
                  title: "Lightning Fast",
                  description: "Faster loading than your customers can say 'Add to Cart!' Speed = More sales. Math!",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "024-data chart",
                  title: "Sales Analytics",
                  description: "Know exactly what's hot and what's not. Data so good, you'll feel like a retail psychic!",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "035-shopping bag",
                  title: "Cart Abandonment Rescue",
                  description: "We'll win back those customers who got cold feet. Like relationship counseling, but for shopping!",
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
                Every Type of <span className="gradient-text-primary">Store</span> Imaginable
              </h2>
              <p className="text-xl text-white/70">
                From selling handmade jewelry to rocket ships - we've got you covered!
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Fashion & Beauty",
                  description: "Trendy stores that make fashionistas swoon",
                  examples: ["Clothing", "Accessories", "Cosmetics", "Jewelry"]
                },
                {
                  title: "Tech & Gadgets",
                  description: "Sleek stores for all things digital",
                  examples: ["Electronics", "Software", "Gaming", "Apps"]
                },
                {
                  title: "Food & Beverage",
                  description: "Delicious online experiences",
                  examples: ["Restaurants", "Delivery", "Gourmet", "Catering"]
                },
                {
                  title: "Services & More",
                  description: "Whatever you're selling, we'll make it shine",
                  examples: ["Consulting", "Education", "Fitness", "Art"]
                }
              ].map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{type.title}</h3>
                  <p className="text-white/70 mb-4">{type.description}</p>
                  <ul className="space-y-2">
                    {type.examples.map((example) => (
                      <li key={example} className="text-sm text-white/60">• {example}</li>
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
                Ready to Turn Browsers into <span className="gradient-text-primary">Buyers</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                Stop dreaming about your online empire and start building it! 
                Your customers are out there, credit cards ready. Let's capture those sales!
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                Launch My E-commerce Store
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}