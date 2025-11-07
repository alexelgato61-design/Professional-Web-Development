'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Search, Code, Database, Globe, Smartphone, Cloud, Settings, TrendingUp } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { useLanguage } from '../../contexts/LanguageContext';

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

    // Start animation when visible with delay
    const timer = setTimeout(() => {
      setShouldStart(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, delay, shouldStart]);

  useEffect(() => {
    if (!shouldStart) return;

    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth easing
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.round(end * easeOutQuart);
      
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, shouldStart]);
  
  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function OurTechnologies() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isStatsVisible]);

  const technologies = [
    {
      category: 'Frontend',
      name: 'React',
      icon: <img src="/icons/React.svg" alt="React" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 28,
      yearsExperience: 5,
      proficiency: 95,
      description: 'Modern JavaScript library for building user interfaces with component-based architecture.',
      useCases: ['Web Applications', 'SPAs', 'Dashboard UIs', 'E-commerce Platforms']
    },
    {
      category: 'Frontend',
      name: 'Next.js',
      icon: <img src="/icons/NextjS.svg" alt="Next.js" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 22,
      yearsExperience: 4,
      proficiency: 92,
      description: 'Full-stack React framework with server-side rendering and static site generation.',
      useCases: ['Corporate Websites', 'E-commerce', 'Landing Pages', 'Web Applications']
    },
    {
      category: 'Frontend',
      name: 'Vue.js',
      icon: <img src="/icons/Vue js.svg" alt="Vue.js" className="w-8 h-8" />,
      projectsUsed: 15,
      yearsExperience: 3,
      proficiency: 88,
      description: 'Progressive JavaScript framework for building user interfaces and single-page applications.',
      useCases: ['Admin Panels', 'Interactive UIs', 'Progressive Web Apps']
    },
    {
      category: 'Frontend',
      name: 'TypeScript',
      icon: <img src="/icons/typescript.svg" alt="TypeScript" className="w-8 h-8" />,
      projectsUsed: 32,
      yearsExperience: 4,
      proficiency: 91,
      description: 'Strongly typed programming language that builds on JavaScript for better development experience.',
      useCases: ['Large Applications', 'Team Projects', 'Enterprise Solutions', 'Type Safety']
    },
    {
      category: 'Backend',
      name: 'Node.js',
      icon: <img src="/icons/nodejs.svg" alt="Node.js" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 35,
      yearsExperience: 6,
      proficiency: 96,
      description: 'JavaScript runtime built on Chrome V8 engine for scalable server-side applications.',
      useCases: ['REST APIs', 'Real-time Applications', 'Microservices', 'Backend Services']
    },
    {
      category: 'Backend',
      name: 'Python',
      icon: <img src="/icons/python.svg" alt="Python" className="w-8 h-8" />,
      projectsUsed: 25,
      yearsExperience: 4,
      proficiency: 90,
      description: 'Versatile programming language for web development, AI, and data analysis.',
      useCases: ['AI/ML Applications', 'Data Analysis', 'API Development', 'Automation']
    },
    {
      category: 'Backend',
      name: 'PHP',
      icon: <img src="/icons/PHP.svg" alt="PHP" className="w-10 h-10" />,
      projectsUsed: 18,
      yearsExperience: 5,
      proficiency: 85,
      description: 'Server-side scripting language designed for web development.',
      useCases: ['WordPress Sites', 'CMS Development', 'Web Applications', 'E-commerce']
    },
    {
      category: 'Backend',
      name: 'Express.js',
      icon: <img src="/icons/Express.js.svg" alt="Express.js" className="w-8 h-8" />,
      projectsUsed: 30,
      yearsExperience: 5,
      proficiency: 94,
      description: 'Fast, unopinionated, minimalist web framework for Node.js applications.',
      useCases: ['REST APIs', 'Web Servers', 'Backend Services', 'Middleware']
    },
    {
      category: 'Mobile',
      name: 'React Native',
      icon: <img src="/icons/React native.svg" alt="React Native" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 20,
      yearsExperience: 4,
      proficiency: 89,
      description: 'Cross-platform mobile app development using React and JavaScript.',
      useCases: ['iOS Apps', 'Android Apps', 'Cross-platform Solutions', 'Mobile E-commerce']
    },
    {
      category: 'Mobile',
      name: 'Flutter',
      icon: <img src="/icons/flutter.svg" alt="Flutter" className="w-12 h-12 brightness-0 invert" />,
      projectsUsed: 12,
      yearsExperience: 2,
      proficiency: 82,
      description: 'Google UI toolkit for building natively compiled applications for mobile, web, and desktop.',
      useCases: ['Mobile Apps', 'Cross-platform Development', 'UI-focused Applications']
    },
    {
      category: 'Database',
      name: 'MongoDB',
      icon: <img src="/icons/MongoDB.svg" alt="MongoDB" className="w-8 h-8" />,
      projectsUsed: 30,
      yearsExperience: 5,
      proficiency: 93,
      description: 'NoSQL document database designed for modern application developers and cloud era.',
      useCases: ['Web Applications', 'Real-time Apps', 'Content Management', 'Analytics']
    },
    {
      category: 'Database',
      name: 'PostgreSQL',
      icon: <img src="/icons/postgresql.svg" alt="PostgreSQL" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 24,
      yearsExperience: 4,
      proficiency: 87,
      description: 'Advanced open-source relational database with strong reliability and performance.',
      useCases: ['Enterprise Applications', 'Financial Systems', 'Complex Queries', 'Data Analytics']
    },
    {
      category: 'Database',
      name: 'MySQL',
      icon: <img src="/icons/MySQL.svg" alt="MySQL" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 28,
      yearsExperience: 6,
      proficiency: 89,
      description: 'Open-source relational database management system widely used for web applications.',
      useCases: ['Web Applications', 'E-commerce', 'Content Management', 'Data Storage']
    },
    {
      category: 'Cloud',
      name: 'AWS',
      icon: <img src="/icons/aws.svg" alt="AWS" className="w-8 h-8" />,
      projectsUsed: 26,
      yearsExperience: 3,
      proficiency: 84,
      description: 'Amazon Web Services cloud computing platform with comprehensive infrastructure services.',
      useCases: ['Cloud Hosting', 'Scalable Applications', 'Serverless Functions', 'Storage Solutions']
    },
    {
      category: 'Cloud',
      name: 'Vercel',
      icon: <img src="/icons/Vercel.svg" alt="Vercel" className="w-8 h-8 brightness-0 invert" />,
      projectsUsed: 20,
      yearsExperience: 3,
      proficiency: 86,
      description: 'Cloud platform for static sites and serverless functions with excellent Next.js integration.',
      useCases: ['Static Sites', 'JAMstack', 'Serverless Functions', 'Frontend Deployment']
    }
  ];

  const categories = [
    { id: 'all', name: t('technologies.categories.all'), icon: <Code className="w-5 h-5" /> },
    { id: 'Frontend', name: t('technologies.categories.frontend'), icon: <Globe className="w-5 h-5" /> },
    { id: 'Backend', name: t('technologies.categories.backend'), icon: <Database className="w-5 h-5" /> },
    { id: 'Mobile', name: t('technologies.categories.mobile'), icon: <Smartphone className="w-5 h-5" /> },
    { id: 'Database', name: t('technologies.categories.database'), icon: <Database className="w-5 h-5" /> },
    { id: 'Cloud', name: t('technologies.categories.cloud'), icon: <Cloud className="w-5 h-5" /> }
  ];

  const filteredTechnologies = technologies.filter(tech => {
    const matchesSearch = tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tech.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tech.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalProjects = technologies.reduce((sum, tech) => sum + tech.projectsUsed, 0);
  const averageExperience = Math.round(technologies.reduce((sum, tech) => sum + tech.yearsExperience, 0) / technologies.length);
  const averageProficiency = Math.round(technologies.reduce((sum, tech) => sum + tech.proficiency, 0) / technologies.length);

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
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 flex justify-center"
            >
              <div className="p-4 bg-gradient-to-r from-cosmic-cyan-400 to-cosmic-blue-500 rounded-full">
                <Code className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              {t('technologies.hero.title')} <span className="gradient-text-primary">{t('technologies.hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              {t('technologies.hero.subtitle')}
            </motion.p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto" ref={statsRef}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={technologies.length} 
                    suffix="+"
                    delay={0}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/80">{t('technologies.stats.technologies')}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={totalProjects} 
                    suffix="+"
                    delay={100}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/80">{t('technologies.stats.projectsDelivered')}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={averageExperience} 
                    suffix="+"
                    delay={200}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/80">{t('technologies.stats.yearsExperience')}</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={averageProficiency} 
                    suffix="%"
                    delay={300}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/80">{t('technologies.stats.averageProficiency')}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8"
            >
              {/* Search Bar */}
              <div className="mb-8">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                  <input
                    type="text"
                    placeholder={t('technologies.search.placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-cosmic-pink-500 focus:bg-white/15 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-3 justify-center">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {category.icon}
                    <span className="ml-2">{category.name}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Technologies Grid */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTechnologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-3xl p-8 hover:scale-105 transform transition-all duration-300 hover:shadow-xl hover:shadow-white/10"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 flex items-center justify-center mr-4">{tech.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold">{tech.name}</h3>
                        <span className="text-cosmic-pink-400 text-sm font-medium">{tech.category}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black gradient-text-primary">{tech.projectsUsed}</div>
                      <div className="text-white/60 text-xs">{t('technologies.card.projectsLabel')}</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/80 text-sm">{t('technologies.card.proficiency')}</span>
                      <span className="text-cosmic-cyan-400 font-bold">{tech.proficiency}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.proficiency}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 h-2 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex justify-between mb-6 text-sm">
                    <div className="text-center">
                      <div className="text-cosmic-cyan-400 font-bold">{tech.yearsExperience}+</div>
                      <div className="text-white/60">{t('technologies.card.years')}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-400 font-bold">{tech.projectsUsed}</div>
                      <div className="text-white/60">{t('technologies.card.projects')}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-purple-400 font-bold">{tech.proficiency}%</div>
                      <div className="text-white/60">{t('technologies.card.skill')}</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/70 text-sm mb-4 leading-relaxed">{tech.description}</p>

                  {/* Use Cases */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 text-sm">{t('technologies.card.useCases')}:</h4>
                    <div className="flex flex-wrap gap-2">
                      {tech.useCases.map((useCase, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                {t('technologies.cta.title')} <span className="gradient-text-primary">{t('technologies.cta.titleHighlight')}</span>?
              </h2>
              <p className="text-white/80 mb-8 leading-relaxed">
                {t('technologies.cta.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25 flex items-center justify-center"
                >
                  <TrendingUp className="w-5 h-5 mr-2" />
                  {t('technologies.cta.startProject')}
                </a>
                <a
                  href="/consultation"
                  className="px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 flex items-center justify-center"
                >
                  <Code className="w-5 h-5 mr-2" />
                  {t('technologies.cta.freeConsultation')}
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}