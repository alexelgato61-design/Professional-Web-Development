'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle, 
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    customService: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      // Prepare template params for EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service: formData.service === t('contact.form.service.others') ? formData.customService : formData.service,
        message: formData.message,
        to_email: 'Administracion@paguinasweb.com', // Your admin email
      };

      // Send email using EmailJS
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_pcyq1d5',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_z6hxe19',
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '3WDsY9TsNV6Ypabpy'
      );

      setSubmitStatus('success');
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        customService: '',
        message: ''
      });
      
      // Reset success message after 8 seconds
      setTimeout(() => setSubmitStatus('idle'), 8000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      // Reset error message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      titleKey: "contact.info.email.title",
      detailKey: "contact.info.email.detail",
      descriptionKey: "contact.info.email.description"
    },
    {
      icon: Phone,
      titleKey: "contact.info.phone.title",
      detailKey: "contact.info.phone.detail",
      descriptionKey: "contact.info.phone.description"
    },
    {
      icon: MapPin,
      titleKey: "contact.info.location.title",
      detailKey: "contact.info.location.detail",
      descriptionKey: "contact.info.location.description"
    },
    {
      icon: Clock,
      titleKey: "contact.info.response.title",
      detailKey: "contact.info.response.detail",
      descriptionKey: "contact.info.response.description"
    }
  ];

  const getServices = () => [
    t('contact.form.service.consulting'),
    t('contact.form.service.wordpress'),
    t('contact.form.service.payment'),
    t('contact.form.service.chatbot'),
    t('contact.form.service.saas'),
    t('contact.form.service.mobile'),
    t('contact.form.service.others')
  ];

  return (
    <section id="contact" className="py-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6">
            {t('contact.hero.title')} <span className="gradient-text-primary">{t('contact.hero.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            {t('contact.hero.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8 gradient-text-secondary">{t('contact.info.title')}</h3>
            <p className="text-white/70 mb-12 text-lg leading-relaxed">
              {t('contact.info.subtitle')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 hover:shadow-xl hover:shadow-white/10 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 p-3 rounded-xl flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-white mb-1">{t(info.titleKey)}</h4>
                      <p className="text-cosmic-cyan-400 font-medium mb-1 break-words text-sm sm:text-base">{t(info.detailKey)}</p>
                      <p className="text-white/60 text-sm">{t(info.descriptionKey)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-8 text-center lg:text-left"
            >
              <h4 className="text-xl font-bold text-white mb-4">{t('contact.whatsapp.title')}</h4>
              <a
                href="https://wa.me/34692627460?text=Hello%20Paguinas%20Web!%20I'm%20interested%20in%20your%20web%20development%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/40 group"
              >
                <div className="w-6 h-6 relative">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
                  </svg>
                </div>
                <span className="group-hover:translate-x-1 transition-transform duration-300">{t('contact.whatsapp.button')}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-3xl font-bold mb-8 gradient-text-primary">{t('contact.form.title')}</h3>
            
            {/* Success Message */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-600/20 border border-green-600/30 rounded-xl p-4 mb-6 flex items-center space-x-3"
              >
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-green-400 font-medium">
                  {t('contact.form.success')}
                </span>
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-600/20 border border-red-600/30 rounded-xl p-4 mb-6 flex items-center space-x-3"
              >
                <AlertCircle className="w-6 h-6 text-red-400" />
                <span className="text-red-400 font-medium">
                  {t('contact.form.error')}
                </span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    {t('contact.form.name.label')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300"
                    placeholder={t('contact.form.name.placeholder')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    {t('contact.form.email.label')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300"
                    placeholder={t('contact.form.email.placeholder')}
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  {t('contact.form.phone.label')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300"
                  placeholder={t('contact.form.phone.placeholder')}
                />
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="block text-white font-medium mb-2">
                  {t('contact.form.service.label')}
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="contact-dropdown w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300"
                >
                  <option value="">{t('contact.form.service.placeholder')}</option>
                  {getServices().map(service => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom Service Input - Shows when "Others" is selected */}
              {formData.service === t('contact.form.service.others') && (
                <div>
                  <label htmlFor="customService" className="block text-white font-medium mb-2">
                    {t('contact.form.customService.label')}
                  </label>
                  <input
                    type="text"
                    id="customService"
                    name="customService"
                    value={formData.customService}
                    onChange={handleInputChange}
                    required={formData.service === t('contact.form.service.others')}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300"
                    placeholder={t('contact.form.customService.placeholder')}
                  />
                </div>
              )}

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  {t('contact.form.message.label')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-cosmic-pink-500 focus:ring-2 focus:ring-cosmic-pink-500/20 focus:outline-none transition-all duration-300 resize-vertical"
                  placeholder={t('contact.form.message.placeholder')}
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-3 ${
                  isSubmitting 
                    ? 'bg-gray-600 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-cosmic-pink-500 to-cosmic-orange-500 hover:shadow-2xl hover:shadow-cosmic-pink-500/30'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{t('contact.form.submit.sending')}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    <span>{t('contact.form.submit.send')}</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}