'use client';

import { motion } from 'framer-motion';
import { Palette, Brush, Wand2, Sparkles, Eye } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomIcon from '@/components/CustomIcon';
import { useLanguage } from '@/contexts/LanguageContext';

export default function WebsiteCustomization() {
  const { t } = useLanguage();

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
                <Palette className="w-20 h-20 text-cosmic-pink-500" />
                <Sparkles className="w-8 h-8 text-cosmic-cyan-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('websiteCustom.hero.title')} <span className="gradient-text-primary">{t('websiteCustom.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('websiteCustom.hero.subtitle')}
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
                <Brush className="w-5 h-5 mr-2" />
                {t('websiteCustom.hero.cta')}
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Eye className="w-5 h-5 mr-2" />
                {t('websiteCustom.hero.portfolio')}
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
                {t('websiteCustom.features.title')} <span className="gradient-text-primary">{t('websiteCustom.features.titleHighlight')}</span> {t('websiteCustom.features.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('websiteCustom.features.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "website-customization",
                  titleKey: "websiteCustom.features.colorMagic.title",
                  descriptionKey: "websiteCustom.features.colorMagic.description",
                  color: "from-pink-400 to-purple-500"
                },
                {
                  iconName: "009-design thinking",
                  titleKey: "websiteCustom.features.designMakeover.title",
                  descriptionKey: "websiteCustom.features.designMakeover.description",
                  color: "from-cyan-400 to-blue-500"
                },
                {
                  iconName: "019-interaction",
                  titleKey: "websiteCustom.features.uxWizard.title",
                  descriptionKey: "websiteCustom.features.uxWizard.description",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "015-smartphone",
                  titleKey: "websiteCustom.features.mobileFriendly.title",
                  descriptionKey: "websiteCustom.features.mobileFriendly.description",
                  color: "from-green-400 to-teal-500"
                },
                {
                  iconName: "048-movie",
                  titleKey: "websiteCustom.features.animations.title",
                  descriptionKey: "websiteCustom.features.animations.description",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "016-eye",
                  titleKey: "websiteCustom.features.seoGorgeous.title",
                  descriptionKey: "websiteCustom.features.seoGorgeous.description",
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

        {/* Before/After Style Section */}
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
                {t('websiteCustom.transformation.title')} <span className="gradient-text-primary">{t('websiteCustom.transformation.titleHighlight')}</span> {t('websiteCustom.transformation.titleEnd')}
              </h2>
              <p className="text-xl text-white/70">
                {t('websiteCustom.transformation.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6 text-red-400">{t('websiteCustom.transformation.before.title')}</h3>
                <ul className="space-y-4 text-white/70">
                  <li>• {t('websiteCustom.transformation.before.item1')}</li>
                  <li>• {t('websiteCustom.transformation.before.item2')}</li>
                  <li>• {t('websiteCustom.transformation.before.item3')}</li>
                  <li>• {t('websiteCustom.transformation.before.item4')}</li>
                  <li>• {t('websiteCustom.transformation.before.item5')}</li>
                  <li>• {t('websiteCustom.transformation.before.item6')}</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 border-2 border-cosmic-pink-500/30"
              >
                <h3 className="text-2xl font-bold mb-6 gradient-text-primary">{t('websiteCustom.transformation.after.title')}</h3>
                <ul className="space-y-4 text-white/70">
                  <li>• {t('websiteCustom.transformation.after.item1')}</li>
                  <li>• {t('websiteCustom.transformation.after.item2')}</li>
                  <li>• {t('websiteCustom.transformation.after.item3')}</li>
                  <li>• {t('websiteCustom.transformation.after.item4')}</li>
                  <li>• {t('websiteCustom.transformation.after.item5')}</li>
                  <li>• {t('websiteCustom.transformation.after.item6')}</li>
                </ul>
              </motion.div>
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
                {t('websiteCustom.cta.title')} <span className="gradient-text-primary">{t('websiteCustom.cta.titleHighlight')}</span>{t('websiteCustom.cta.titleEnd')}
              </h2>
              <p className="text-xl text-white/70 mb-8">
                {t('websiteCustom.cta.subtitle')}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Wand2 className="w-6 h-6 mr-3" />
                {t('websiteCustom.cta.button')}
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}