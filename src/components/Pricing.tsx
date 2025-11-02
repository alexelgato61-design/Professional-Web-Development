'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: "Starter",
    price: "2,999",
    description: "Perfect for small businesses",
    features: [
      "Basic website development",
      "Mobile responsive design",
      "Contact form integration",
      "Social media setup",
      "3 months support"
    ],
    popular: false,
    gradient: "from-gray-600 to-gray-500"
  },
  {
    name: "Professional",
    price: "7,999",
    description: "Most popular choice",
    features: [
      "Custom web application",
      "Mobile app development",
      "API integrations",
      "Database design",
      "SEO optimization",
      "6 months support",
      "Analytics dashboard"
    ],
    popular: true,
    gradient: "from-cosmic-pink-500 to-cosmic-orange-500"
  },
  {
    name: "Enterprise",
    price: "15,999",
    description: "For large organizations",
    features: [
      "Full-stack development",
      "AI/ML integrations",
      "Advanced chatbot systems",
      "Custom API development",
      "Cloud infrastructure",
      "DevOps & deployment",
      "12 months support",
      "Dedicated project manager"
    ],
    popular: false,
    gradient: "from-cosmic-purple-500 to-cosmic-blue-500"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6">
            Ready to <span className="gradient-text-primary">transform</span> your business?
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
            Choose the perfect development package for your project needs. All plans include ongoing support and maintenance.
          </p>
          
          {/* Pricing Toggle */}
          <div className="inline-flex items-center glass rounded-full p-2 mb-12">
            <button className="px-6 py-2 rounded-full text-white bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 font-medium">
              One-time Projects
            </button>
            <button className="px-6 py-2 text-white/70 font-medium">
              Monthly Retainer (Save 30%)
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: plan.popular ? 1.02 : 1.02 }}
              className={`glass rounded-3xl p-8 relative group transition-all duration-300 ${
                plan.popular 
                  ? 'ring-2 ring-cosmic-pink-500/50 shadow-2xl shadow-cosmic-pink-500/20 transform scale-105' 
                  : 'hover:shadow-xl hover:shadow-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/60 mb-8">{plan.description}</p>
                
                <div className="mb-8">
                  <span className="text-5xl font-black gradient-text-primary">${plan.price}</span>
                  <span className="text-white/60 ml-2">/project</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 rounded-full font-semibold text-white mb-8 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 hover:shadow-lg hover:shadow-cosmic-pink-500/30'
                      : 'border-2 border-white/20 hover:bg-white/10 hover:border-white/40'
                  }`}
                >
                  {plan.name === 'Starter' ? 'Get Quote' : 'Contact Sales'}
                </motion.button>

                <ul className="space-y-4 text-left">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.2) + (featureIndex * 0.1), duration: 0.4 }}
                      viewport={{ once: true }}
                      className="flex items-center text-white/80"
                    >
                      <Check className="text-cosmic-cyan-400 mr-3 w-5 h-5" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <h3 className="text-3xl font-bold mb-12">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "How long does development take?",
                answer: "Project timelines vary from 2-12 weeks depending on complexity. We provide detailed estimates during consultation."
              },
              {
                question: "Do you provide ongoing support?",
                answer: "Yes, all packages include support periods ranging from 3-12 months with optional extensions."
              },
              {
                question: "Can you work with existing systems?",
                answer: "Absolutely! We specialize in integrations and can enhance your current infrastructure."
              },
              {
                question: "Do you offer payment plans?",
                answer: "Yes, we offer flexible payment schedules with milestone-based payments for larger projects."
              }
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 text-left hover:scale-105 transition-all duration-300"
              >
                <h4 className="font-semibold text-white mb-3">{faq.question}</h4>
                <p className="text-white/70">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}