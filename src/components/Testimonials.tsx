'use client';

import { motion } from 'framer-motion';
import { User, Star, Clock, DollarSign, CheckCircle, GraduationCap } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO at TechStart",
    content: "DevSolutions transformed our startup idea into a full-featured mobile app. Their expertise in React Native and backend development exceeded our expectations. Our app now has 50K+ users!",
    rating: 5,
    company: "TechStart"
  },
  {
    name: "Marcus Johnson",
    role: "Operations Manager at LogiFlow",
    content: "The custom inventory management system they built revolutionized our operations. Integration with our existing tools was seamless, and the chatbot handles 80% of customer inquiries automatically.",
    rating: 5,
    company: "LogiFlow"
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director at FashionForward",
    content: "Their digital marketing strategy and website redesign increased our online sales by 300%. The social media campaigns they created perfectly captured our brand voice.",
    rating: 5,
    company: "FashionForward"
  },
  {
    name: "David Kim",
    role: "Founder at HealthTech Solutions",
    content: "Working with DevSolutions was exceptional. They delivered a HIPAA-compliant telemedicine platform with AI-powered diagnostics. The project was completed on time and within budget.",
    rating: 5,
    company: "HealthTech"
  },
  {
    name: "Priya Patel",
    role: "CTO at FinanceApp",
    content: "Their API integration expertise helped us connect with 15+ financial institutions seamlessly. The security implementation and compliance features were top-notch.",
    rating: 5,
    company: "FinanceApp"
  },
  {
    name: "Alex Thompson",
    role: "Director at EduPlatform",
    content: "The e-learning platform they developed handles 100K+ concurrent users flawlessly. The AI-powered recommendation system has improved student engagement by 45%.",
    rating: 5,
    company: "EduPlatform"
  }
];

// Animated Counter Component for Metrics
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
      const currentValue = end % 1 === 0 ? Math.round(end * easeOutQuart) : Number((end * easeOutQuart).toFixed(1));
      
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

export default function Testimonials() {
  const { t } = useLanguage();
  const [isMetricsVisible, setIsMetricsVisible] = useState(false);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isMetricsVisible) {
          setIsMetricsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }

    return () => observer.disconnect();
  }, [isMetricsVisible]);

  return (
    <section className="pt-0 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Success Stats */}
        <motion.div
          ref={metricsRef}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-12 gradient-text-primary">{t('testimonials.metrics.title')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: 4, suffix: t('testimonials.metrics.weeksSuffix'), label: t('testimonials.metrics.delivery'), icon: Clock },
              { number: 300, suffix: "%", label: t('testimonials.metrics.roi'), icon: DollarSign },
              { number: 200, suffix: "+", label: t('testimonials.metrics.deployments'), icon: Star },
              { number: 99.9, suffix: "%", label: t('testimonials.metrics.uptime'), icon: CheckCircle }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-10 h-10 mx-auto" />
                </div>
                <div className="text-3xl font-black gradient-text-primary mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    delay={index * 200}
                    isVisible={isMetricsVisible}
                  />
                </div>
                <div className="text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}