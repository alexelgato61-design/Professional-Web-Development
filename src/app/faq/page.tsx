'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { useLanguage } from '../../contexts/LanguageContext';

export default function FAQ() {
  const { t } = useLanguage();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We provide comprehensive web development, mobile app development, AI integration, custom software solutions, hosting services, and technical consulting. Our expertise covers everything from simple websites to complex enterprise applications."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity. Simple websites take 1-2 weeks, complex web applications 4-8 weeks, and mobile apps 6-12 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the process."
    },
    {
      question: "What are your pricing models?",
      answer: "We offer flexible pricing including fixed-price projects, hourly rates, and monthly retainers. Pricing depends on project scope, complexity, and timeline. We provide transparent quotes with no hidden fees after understanding your requirements."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes! We offer comprehensive maintenance packages including security updates, performance optimization, bug fixes, content updates, and technical support. Our support plans range from basic to premium based on your needs."
    },
    {
      question: "Can you work with existing systems and APIs?",
      answer: "Absolutely! We specialize in integrating with existing systems, third-party APIs, databases, and legacy applications. We can modernize your current setup or build new solutions that work seamlessly with your existing infrastructure."
    },
    {
      question: "What technologies do you use?",
      answer: "We use modern, industry-standard technologies including React, Next.js, Node.js, Python, Flutter, React Native, and various cloud platforms. We choose the best tech stack for each project based on requirements, scalability, and maintenance needs."
    },
    {
      question: "Do you offer hosting and deployment services?",
      answer: "Yes, we provide end-to-end hosting solutions including domain setup, SSL certificates, server configuration, deployment automation, and ongoing server management. We work with reliable providers to ensure optimal performance and security."
    },
    {
      question: "How do you handle project communication?",
      answer: "We maintain clear communication through regular updates, progress reports, and dedicated project channels. You'll have direct access to our team via email, chat, or scheduled calls. We provide weekly progress reports and are always available for questions."
    },
    {
      question: "What if I need changes during development?",
      answer: "We understand requirements can evolve. We include reasonable revisions in our projects and have a clear change request process for additional features. We'll discuss any timeline or cost implications upfront and get your approval before proceeding."
    },
    {
      question: "Do you sign NDAs and ensure data security?",
      answer: "Absolutely! We take confidentiality and data security seriously. We're happy to sign NDAs and follow strict security protocols. All our development practices include secure coding standards, encrypted communications, and safe data handling procedures."
    }
  ];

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
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 flex justify-center"
            >
              <div className="p-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full">
                <HelpCircle className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              Frequently Asked <span className="gradient-text-primary">Questions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              Get quick answers to common questions about our services, processes, and support. 
              Can't find what you're looking for? Contact us directly for personalized assistance.
            </motion.p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                  >
                    <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                    {openItems.includes(index) ? (
                      <ChevronUp className="w-5 h-5 text-cosmic-pink-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-cosmic-pink-500 flex-shrink-0" />
                    )}
                  </button>
                  
                  {openItems.includes(index) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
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
                Still Have <span className="gradient-text-primary">Questions</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                Our team is here to help! Get in touch for personalized answers and free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contact Us
                </a>
                <a
                  href="/consultation"
                  className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Free Consultation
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