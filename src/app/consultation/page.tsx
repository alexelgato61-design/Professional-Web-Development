'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Phone, Clock, CheckCircle, User, Briefcase } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Consultation() {
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState('');

  const consultationTypes = [
    {
      id: 'strategy',
      title: 'Strategy Consultation',
      duration: '60 minutes',
      price: 'Free',
      icon: <Briefcase className="w-6 h-6" />,
      description: 'Discuss your project goals, technical requirements, and get expert recommendations on the best approach.',
      includes: [
        'Project scope analysis',
        'Technology stack recommendations',
        'Timeline and budget estimation',
        'Risk assessment and mitigation strategies'
      ]
    },
    {
      id: 'technical',
      title: 'Technical Review',
      duration: '45 minutes', 
      price: 'Free',
      icon: <CheckCircle className="w-6 h-6" />,
      description: 'Review existing code, architecture, or technical challenges with our senior developers.',
      includes: [
        'Code review and optimization suggestions',
        'Architecture assessment',
        'Performance improvement recommendations',
        'Security best practices review'
      ]
    },
    {
      id: 'planning',
      title: 'Project Planning',
      duration: '90 minutes',
      price: 'Free',
      icon: <CheckCircle className="w-6 h-6" />,
      description: 'Comprehensive project planning session to define requirements, milestones, and deliverables.',
      includes: [
        'Detailed requirement gathering',
        'Project roadmap creation',
        'Resource allocation planning',
        'Communication strategy setup'
      ]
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
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 flex justify-center"
            >
              <div className="p-4 bg-gradient-to-r from-cosmic-purple-500 to-cosmic-pink-500 rounded-full">
                <Phone className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              Free <span className="gradient-text-primary">Consultation</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              Get expert advice and personalized recommendations for your project. 
              Book a free consultation with our technical team and turn your ideas into reality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <div className="flex items-center text-white/80">
                <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                100% Free
              </div>
              <div className="flex items-center text-white/80">
                <Clock className="w-5 h-5 mr-2 text-cosmic-cyan-400" />
                No Commitment
              </div>
              <div className="flex items-center text-white/80">
                <User className="w-5 h-5 mr-2 text-cosmic-pink-500" />
                Expert Guidance
              </div>
            </motion.div>
          </div>
        </section>

        {/* Consultation Types */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                Choose Your <span className="gradient-text-primary">Consultation Type</span>
              </h2>
              <p className="text-white/70">
                Select the consultation that best fits your needs
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {consultationTypes.map((type, index) => (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setSelectedType(type.id)}
                  className={`glass rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedType === type.id 
                      ? 'ring-2 ring-cosmic-pink-500 bg-cosmic-pink-500/10' 
                      : 'hover:shadow-xl hover:shadow-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-2xl">
                      {type.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text-primary">{type.price}</div>
                      <div className="text-white/60 text-sm">{type.duration}</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-4">{type.title}</h3>
                  <p className="text-white/80 mb-6 leading-relaxed">{type.description}</p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-white mb-3">Includes:</h4>
                    {type.includes.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-white/70 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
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
                Why Choose Our <span className="gradient-text-primary">Consultation</span>?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold mb-3">Expert Team</h3>
                  <p className="text-white/70">Senior developers and architects with 5+ years of experience</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cosmic-cyan-400 to-cosmic-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold mb-3">Proven Results</h3>
                  <p className="text-white/70">50+ successful projects delivered on time and within budget</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cosmic-purple-500 to-cosmic-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold mb-3">Quick Response</h3>
                  <p className="text-white/70">We respond within 24 hours and schedule consultations within 48 hours</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-cosmic-orange-500 to-cosmic-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold mb-3">Comprehensive</h3>
                  <p className="text-white/70">Full-stack expertise covering all aspects of modern software development</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-white/80 mb-8">
                Contact us today to schedule your free consultation and discuss your project requirements.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Us
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}