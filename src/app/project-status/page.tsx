'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Search, Clock, CheckCircle, AlertCircle, Play, Pause, Calendar, User } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { useLanguage } from '../../contexts/LanguageContext';

export default function ProjectStatus() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [projectId, setProjectId] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'text-cosmic-cyan-400 bg-cosmic-cyan-400/20';
      case 'Completed': return 'text-green-400 bg-green-400/20';
      case 'On Hold': return 'text-yellow-400 bg-yellow-400/20';
      case 'Planning': return 'text-purple-400 bg-purple-400/20';
      default: return 'text-white/60 bg-white/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'In Progress': return <Play className="w-4 h-4" />;
      case 'Completed': return <CheckCircle className="w-4 h-4" />;
      case 'On Hold': return <Pause className="w-4 h-4" />;
      case 'Planning': return <Clock className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  // Sample projects for demonstration
  const sampleProjects = [
    {
      id: 'PW-2025-001',
      name: 'E-commerce Platform Development',
      client: 'TechStore Ltd',
      status: 'In Progress',
      progress: 75,
      startDate: '2025-01-15',
      estimatedCompletion: '2025-02-28',
      lastUpdate: '2025-01-28',
      description: 'Complete e-commerce solution with payment integration and admin dashboard'
    },
    {
      id: 'PW-2025-002',
      name: 'Mobile App Development',
      client: 'StartupXYZ',
      status: 'Planning',
      progress: 15,
      startDate: '2025-02-01',
      estimatedCompletion: '2025-04-15',
      lastUpdate: '2025-01-30',
      description: 'Cross-platform mobile application with AI integration'
    },
    {
      id: 'PW-2025-003',
      name: 'Website Redesign',
      client: 'Design Agency Pro',
      status: 'Completed',
      progress: 100,
      startDate: '2024-12-01',
      estimatedCompletion: '2025-01-15',
      lastUpdate: '2025-01-15',
      description: 'Modern responsive website with CMS integration'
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
              <div className="p-4 bg-gradient-to-r from-cosmic-cyan-400 to-cosmic-blue-500 rounded-full">
                <Clock className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              Project <span className="gradient-text-primary">Status</span> Tracker
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              Track your project's progress in real-time with detailed updates, milestones, and timeline information. 
              Stay informed every step of the way.
            </motion.p>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-8 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold mb-6 text-center">Check Your Project Status</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter your project ID (e.g., PW-2025-001)"
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-cosmic-pink-500 focus:bg-white/15 transition-all duration-300"
                  />
                </div>
                <button className="px-8 py-3 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-lg text-white font-semibold hover:scale-105 transform transition-all duration-300 flex items-center justify-center">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </button>
              </div>
              <p className="text-white/60 text-sm mt-4 text-center">
                Don't have your project ID? Contact us and we'll help you locate it.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sample Projects Section */}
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
                Recent <span className="gradient-text-primary">Projects</span>
              </h2>
              <p className="text-white/70">
                Here are some example projects to show how our tracking system works
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {sampleProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-white/60 font-mono">{project.id}</div>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2 ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      {project.status}
                    </div>
                  </div>

                  {/* Project Info */}
                  <h3 className="text-xl font-bold mb-2 gradient-text-primary">{project.name}</h3>
                  <div className="flex items-center text-white/70 text-sm mb-4">
                    <User className="w-4 h-4 mr-2" />
                    {project.client}
                  </div>
                  <p className="text-white/80 text-sm mb-6 leading-relaxed">{project.description}</p>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/70">Progress</span>
                      <span className="text-white font-semibold">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Timeline Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">Started:</span>
                      <span className="text-white/80">{project.startDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">Est. Completion:</span>
                      <span className="text-white/80">{project.estimatedCompletion}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">Last Update:</span>
                      <span className="text-white/80">{project.lastUpdate}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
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
                How Our <span className="gradient-text-primary">Tracking</span> Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-12 h-12 bg-cosmic-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h3 className="font-bold mb-2">Get Your ID</h3>
                  <p className="text-white/70 text-sm">Receive a unique project ID when your project begins</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-cosmic-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h3 className="font-bold mb-2">Track Progress</h3>
                  <p className="text-white/70 text-sm">Monitor real-time updates, milestones, and completion status</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-cosmic-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h3 className="font-bold mb-2">Stay Informed</h3>
                  <p className="text-white/70 text-sm">Get automatic notifications and detailed progress reports</p>
                </div>
              </div>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Start Your Project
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