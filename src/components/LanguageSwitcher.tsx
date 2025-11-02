'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en')
  }

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="relative flex items-center bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20"
        whileHover={{ scale: 1.05 }}
      >
        {/* Background slider */}
        <motion.div
          className="absolute top-1 bottom-1 w-8 rounded-full shadow-lg"
          style={{ backgroundColor: '#110d23' }}
          animate={{
            x: language === 'en' ? 0 : 32
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30
          }}
        />
        
        {/* EN Button */}
        <motion.button
          onClick={toggleLanguage}
          className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
            language === 'en' ? 'text-white/60' : 'text-white/60'
          }`}
          style={{
            color: language === 'en' ? '#ff714c' : undefined
          }}
          whileTap={{ scale: 0.95 }}
        >
          EN
        </motion.button>
        
        {/* ES Button */}
        <motion.button
          onClick={toggleLanguage}
          className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
            language === 'es' ? 'text-white/60' : 'text-white/60'
          }`}
          style={{
            color: language === 'es' ? '#ff714c' : undefined
          }}
          whileTap={{ scale: 0.95 }}
        >
          ES
        </motion.button>
      </motion.div>
    </div>
  )
}