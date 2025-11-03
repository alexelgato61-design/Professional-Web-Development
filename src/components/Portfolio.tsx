'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Monitor, Smartphone, ShoppingCart, Zap, Filter, ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

// Animated Counter Component for Portfolio Stats
function AnimatedCounter({ 
  value, 
  delay = 0,
  isVisible = false
}: { 
  value: string; 
  delay?: number;
  isVisible?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState('0')
  const [shouldStart, setShouldStart] = useState(false)

  useEffect(() => {
    if (!isVisible || shouldStart) return

    // Start animation when visible with delay
    const timer = setTimeout(() => {
      setShouldStart(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [isVisible, delay, shouldStart])

  useEffect(() => {
    if (!shouldStart) return

    // Extract numeric value and suffix/prefix
    const numMatch = value.match(/(\d+(?:\.\d+)?)/)
    const num = numMatch ? parseFloat(numMatch[1]) : 0
    const prefix = value.substring(0, value.indexOf(numMatch?.[1] || ''))
    const suffix = value.substring((value.indexOf(numMatch?.[1] || '') + (numMatch?.[1]?.length || 0)))

    if (num === 0) {
      setDisplayValue(value)
      return
    }

    const duration = 2000
    const startTime = Date.now()
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Smooth easing
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = num * easeOutQuart
      
      // Format based on original value
      let formattedValue: string
      if (value.includes('.')) {
        formattedValue = currentValue.toFixed(1)
      } else {
        formattedValue = Math.round(currentValue).toString()
      }
      
      setDisplayValue(prefix + formattedValue + suffix)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value, shouldStart])
  
  return <span>{displayValue}</span>
}

const getPortfolioProjects = (t: (key: string) => string) => [
  {
    id: 1,
    titleKey: "project.construction.title",
    category: "Website",
    descriptionKey: "project.construction.description",
    image: "/Portfolio-Images/www.ateola.es.png",
    technologies: ["PHP", "JavaScript", "MySQL", "WordPress"],
    features: [
      t("project.construction.feature1"),
      t("project.construction.feature2"),
      t("project.construction.feature3"),
      t("project.construction.feature4")
    ],
    liveUrl: "https://www.ateola.es",
    stats: { speed: "95%", seo: "98%", responsive: "100%" }
  },
  {
    id: 2,
    titleKey: "project.rentingRooms1.title",
    category: "Web App",
    descriptionKey: "project.rentingRooms1.description",
    image: "/Portfolio-Images/shahdappartement.com.png",
    technologies: ["React.js", "PostgreSQL", "Supabase", "Tailwind"],
    features: [
      t("project.rentingRooms1.feature1"),
      t("project.rentingRooms1.feature2"),
      t("project.rentingRooms1.feature3"),
      t("project.rentingRooms1.feature4")
    ],
    liveUrl: "https://shahdappartement.com",
    stats: { bookings: "300%", users: "2K+", satisfaction: "96%" }
  },
  {
    id: 3,
    titleKey: "project.moroccoPlatform.title",
    category: "Web App",
    descriptionKey: "project.moroccoPlatform.description",
    image: "/Portfolio-Images/mezgidatours.com.png",
    technologies: ["React.js", "PostgreSQL", "Supabase", "Tailwind"],
    features: [
      t("project.moroccoPlatform.feature1"),
      t("project.moroccoPlatform.feature2"),
      t("project.moroccoPlatform.feature3"),
      t("project.moroccoPlatform.feature4")
    ],
    liveUrl: "https://mezgidatours.com",
    stats: { bookings: "250%", tours: "1K+", rating: "4.9★" }
  },
  {
    id: 4,
    titleKey: "project.honeyStore.title",
    category: "E-commerce",
    descriptionKey: "project.honeyStore.description",
    image: "/Portfolio-Images/bees.ma.png",
    technologies: ["PHP", "JavaScript", "MySQL", "WordPress"],
    features: [
      t("project.honeyStore.feature1"),
      t("project.honeyStore.feature2"),
      t("project.honeyStore.feature3"),
      t("project.honeyStore.feature4")
    ],
    liveUrl: "https://bees.ma",
    stats: { sales: "180%", orders: "5K+", conversion: "12%" }
  },
  {
    id: 5,
    titleKey: "project.iptvPlatform.title",
    category: "E-commerce",
    descriptionKey: "project.iptvPlatform.description",
    image: "/Portfolio-Images/iptv-access.com.png",
    technologies: ["Next.js", "Tailwind", "MySQL", "Node.js"],
    features: [
      t("project.iptvPlatform.feature1"),
      t("project.iptvPlatform.feature2"),
      t("project.iptvPlatform.feature3"),
      t("project.iptvPlatform.feature4")
    ],
    liveUrl: "https://iptv-2delta.vercel.app",
    stats: { subscribers: "10K+", retention: "85%", uptime: "99.9%" }
  },
  {
    id: 6,
    titleKey: "project.devPortfolio.title",
    category: "Mobile App",
    descriptionKey: "project.devPortfolio.description",
    image: "/Portfolio-Images/pod-services.online.png",
    technologies: ["Next.js", "Tailwind", "JavaScript", "Vite"],
    features: [
      t("project.devPortfolio.feature1"),
      t("project.devPortfolio.feature2"),
      t("project.devPortfolio.feature3"),
      t("project.devPortfolio.feature4")
    ],
    liveUrl: "https://pod-services.online",
    stats: { performance: "98%", design: "100%", features: "15+" }
  }
]

const getCategoryFilters = (t: (key: string) => string) => [
  t('portfolio.filterAll'),
  t('portfolio.filterEcommerce'),
  t('portfolio.filterWebsite'),
  t('portfolio.filterWebApp'),
  t('portfolio.filterMobileApp')
]

const categoryIcons = {
  "E-commerce": ShoppingCart,
  "Website": Monitor,
  "Web App": Zap,
  "Mobile App": Smartphone
}

export default function Portfolio() {
  const { t, language } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState(t('portfolio.filterAll'))
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [visibleStats, setVisibleStats] = useState<Set<number>>(new Set())
  const statsRefs = useRef<{ [key: number]: HTMLDivElement | null }>({})

  // Reset selected category to "All" when language changes
  useEffect(() => {
    setSelectedCategory(t('portfolio.filterAll'))
  }, [language, t])

  // Intersection observer for stats animation
  useEffect(() => {
    const observers: IntersectionObserver[] = []
    const projects = getPortfolioProjects(t)
    
    projects.forEach((project) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleStats(prev => new Set([...prev, project.id]))
          }
        },
        { threshold: 0.3 }
      )
      
      const element = statsRefs.current[project.id]
      if (element) {
        observer.observe(element)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach(observer => observer.disconnect())
    }
  }, [t, language])

  const portfolioProjects = getPortfolioProjects(t)
  const categoryFilters = getCategoryFilters(t)
  
  const filteredProjects = selectedCategory === t('portfolio.filterAll')
    ? portfolioProjects 
    : portfolioProjects.filter(project => {
        const categoryMap = {
          [t('portfolio.filterEcommerce')]: 'E-commerce',
          [t('portfolio.filterWebsite')]: 'Website',
          [t('portfolio.filterWebApp')]: 'Web App',
          [t('portfolio.filterMobileApp')]: 'Mobile App'
        }
        return project.category === categoryMap[selectedCategory as keyof typeof categoryMap]
      })

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1333] via-[#0f0b1f] to-[#1e1537] pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#ff1b6b]/20 to-[#00d4ff]/20 blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-[#00d4ff] to-[#ff1b6b] bg-clip-text text-transparent leading-tight">
              {t('portfolio.title')}
            </h1>
            <p className="text-xl md:text-2xl text-[#b8b4cf] max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('portfolio.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16 mt-6"
          >
            {categoryFilters.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 font-medium ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#ff1b6b] to-[#ff8c42] border-transparent text-white shadow-lg'
                    : 'border-white/20 text-[#b8b4cf] hover:border-[#00d4ff]/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  {category}
                </div>
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const Icon = categoryIcons[project.category as keyof typeof categoryIcons]
              
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative"
                >
                  <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-[#00d4ff]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#00d4ff]/20">
                    {/* Project Image */}
                    <div className="relative aspect-video overflow-hidden">
                      <Image 
                        src={project.image} 
                        alt={t(project.titleKey)}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      {/* Subtle overlay for better text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      
                      {/* Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
                        hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                          <a
                            href={project.liveUrl}
                            className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-2 text-white text-sm font-medium text-center hover:bg-white/30 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 inline mr-2" />
                            {t('portfolio.viewProject')}
                          </a>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-gradient-to-r from-[#ff1b6b] to-[#ff8c42] text-white text-xs font-bold px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00d4ff] transition-colors">
                        {t(project.titleKey)}
                      </h3>
                      <p className="text-[#b8b4cf] text-sm mb-4 leading-relaxed">
                        {t(project.descriptionKey)}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs bg-white/10 text-[#00d4ff] px-2 py-1 rounded-full border border-[#00d4ff]/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Features */}
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-white mb-2">{t('portfolio.features')}</h4>
                        <div className="grid grid-cols-2 gap-1">
                          {project.features.map((feature, featureIndex) => (
                            <span key={`${project.id}-feature-${featureIndex}`} className="text-xs text-[#b8b4cf] flex items-center">
                              <ArrowRight className="w-3 h-3 mr-1 text-[#00d4ff]" />
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div 
                        className="border-t border-white/10 pt-4"
                        ref={(el) => { statsRefs.current[project.id] = el }}
                      >
                        <div className="grid grid-cols-3 gap-2 text-center">
                          {Object.entries(project.stats).map(([key, value], statIndex) => (
                            <div key={key}>
                              <div className="text-lg font-bold text-[#00d4ff]">
                                <AnimatedCounter 
                                  value={value}
                                  delay={statIndex * 100}
                                  isVisible={visibleStats.has(project.id)}
                                />
                              </div>
                              <div className="text-xs text-[#b8b4cf] capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#ff1b6b]/10 to-[#00d4ff]/10 blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white to-[#00d4ff] bg-clip-text text-transparent">
              {t('portfolio.ctaTitle')}
            </h2>
            <p className="text-xl text-[#b8b4cf] mb-8 max-w-2xl mx-auto">
              {t('portfolio.ctaSubtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group bg-gradient-to-r from-[#ff1b6b] to-[#ff8c42] text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-[#ff1b6b]/30 transition-all duration-300"
              >
                {t('portfolio.startProject')}
                <ArrowRight className="w-5 h-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/services"
                className="group border border-[#00d4ff]/50 text-[#00d4ff] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#00d4ff]/10 hover:border-[#00d4ff] transition-all duration-300"
              >
                {t('portfolio.viewServices')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}