'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();

  const isActivePage = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass backdrop-blur-lg bg-white/10 border-b border-white/20' 
          : 'glass backdrop-blur-md bg-white/5 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="/"
            className="text-2xl font-black cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <span className="gradient-text-primary">Paguinas Web</span>
          </motion.a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <motion.a
              href="/"
              className={`transition-colors duration-200 ${
                isActivePage('/') 
                  ? 'text-[#ff5855]' 
                  : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {t('nav.home')}
            </motion.a>
            <motion.a
              href="/services"
              className={`transition-colors duration-200 ${
                isActivePage('/services') 
                  ? 'text-[#ff5855]' 
                  : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {t('nav.services')}
            </motion.a>
            <motion.a
              href="/portfolio"
              className={`transition-colors duration-200 ${
                isActivePage('/portfolio') 
                  ? 'text-[#ff5855]' 
                  : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {t('nav.portfolio')}
            </motion.a>
            <motion.a
              href="/about"
              className={`transition-colors duration-200 ${
                isActivePage('/about') 
                  ? 'text-[#ff5855]' 
                  : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {t('nav.about')}
            </motion.a>
            <motion.a
              href="/contact"
              className={`transition-colors duration-200 ${
                isActivePage('/contact') 
                  ? 'text-[#ff5855]' 
                  : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {t('nav.contact')}
            </motion.a>
          </div>

          {/* Language Switcher, CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <motion.a
              href="/contact"
              className="hidden md:inline-block bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-6 py-3 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-cosmic-pink-500/30 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('nav.getQuote')}
            </motion.a>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden backdrop-blur-lg bg-black border-t border-white/10 absolute left-0 right-0 top-full h-[100vh]"
          >
            <div className="px-6 py-4 space-y-4 text-center">
              <motion.a
                href="/"
                className={`block text-center transition-colors duration-200 py-3 px-4 rounded-lg ${
                  isActivePage('/') 
                    ? 'text-[#ff5855]' 
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
              >
                {t('nav.home')}
              </motion.a>
              <motion.a
                href="/services"
                className={`block text-center transition-colors duration-200 py-3 px-4 rounded-lg ${
                  isActivePage('/services') 
                    ? 'text-[#ff5855]' 
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
              >
                {t('nav.services')}
              </motion.a>
              <motion.a
                href="/portfolio"
                className={`block text-center transition-colors duration-200 py-3 px-4 rounded-lg ${
                  isActivePage('/portfolio') 
                    ? 'text-[#ff5855]' 
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
              >
                {t('nav.portfolio')}
              </motion.a>
              <motion.a
                href="/about"
                className={`block text-center transition-colors duration-200 py-3 px-4 rounded-lg ${
                  isActivePage('/about') 
                    ? 'text-[#ff5855]' 
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
              >
                {t('nav.about')}
              </motion.a>
              <motion.a
                href="/contact"
                className={`block text-center transition-colors duration-200 py-3 px-4 rounded-lg ${
                  isActivePage('/contact') 
                    ? 'text-[#ff5855]' 
                    : 'text-white/80 hover:text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
              >
                {t('nav.contact')}
              </motion.a>
              
              {/* Mobile Language Switcher */}
              <div className="pt-4 border-t border-white/10 flex justify-center">
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}