'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PrivacyPolicy() {
  const { t } = useLanguage();
  
  const sections = [
    {
      icon: Shield,
      title: t('privacy.infoCollectTitle'),
      content: [
        t('privacy.infoCollect1'),
        t('privacy.infoCollect2')
      ]
    },
    {
      icon: Database,
      title: t('privacy.dataUseTitle'),
      content: [
        t('privacy.dataUse1'),
        t('privacy.dataUse2'),
        t('privacy.dataUse3')
      ]
    },
    {
      icon: Lock,
      title: t('privacy.dataProtectionTitle'),
      content: [
        t('privacy.dataProtection1'),
        t('privacy.dataProtection2'),
        t('privacy.dataProtection3')
      ]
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
            <span className="gradient-text-primary">{t('privacy.title')}</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            {t('privacy.subtitle')}
          </p>
          <div className="text-white/60">
            <p className="mb-2">{t('privacy.lastUpdated')} November 1, 2025</p>
            <p>{t('privacy.effectiveDate')} November 1, 2025</p>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-4 gradient-text-secondary">{t('privacy.introduction')}</h2>
          <p className="text-white/80 leading-relaxed">
            {t('privacy.introText')}
          </p>
        </motion.div>

        {/* Main Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-3 rounded-xl">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{section.title}</h3>
              </div>
              <div className="space-y-4">
                {section.content.map((item, itemIndex) => (
                  <p key={itemIndex} className="text-white/80 leading-relaxed">
                    {item}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>



        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold mb-4 gradient-text-secondary">{t('privacy.contactTitle')}</h2>
          <p className="text-white/80 mb-4">
            {t('privacy.contactText')}{' '}
            <a href="/contact" className="gradient-text-primary hover:underline">
              {t('privacy.contactLink')}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}