'use client';

import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="relative pt-8 pb-12 px-6">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            className="fill-cosmic-pink-500"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            className="fill-cosmic-purple-500"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="fill-cosmic-cyan-400"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-3xl font-bold gradient-text-primary mb-6">{t('footer.company')}</div>
            <p className="text-white/70 leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, label: "Facebook", color: "hover:text-blue-400" },
                { icon: Twitter, label: "Twitter", color: "hover:text-blue-300" },
                { icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-500" },
                { icon: Youtube, label: "YouTube", color: "hover:text-red-500" }
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className={`text-white/60 ${social.color} transition-colors duration-300`}
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {[
                { nameKey: 'footer.service.mobileApp', href: '/services/mobile-app-development' },
                { nameKey: 'footer.service.webDev', href: '/services/web-development' },
                { nameKey: 'footer.service.aiChatbots', href: '/services/ai-chatbots' },
                { nameKey: 'footer.service.apiIntegration', href: '/services/api-integration' },
                { nameKey: 'footer.service.socialMedia', href: '/services/social-media-marketing' },
                { nameKey: 'footer.service.digitalAds', href: '/services/digital-advertising' }
              ].map((service) => (
                <li key={service.nameKey}>
                  <a href={service.href} className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                    {t(service.nameKey)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">{t('footer.solutions')}</h4>
            <ul className="space-y-3">
              <li>
                <a href="/solutions/custom-development" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.customDev')}
                </a>
              </li>
              <li>
                <a href="/solutions/website-customization" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.websiteCustom')}
                </a>
              </li>
              <li>
                <a href="/solutions/ecommerce" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.ecommerce')}
                </a>
              </li>
              <li>
                <a href="/portfolio" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.portfolio')}
                </a>
              </li>
              <li>
                <a href="/solutions/business-apps" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.businessApps')}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.solution.consultation')}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">{t('footer.support')}</h4>
            <ul className="space-y-3">
              <li>
                <a href="/contact" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.helpCenter')}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.contactUs')}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.getQuote')}
                </a>
              </li>
              <li>
                <a href="/faq" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.faq')}
                </a>
              </li>
              <li>
                <a href="/our-technologies" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.technologies')}
                </a>
              </li>
              <li>
                <a href="/consultation" className="text-white/70 hover:text-white hover:gradient-text-primary transition-colors duration-300">
                  {t('footer.support.consultation')}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/10 flex flex-col items-center space-y-4"
        >
          <div className="flex flex-row items-center justify-center space-x-4 md:space-x-8">
            <a
              href="/privacy-policy"
              className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
            >
              {t('footer.privacy')}
            </a>
            <a
              href="/terms-of-service"
              className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
            >
              {t('footer.terms')}
            </a>
            <a
              href="/cookie-policy"
              className="text-white/60 hover:text-white transition-colors duration-300 text-sm"
            >
              {t('footer.cookies')}
            </a>
          </div>
          <div className="text-white/60 text-center text-sm">
            © 2025 Paguinas Web. {t('footer.rights')}
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute -top-20 right-10 w-32 h-32 bg-cosmic-cyan-400/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-cosmic-pink-500/10 rounded-full blur-xl" />
      </div>
    </footer>
  );
}