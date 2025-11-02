'use client';

import { motion } from 'framer-motion';
import { Code, Zap, Sparkles, Rocket, Heart, Star } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomIcon from '@/components/CustomIcon';

export default function CustomDevelopment() {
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
              <div className="relative">
                <Code className="w-20 h-20 text-cosmic-cyan-400" />
                <Sparkles className="w-8 h-8 text-cosmic-pink-500 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6"
            >
              Custom <span className="gradient-text-primary">Development</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 mb-12 leading-relaxed"
            >
              We don't just code - we craft digital magic! Every line of code is written with love, 
              creativity, and a sprinkle of innovation to bring your wildest ideas to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Heart className="w-5 h-5 mr-2" />
                Let's Build Something Amazing
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 glass rounded-full text-white font-bold hover:scale-105 transform transition-all duration-300"
              >
                <Star className="w-5 h-5 mr-2" />
                See Our Magic in Action
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Why Our <span className="gradient-text-primary">Custom Code</span> Rocks
              </h2>
              <p className="text-xl text-white/70">
                We're not your average developers - we're digital artists who happen to speak fluent code!
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  iconName: "041-app",
                  title: "Lightning Fast",
                  description: "Our code runs faster than a caffeinated cheetah! Optimized for speed and performance.",
                  color: "from-yellow-400 to-orange-500"
                },
                {
                  iconName: "043-success",
                  title: "Future-Proof",
                  description: "Built with tomorrow's tech today! Your app will stay fresh longer than your favorite memes.",
                  color: "from-blue-400 to-purple-500"
                },
                {
                  iconName: "022-like",
                  title: "Made with Love",
                  description: "Every pixel, every function, every semicolon - crafted with passion and attention to detail.",
                  color: "from-pink-400 to-red-500"
                },
                {
                  iconName: "018-innovation",
                  title: "Pixel Perfect",
                  description: "Designs so clean, even Marie Kondo would approve! Beautiful interfaces that spark joy.",
                  color: "from-purple-400 to-pink-500"
                },
                {
                  iconName: "004-certificate",
                  title: "Award-Worthy",
                  description: "Code quality so good, it deserves its own red carpet moment! Clean, documented, and scalable.",
                  color: "from-green-400 to-blue-500"
                },
                {
                  iconName: "030-programming",
                  title: "Tech Wizardry",
                  description: "We speak fluent JavaScript, Python, React, and even ancient PHP (when needed)!",
                  color: "from-cyan-400 to-blue-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-2xl p-8 text-center group cursor-pointer"
                >
                  <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                    <CustomIcon name={feature.iconName} className="w-16 h-16 brightness-0 invert" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 gradient-text-primary">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Our <span className="gradient-text-primary">Magic Process</span>
              </h2>
              <p className="text-xl text-white/70">
                From "I have an idea" to "OMG this is amazing!" - here's how we make it happen!
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "Dream It Up",
                  description: "Share your wildest ideas with us! No concept is too crazy - we love a good challenge."
                },
                {
                  step: "2",
                  title: "Plan the Magic",
                  description: "We map out every detail, create blueprints, and plan the perfect user experience."
                },
                {
                  step: "3",
                  title: "Code with Love",
                  description: "Our developers work their magic, writing clean, efficient, and scalable code."
                },
                {
                  step: "4",
                  title: "Polish & Perfect",
                  description: "Testing, tweaking, and perfecting until everything works like a dream."
                },
                {
                  step: "5",
                  title: "Launch & Celebrate",
                  description: "Your custom solution goes live, and we celebrate your success together!"
                }
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-6 glass rounded-2xl p-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-black text-white">{process.step}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 gradient-text-primary">{process.title}</h3>
                    <p className="text-white/70">{process.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Ready to Create <span className="gradient-text-primary">Something Epic</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8">
                Let's turn your idea into a digital masterpiece that'll make your competitors go "Wait, how did they do that?!"
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 rounded-full text-white font-bold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-cosmic-pink-500/25"
              >
                <Rocket className="w-6 h-6 mr-3" />
                Start Your Custom Project
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}