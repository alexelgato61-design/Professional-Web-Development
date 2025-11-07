'use client';

import { motion } from 'framer-motion';
import { 
  MessageCircle,
  Lightbulb
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import CustomIcon from './CustomIcon';

export default function Services() {
  const { t } = useLanguage();
  
  const services = [
    {
      svgIcon: "031-website",
      title: t('servicesPage.webDev.title'),
      description: t('servicesPage.webDev.description'),
      features: [
        t('servicesPage.webDev.feature1'),
        t('servicesPage.webDev.feature2'),
        t('servicesPage.webDev.feature3'),
        t('servicesPage.webDev.feature4')
      ],
      gradient: "from-cosmic-blue-500 to-cosmic-cyan-400",
      iconBg: "from-cosmic-blue-500 to-cosmic-cyan-400"
    },
    {
      svgIcon: "012-computer",
      title: t('servicesPage.wordpress.title'),
      description: t('servicesPage.wordpress.description'),
      features: [
        t('servicesPage.wordpress.feature1'),
        t('servicesPage.wordpress.feature2'),
        t('servicesPage.wordpress.feature3'),
        t('servicesPage.wordpress.feature4')
      ],
      gradient: "from-cosmic-purple-500 to-cosmic-pink-500",
      iconBg: "from-cosmic-purple-500 to-cosmic-pink-500"
    },
    {
      svgIcon: "015-smartphone",
      title: t('servicesPage.mobileApp.title'),
      description: t('servicesPage.mobileApp.description'),
      features: [
        t('servicesPage.mobileApp.feature1'),
        t('servicesPage.mobileApp.feature2'),
        t('servicesPage.mobileApp.feature3'),
        t('servicesPage.mobileApp.feature4')
      ],
      gradient: "from-cosmic-pink-500 to-cosmic-orange-500",
      iconBg: "from-cosmic-pink-500 to-cosmic-orange-500"
    },
    {
      svgIcon: "ai-integration",
      title: t('servicesPage.aiIntegration.title'),
      description: t('servicesPage.aiIntegration.description'),
      features: [
        t('servicesPage.aiIntegration.feature1'),
        t('servicesPage.aiIntegration.feature2'),
        t('servicesPage.aiIntegration.feature3'),
        t('servicesPage.aiIntegration.feature4')
      ],
      gradient: "from-cosmic-cyan-400 to-cosmic-blue-500",
      iconBg: "from-cosmic-cyan-400 to-cosmic-blue-500"
    },
    {
      svgIcon: "007-cloud",
      title: t('servicesPage.hosting.title'),
      description: t('servicesPage.hosting.description'),
      features: [
        t('servicesPage.hosting.feature1'),
        t('servicesPage.hosting.feature2'),
        t('servicesPage.hosting.feature3'),
        t('servicesPage.hosting.feature4')
      ],
      gradient: "from-cosmic-green-500 to-cosmic-cyan-400",
      iconBg: "from-cosmic-green-500 to-cosmic-cyan-400"
    },
    {
      svgIcon: "008-ideas",
      title: t('servicesPage.consulting.title'),
      description: t('servicesPage.consulting.description'),
      features: [
        t('servicesPage.consulting.feature1'),
        t('servicesPage.consulting.feature2'),
        t('servicesPage.consulting.feature3'),
        t('servicesPage.consulting.feature4')
      ],
      gradient: "from-cosmic-orange-500 to-cosmic-pink-500",
      iconBg: "from-cosmic-orange-500 to-cosmic-pink-500"
    },
    {
      svgIcon: "030-testing",
      title: t('servicesPage.troubleshooting.title'),
      description: t('servicesPage.troubleshooting.description'),
      features: [
        t('servicesPage.troubleshooting.feature1'),
        t('servicesPage.troubleshooting.feature2'),
        t('servicesPage.troubleshooting.feature3'),
        t('servicesPage.troubleshooting.feature4')
      ],
      gradient: "from-cosmic-red-500 to-cosmic-orange-500",
      iconBg: "from-cosmic-red-500 to-cosmic-orange-500"
    },
    {
      svgIcon: "api-integration",
      title: t('servicesPage.integrations.title'),
      description: t('servicesPage.integrations.description'),
      features: [
        t('servicesPage.integrations.feature1'),
        t('servicesPage.integrations.feature2'),
        t('servicesPage.integrations.feature3'),
        t('servicesPage.integrations.feature4')
      ],
      gradient: "from-cosmic-purple-500 to-cosmic-blue-500",
      iconBg: "from-cosmic-purple-500 to-cosmic-blue-500"
    }
  ];

  return (
    <section className="py-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="gradient-text-primary">{t('servicesPage.title')}</span>
          </h1>
          <p className="text-xl text-white/70 max-w-4xl mx-auto mb-12">
            {t('servicesPage.subtitle')}
          </p>
          
          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-16"
          >
            <a
              href="/contact"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-8 py-4 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-cosmic-pink-500/30 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t('servicesPage.cta.consultation')}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-3xl p-8 hover:shadow-xl hover:shadow-white/10 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start space-x-6 mb-6">
                <div className={`bg-gradient-to-r ${service.iconBg} p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <CustomIcon 
                    name={service.svgIcon} 
                    className="w-16 h-16 brightness-0 invert" 
                  />
                </div>
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent mb-3`}>
                    {service.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <div className="w-2 h-2 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full mr-3"></div>
                  {t('servicesPage.includes')}
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.1) + (featureIndex * 0.05), duration: 0.4 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3 text-white/70 hover:text-white/90 transition-colors duration-200"
                    >
                      <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.gradient} rounded-full mt-2 flex-shrink-0`}></div>
                      <span className="leading-relaxed">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>


            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center glass rounded-3xl p-12"
        >
          <h2 className="text-4xl font-bold mb-6">
            {t('servicesPage.bottomCta.title')} <span className="gradient-text-primary">{t('servicesPage.bottomCta.titleHighlight')}</span>?
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto">
            {t('servicesPage.bottomCta.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-8 py-4 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-cosmic-pink-500/30 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t('servicesPage.bottomCta.button1')}</span>
            </a>
            <a
              href="/about"
              className="inline-flex items-center space-x-3 glass px-8 py-4 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-white/10 transition-all duration-300 hover:scale-105"
            >
              <Lightbulb className="w-5 h-5" />
              <span>{t('servicesPage.bottomCta.button2')}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}