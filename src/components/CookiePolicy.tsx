'use client';

import { motion } from 'framer-motion';
import { Cookie, Settings, BarChart3, Target, Shield, Clock, Globe, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function CookiePolicy() {
  const { t } = useLanguage();
  
  const cookieTypes = [
    {
      icon: Cookie,
      title: t('cookies.essentialTitle'),
      description: t('cookies.essentialDescription'),
      required: true
    },
    {
      icon: BarChart3,
      title: t('cookies.analyticsTitle'),
      description: t('cookies.analyticsDescription'),
      required: false
    }
  ];

  return (
    <section className="py-32 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6">
            <span className="gradient-text-primary">{t('cookies.title')}</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            {t('cookies.subtitle')}
          </p>
          <div className="text-white/60">
            <p className="mb-2">{t('cookies.lastUpdated')} November 1, 2025</p>
            <p>{t('cookies.effectiveDate')} November 1, 2025</p>
          </div>
        </motion.div>

        {/* What are Cookies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 mb-12"
        >
          <div className="flex items-start space-x-4 mb-6">
            <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-3 rounded-xl">
              <Info className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">{t('cookies.whatAreTitle')}</h2>
              <div className="space-y-4">
                <p className="text-white/80 leading-relaxed">
                  {t('cookies.whatAre1')}
                </p>
                <p className="text-white/80 leading-relaxed">
                  {t('cookies.whatAre2')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Types of Cookies */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-6">
              {t('cookies.typesTitle')} <span className="gradient-text-primary">{t('cookies.typesHighlight')}</span> {t('cookies.typesEnd')}
            </h2>
            <p className="text-xl text-white/70">
              {t('cookies.typesSubtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cookieTypes.map((cookie, index) => (
              <motion.div
                key={cookie.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-3 rounded-xl">
                    <cookie.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{cookie.title}</h3>
                    <p className="text-white/80">{cookie.description}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium w-fit ${
                  cookie.required 
                    ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                    : 'bg-green-500/20 text-green-300 border border-green-500/30'
                }`}>
                  {cookie.required ? t('cookies.required') : t('cookies.optional')}
                </div>
              </motion.div>
            ))}
          </div>
        </div>



        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold mb-4 gradient-text-secondary">{t('cookies.managingTitle')}</h2>
          <p className="text-white/80 mb-4">
            {t('cookies.managingText')}{' '}
            <a href="/contact" className="gradient-text-primary hover:underline">
              {t('cookies.contactLink')}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}