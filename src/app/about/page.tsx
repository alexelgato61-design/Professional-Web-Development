'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import About from '../../components/About';
import StructuredData from '@/components/StructuredData';

export default function AboutPage() {
  return (
    <>
      <StructuredData pageKey="about" />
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
          <About />
          <Footer />
        </div>
      </div>
    </>
  );
}