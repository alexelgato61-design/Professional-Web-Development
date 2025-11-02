'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Target, 
  Eye, 
  Award, 
  Calendar,
  Globe,
  Code,
  Lightbulb,
  Heart,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Animated Counter Component
function AnimatedCounter({ 
  end, 
  suffix = "",
  delay = 0,
  isVisible = false
}: { 
  end: number; 
  suffix?: string;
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
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const { t } = useLanguage();
  
  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Paguinas Web was established with a vision to democratize web development for Spanish-speaking businesses."
    },
    {
      year: "2020",
      title: "First 100 Clients",
      description: "Reached our first major milestone, delivering custom websites and applications across Europe and Latin America."
    },
    {
      year: "2022",
      title: "Service Expansion",
      description: "Expanded our offerings to include mobile applications, SaaS development, and AI-powered chatbots."
    },
    {
      year: "2024",
      title: "International Recognition",
      description: "Recognized as a leading web development agency, serving over 500+ businesses worldwide."
    }
  ];

  const values = [
    {
      icon: Code,
      title: "Technical Excellence",
      description: "We stay at the forefront of technology, using the latest frameworks and best practices to deliver cutting-edge solutions."
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description: "Every project is tailored to our client's unique needs, ensuring solutions that drive real business growth."
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We embrace new technologies and creative solutions to solve complex business challenges effectively."
    },
    {
      icon: Heart,
      title: "Passionate Team",
      description: "Our team is driven by passion for web development and commitment to delivering exceptional results."
    }
  ];

  const stats = [
    { number: 500, suffix: "+", label: "Projects Completed" },
    { number: 15, suffix: "+", label: "Countries Served" },
    { number: 6, suffix: "", label: "Years of Excellence" },
    { number: 98, suffix: "%", label: "Client Satisfaction" }
  ];

  // State for animated stats
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [isStatsVisible]);

  return (
    <section className="py-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            About <span className="gradient-text-primary">Paguinas Web</span>
          </h1>
          <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
            We are a passionate team of developers, designers, and digital strategists dedicated to creating 
            exceptional web experiences that drive business growth and digital transformation.
          </p>
        </motion.div>

        {/* Mission, Vision, Purpose Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Target className="w-16 h-16 mx-auto text-cosmic-pink-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-primary">Our Mission</h3>
            <p className="text-white/70 leading-relaxed">
              To empower businesses with innovative web solutions that enhance their digital presence, 
              streamline operations, and drive sustainable growth in the digital economy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Eye className="w-16 h-16 mx-auto text-cosmic-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-secondary">Our Vision</h3>
            <p className="text-white/70 leading-relaxed">
              To become the leading web development partner for businesses worldwide, known for 
              delivering transformative digital solutions that exceed expectations and create lasting value.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
          >
            <div className="mb-6">
              <Globe className="w-16 h-16 mx-auto text-cosmic-orange-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4 gradient-text-primary">Our Purpose</h3>
            <p className="text-white/70 leading-relaxed">
              We bridge the gap between complex technology and business success, making advanced web 
              development accessible to companies of all sizes across the global marketplace.
            </p>
          </motion.div>
        </div>

        {/* Company Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">
                Our <span className="gradient-text-primary">Story</span>
              </h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  Founded in 2019, <strong className="text-white">Paguinas Web</strong> began with a simple yet ambitious goal: 
                  to make professional web development accessible to Spanish-speaking businesses around the world. 
                  What started as a small team of passionate developers has grown into a comprehensive digital agency.
                </p>
                <p>
                  Our journey started when we recognized the gap between the growing demand for quality web development 
                  services and the limited options available for businesses seeking personalized, culturally-aware solutions. 
                  We set out to change that by combining technical expertise with deep understanding of diverse business needs.
                </p>
                <p>
                  Today, we proudly serve clients across 15+ countries, having completed over 500 projects ranging from 
                  simple WordPress websites to complex SaaS applications. Our commitment to excellence and innovation 
                  continues to drive everything we do.
                </p>
              </div>
            </div>
            
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-8 text-center gradient-text-secondary">Company Milestones</h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold min-w-fit">
                      {milestone.year}
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{milestone.title}</h4>
                      <p className="text-white/70 text-sm">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Company Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="gradient-text-primary">Values</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              These core values guide every decision we make and every project we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-4 rounded-xl">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-white/70 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="gradient-text-primary">Impact</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and client success.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center glass rounded-2xl p-8 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    delay={index * 200}
                    isVisible={isStatsVisible}
                  />
                </div>
                <div className="text-white/70 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center glass rounded-3xl p-12"
        >
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your <span className="gradient-text-primary">Digital Journey</span>?
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto">
            Let's work together to transform your ideas into powerful digital solutions that drive results.
          </p>
          <motion.a
            href="/contact"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-10 py-4 rounded-full text-xl font-semibold text-white hover:shadow-2xl hover:shadow-cosmic-pink-500/30 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-6 h-6" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}