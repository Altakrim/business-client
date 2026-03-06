import React, { useEffect } from 'react';
import { Clock, DollarSign, ArrowRight, CheckCircle } from 'lucide-react';
import AOS from 'aos';
import Section from '../components/Section';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const allServices = [
    {
      title: 'Web Design',
      icon: null,
      description: 'Custom, modern designs that engage your audience and reflect your brand identity.',
      deliveryTime: '2-3 weeks',
      price: 'Custom Quote',
    },
    {
      title: 'Portfolio Websites',
      icon: null,
      description: 'Showcase your work with stunning portfolio sites built for performance and beauty.',
      deliveryTime: '2-4 weeks',
      price: 'Custom Quote',
    },
    {
      title: 'E-Commerce Solutions',
      icon: null,
      description: 'Build your online store with secure payment integration and inventory management.',
      deliveryTime: '3-6 weeks',
      price: 'Custom Quote',
    },
    {
      title: 'Web Optimization',
      icon: null,
      description: 'Speed up, secure, and optimize your existing website for better performance.',
      deliveryTime: '1-2 weeks',
      price: 'Starting ৳5,000',
    },
    {
      title: 'Branding',
      icon: null,
      description: 'Complete branding packages including logos, guidelines, and visual identity.',
      deliveryTime: '2-3 weeks',
      price: 'Custom Quote',
    },
    {
      title: 'Website Maintenance',
      icon: null,
      description: 'Ongoing support, updates, and monitoring to keep your site running smoothly.',
      deliveryTime: 'Ongoing',
      price: 'From ৳3,000/month',
    },
  ];

  return (
    <>
      <Section full className="bg-gradient-subtle min-h-screen flex items-center">
        <div className="container-px max-w-4xl mx-auto text-center py-20">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6"
            data-aos="fade-up"
          >
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-warm-grey mb-8" data-aos="fade-up" data-aos-delay="100">
            Comprehensive web solutions designed to elevate your digital presence and drive business growth
          </p>
          <a
            href="https://wa.me/8801835684626"
            target="_blank"
            rel="noopener noreferrer"
            data-aos="fade-up"
            data-aos-delay="200"
            className="inline-flex items-center gap-2 btn-base bg-gold text-white hover:bg-gold-dark shadow-gold-lg"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, idx) => (
            <div key={idx} data-aos="fade-up" data-aos-delay={idx * 50}>
              <div className="card-luxury h-full flex flex-col">
                <h3 className="text-2xl font-serif font-bold text-navy mb-2">{service.title}</h3>
                <p className="text-warm-grey mb-4 flex-grow">{service.description}</p>

                <div className="space-y-2 mb-6 border-t border-cream-dark pt-4">
                  <div className="flex items-center gap-2 text-sm text-warm-grey">
                    <Clock size={16} className="text-gold" />
                    <span>{service.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-lg font-serif font-bold text-navy">
                    <DollarSign size={16} className="text-gold" />
                    <span>{service.price}</span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-auto inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all"
                >
                  <span>Get Quote</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-pale-grey">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
            Pricing
          </h2>
          <p className="text-lg text-warm-grey max-w-2xl mx-auto">
            No hidden fees. We provide detailed quotes based on your specific needs.
          </p>
        </div>

        <div className="max-w-2xl mx-auto card-luxury" data-aos="fade-up">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-cream-dark">
              <span className="text-navy font-semibold">Discovery Call (Free)</span>
              <span className="text-gold font-bold">$0</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-cream-dark">
              <span className="text-navy font-semibold">Project Quote</span>
              <span className="text-warm-grey">Custom</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-cream-dark">
              <span className="text-navy font-semibold">50% Deposit (Upon Agreement)</span>
              <span className="text-warm-grey">Flexible Payment</span>
            </div>
            <div className="flex justify-between items-center pt-4">
              <span className="text-navy font-semibold">Final Balance (Upon Completion)</span>
              <span className="text-warm-grey">Flexible Payment</span>
            </div>
          </div>
        </div>
      </Section>

      <Section full className="bg-gradient-navy text-cream min-h-80 flex items-center">
        <div className="container-px max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4" data-aos="fade-up">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-cream-dark mb-8" data-aos="fade-up" data-aos-delay="100">
            Let's discuss your needs and create something amazing together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
            <a
              href="https://wa.me/8801835684626"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-gold text-navy hover:bg-gold-light shadow-gold-lg"
            >
              Message on WhatsApp
            </a>
            <Link to="/contact" className="btn-base bg-white/10 border-2 border-cream hover:bg-cream hover:text-navy">
              Contact Form
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Services;
