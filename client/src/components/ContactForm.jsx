import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'web-design',
    message: '',
  });

  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setStatus('error');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission (replace with actual backend call)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Here you would send to backend or email service
      console.log('Form submitted:', formData);

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'web-design',
        message: '',
      });

      // Reset status after 5 seconds
      setTimeout(() => setStatus(null), 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl mx-auto">
      {/* Status Messages */}
      {status === 'success' && (
        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-green-900">Message sent successfully!</p>
            <p className="text-sm text-green-800">We'll get back to you within 24 hours.</p>
          </div>
        </div>
      )}

      {status === 'error' && Object.keys(errors).length > 0 && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-red-900">Please fix the following errors:</p>
            <ul className="text-sm text-red-800 mt-1 list-disc list-inside">
              {Object.values(errors).map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
          Full Name *
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className={`w-full px-4 py-3 rounded-md border-2 bg-cream placeholder-warm-grey focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors ${
            errors.name ? 'border-red-500' : 'border-cream-dark'
          }`}
          disabled={isSubmitting}
        />
        {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={`w-full px-4 py-3 rounded-md border-2 bg-cream placeholder-warm-grey focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors ${
            errors.email ? 'border-red-500' : 'border-cream-dark'
          }`}
          disabled={isSubmitting}
        />
        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
      </div>

      {/* Phone Field */}
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(+88) 01..." 
          className="w-full px-4 py-3 rounded-md border-2 border-cream-dark bg-cream placeholder-warm-grey focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors disabled:opacity-50"
          disabled={isSubmitting}
        />
      </div>

      {/* Service Type */}
      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-navy mb-2">
          Service Type
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md border-2 border-cream-dark bg-cream text-navy focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors disabled:opacity-50"
          disabled={isSubmitting}
        >
          <option value="web-design">Web Design</option>
          <option value="portfolio">Portfolio Website</option>
          <option value="branding">Branding</option>
          <option value="maintenance">Website Maintenance</option>
          <option value="consultation">Consultation</option>
        </select>
      </div>

      {/* Message Field */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
          Your Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          rows={5}
          className={`w-full px-4 py-3 rounded-md border-2 bg-cream placeholder-warm-grey focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors resize-none ${
            errors.message ? 'border-red-500' : 'border-cream-dark'
          }`}
          disabled={isSubmitting}
        />
        {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 btn-base bg-gold text-white hover:bg-gold-dark shadow-gold-sm hover:shadow-gold-lg disabled:opacity-50 disabled:cursor-not-allowed flex-1"
        >
          <Send size={18} />
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
        <a
          href="https://wa.me/8801835684626"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center btn-base bg-[#25D366] text-white hover:bg-[#20BA58] shadow-gold-sm hover:shadow-gold-lg flex-1"
        >
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
};

export default ContactForm;
