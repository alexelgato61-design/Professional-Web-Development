'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import CustomIcon from './CustomIcon';

export default function Hero() {
  const { t } = useLanguage();
  
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="font-black mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="gradient-text-primary block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">{t('hero.title')}</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ marginTop: '2rem' }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.a
              href="/contact"
              className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-10 py-3 rounded-full text-lg font-semibold text-white hover:shadow-2xl hover:shadow-cosmic-pink-500/30 transition-all duration-300 inline-block"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('hero.ctaPrimary')}
            </motion.a>
            
            <motion.a
              href="/portfolio"
              className="border-2 border-white/20 px-10 py-3 rounded-full text-lg font-semibold text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 inline-block"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('hero.ctaSecondary')}
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero Visual Elements */}
        <motion.div 
          className="mt-20 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { 
                titleKey: "hero.mobileApps", 
                descriptionKey: "hero.mobileAppsDesc",
                color: "from-blue-500 to-cyan-400", 
                iconName: "015-smartphone"
              },
              { 
                titleKey: "hero.webDevelopment", 
                descriptionKey: "hero.webDevelopmentDesc",
                color: "from-purple-500 to-pink-500", 
                iconName: "050-website"
              },
              { 
                titleKey: "hero.aiChatbots", 
                descriptionKey: "hero.aiChatbotsDesc",
                color: "from-orange-500 to-red-500", 
                iconName: "040-chat"
              },
              { 
                titleKey: "hero.hostingServices", 
                descriptionKey: "hero.hostingServicesDesc",
                color: "from-green-500 to-teal-400", 
                iconName: "084-hosting"
              }
            ].map((item, index) => (
              <motion.div
                key={item.titleKey}
                className="glass rounded-3xl p-8 text-center hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="mb-4">
                  <CustomIcon 
                    name={item.iconName} 
                    className="w-16 h-16 mx-auto brightness-0 invert" 
                  />
                </div>
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}>
                  {t(item.titleKey)}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{t(item.descriptionKey)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}