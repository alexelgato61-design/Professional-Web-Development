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
      title: "Web Development",
      description: "Build powerful and responsive websites that stand out. From elegant portfolios to robust business platforms — we deliver speed, security, and performance using modern technologies (Next.js, Node.js, React, Express, etc.).",
      features: [
        "Custom static & dynamic websites",
        "E-commerce platforms", 
        "Admin dashboards",
        "Landing pages optimized for conversions"
      ],
      gradient: "from-cosmic-blue-500 to-cosmic-cyan-400",
      iconBg: "from-cosmic-blue-500 to-cosmic-cyan-400"
    },
    {
      svgIcon: "012-computer",
      title: "WordPress Solutions",
      description: "Smart, flexible, and easy-to-manage websites powered by WordPress. We create fast, SEO-ready sites that help your business grow.",
      features: [
        "Custom WordPress themes & plugins",
        "Website redesign & optimization",
        "WooCommerce setup & customization",
        "Maintenance & security monitoring"
      ],
      gradient: "from-cosmic-purple-500 to-cosmic-pink-500",
      iconBg: "from-cosmic-purple-500 to-cosmic-pink-500"
    },
    {
      svgIcon: "015-smartphone",
      title: "Mobile App Development",
      description: "Bring your ideas to users' fingertips. We craft high-performance mobile apps for Android & iOS using React Native / Flutter.",
      features: [
        "Cross-platform mobile apps",
        "UI/UX design & prototyping",
        "App publishing & maintenance", 
        "API integration with your backend"
      ],
      gradient: "from-cosmic-pink-500 to-cosmic-orange-500",
      iconBg: "from-cosmic-pink-500 to-cosmic-orange-500"
    },
    {
      svgIcon: "ai-integration",
      title: "AI Integration & Automation",
      description: "Boost productivity and innovation with AI-powered features integrated into your apps and websites.",
      features: [
        "Chatbots & virtual assistants",
        "AI-driven recommendations",
        "Data analysis automation",
        "Integration with OpenAI, Gemini, and other APIs"
      ],
      gradient: "from-cosmic-cyan-400 to-cosmic-blue-500",
      iconBg: "from-cosmic-cyan-400 to-cosmic-blue-500"
    },
    {
      svgIcon: "007-cloud",
      title: "Hosting & Cloud Services",
      description: "End-to-end hosting setup and management — secure, fast, and scalable.",
      features: [
        "Domain & DNS configuration",
        "VPS setup (Contabo, Hostinger, LWS, etc.)",
        "Deployment & CI/CD pipelines",
        "SSL installation & server optimization"
      ],
      gradient: "from-cosmic-green-500 to-cosmic-cyan-400",
      iconBg: "from-cosmic-green-500 to-cosmic-cyan-400"
    },
    {
      svgIcon: "008-ideas",
      title: "Consulting & Strategy",
      description: "Make the right tech decisions with expert advice. We analyze your needs and craft the most effective digital strategy.",
      features: [
        "Project planning & architecture",
        "Technology stack selection",
        "Scalability & performance optimization",
        "Cost-effective infrastructure guidance"
      ],
      gradient: "from-cosmic-orange-500 to-cosmic-pink-500",
      iconBg: "from-cosmic-orange-500 to-cosmic-pink-500"
    },
    {
      svgIcon: "030-testing",
      title: "Troubleshooting & Problem Solving",
      description: "Quick and reliable technical support when you need it most. We identify, fix, and prevent issues across your systems.",
      features: [
        "Debugging frontend & backend issues",
        "Fixing hosting or database errors",
        "WordPress & plugin repair",
        "Performance optimization"
      ],
      gradient: "from-cosmic-red-500 to-cosmic-orange-500",
      iconBg: "from-cosmic-red-500 to-cosmic-orange-500"
    },
    {
      svgIcon: "api-integration",
      title: "Custom Integrations",
      description: "Connect your tools, APIs, and services for seamless workflows.",
      features: [
        "Payment gateways (Stripe, PayPal, GoPay…)",
        "CRM & ERP integrations",
        "Third-party API connections",
        "Marketing automation tools"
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
              <span>Get Free Consultation</span>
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
                  Includes:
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
            Ready to Start Your Next <span className="gradient-text-primary">Project</span>?
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto">
            Let's discuss your requirements and create a custom solution that perfectly fits your business needs. 
            Get a free consultation and project estimate today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 px-8 py-4 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-cosmic-pink-500/30 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Start Your Project</span>
            </a>
            <a
              href="/about"
              className="inline-flex items-center space-x-3 glass px-8 py-4 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-white/10 transition-all duration-300 hover:scale-105"
            >
              <Lightbulb className="w-5 h-5" />
              <span>Learn About Us</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}