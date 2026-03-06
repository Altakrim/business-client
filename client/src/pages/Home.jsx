import React, { useEffect } from 'react';
import { ArrowRight, Zap, Palette, TrendingUp, Award, Users, Code } from 'lucide-react';
import AOS from 'aos';
import Button from '../components/Button';
import Section from '../components/Section';
import ServiceCard from '../components/ServiceCard';
import PortfolioCard from '../components/PortfolioCard';
import Accordion from '../components/Accordion';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const services = [
    {
      icon: Palette,
      title: 'Web Design',
      description: 'Custom, modern designs that engage your audience and reflect your brand identity.',
      deliveryTime: '2-3 weeks',
      price: 'Custom Quote',
    },
    {
      icon: Code,
      title: 'Portfolio Websites',
      description: 'Showcase your work with stunning portfolio sites built for performance and beauty.',
      deliveryTime: '2-4 weeks',
      price: 'Custom Quote',
    },
    {
      icon: Zap,
      title: 'Web Optimization',
      description: 'Speed up, secure, and optimize your existing website for better performance.',
      deliveryTime: '1-2 weeks',
      price: 'Starting ৳5,000',
    },
    {
      icon: TrendingUp,
      title: 'Branding',
      description: 'Complete branding packages including logos, guidelines, and visual identity.',
      deliveryTime: '2-3 weeks',
      price: 'Custom Quote',
    },
  ];

  const portfolioItems = [
    {
      image: null,
      title: 'E-Commerce Platform',
      description: 'Responsive shopping experience with modern UI/UX',
      tools: ['React', 'Tailwind', 'Payment Integration'],
      link: '#',
    },
    {
      image: null,
      title: 'Designer Portfolio',
      description: 'Stunning portfolio showcasing creative work',
      tools: ['React', 'Framer Motion', 'Responsive'],
      link: '#',
    },
    {
      image: null,
      title: 'Corporate Website',
      description: 'Professional site for enterprise client',
      tools: ['Next.js', 'TypeScript', 'CMS Integration'],
      link: '#',
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We understand your vision, goals, and audience through in-depth consultation.',
    },
    {
      number: '02',
      title: 'Design',
      description: 'Creating beautiful, functional wireframes and high-fidelity designs.',
    },
    {
      number: '03',
      title: 'Development',
      description: 'Building with modern technologies, performance, and accessibility in mind.',
    },
    {
      number: '04',
      title: 'Launch & Support',
      description: 'Deploy with confidence and ongoing support to ensure success.',
    },
  ];

  const faqItems = [
    {
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary based on scope and complexity. Simple portfolio sites take 2-3 weeks, while custom web applications may take 4-8 weeks. We provide detailed timelines during the discovery phase.',
    },
    {
      question: 'Do you provide website maintenance after launch?',
      answer:
        'Yes! We offer flexible maintenance packages including updates, backups, security monitoring, and performance optimization. This ensures your website stays fresh and secure.',
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer:
        'Absolutely. All our projects are built mobile-first with responsive design. We test across all devices to ensure perfect functionality on phones, tablets, and desktops.',
    },
    {
      question: 'Can you help with SEO?',
      answer:
        'Yes, we implement technical SEO best practices including proper meta tags, structured data, image optimization, and fast loading speeds to help your site rank better.',
    },
    {
      question: 'What if I need revisions after launch?',
      answer:
        'We include revision rounds during the design and development phases. After launch, changes can be made through our support and maintenance packages.',
    },
  ];

  return (
    <div>
      <Section full className="bg-gradient-subtle min-h-screen flex items-center">
        <div className="container-px max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-up" className="py-12 md:py-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-tight mb-6">
              Stand Out Online with
              <span className="text-gold"> Stunning Web Design</span>
            </h1>
            <p className="text-lg text-warm-grey mb-8 leading-relaxed">
              We create modern, beautiful websites that engage your audience and grow your business.From portfolios to e-commerce, we've got your digital presence covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/8801835684626"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base bg-gold text-white hover:bg-gold-dark shadow-gold-sm hover:shadow-gold-lg flex items-center justify-center gap-2"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowRight size={18} />
              </a>
              <Link
                to="/contact"
                className="btn-base bg-white text-navy border-2 border-navy hover:bg-navy hover:text-cream shadow-luxe-md hover:shadow-luxe-lg flex items-center justify-center gap-2"
              >
                <span>Schedule a Call</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { number: '50+', label: 'Projects Completed' },
                { number: '98%', label: 'Client Satisfaction' },
                { number: '3+', label: 'Years Experience' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <p className="text-2xl md:text-3xl font-serif font-bold text-navy">{stat.number}</p>
                  <p className="text-sm text-warm-grey">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-aos="fade-left" className="hidden md:flex justify-center items-center h-96 md:h-auto">
            <div className="w-80 h-80 bg-gradient-gold rounded-2xl shadow-luxe-lg flex items-center justify-center">
              <Code size={120} className="text-white opacity-80" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="services" className="bg-white">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="text-lg text-warm-grey max-w-2xl mx-auto">
            Comprehensive web solutions tailored to your unique business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12" data-aos="fade-up">
          <Link to="/services" className="inline-flex items-center gap-2 text-gold font-semibold text-lg hover:gap-3 transition-all">
            <span>View All Services</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </Section>

      <Section className="bg-pale-grey">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
            Our <span className="text-gold">Process</span>
          </h2>
          <p className="text-lg text-warm-grey max-w-2xl mx-auto">
            From idea to launch, we follow a proven methodology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {processSteps.map((step, idx) => (
            <div key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-white font-serif text-2xl font-bold mb-4 shadow-gold-lg">
                  {step.number}
                </div>
                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-20 w-12 h-0.5 bg-gold"></div>
                )}
              </div>
              <h3 className="font-serif text-xl font-bold text-navy mb-2">{step.title}</h3>
              <p className="text-warm-grey text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white" id="portfolio">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
            Featured <span className="text-gold">Portfolio</span>
          </h2>
          <p className="text-lg text-warm-grey max-w-2xl mx-auto">
            Recent projects that showcase our design and development expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {portfolioItems.map((item, idx) => (
            <div key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>

        <div className="text-center" data-aos="fade-up">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-gold font-semibold text-lg hover:gap-3 transition-all">
            <span>View Full Portfolio</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </Section>

      <Section className="bg-pale-grey">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">
              Why Choose <span className="text-gold">Web Dev Pro</span>
            </h2>
            <ul className="space-y-4">
              {[
                {
                  icon: Award,
                  title: 'Expert Team',
                  description: 'Experienced designers and developers dedicated to excellence',
                },
                {
                  icon: Zap,
                  title: 'Fast Turnaround',
                  description: 'Efficient workflows without compromising quality',
                },
                {
                  icon: Users,
                  title: 'Client-Focused',
                  description: 'Your success is our success—responsive support throughout',
                },
                {
                  icon: TrendingUp,
                  title: 'Performance Driven',
                  description: 'SEO-optimized, fast-loading sites that convert visitors',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4" data-aos="fade-up" data-aos-delay={idx * 50}>
                  <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center text-white flex-shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-navy">{item.title}</h3>
                    <p className="text-warm-grey text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </ul>
          </div>

          <div data-aos="fade-left" className="hidden md:flex justify-center">
            <div className="w-80 h-80 bg-gradient-navy rounded-2xl shadow-luxe-lg flex items-center justify-center">
              <Users size={120} className="text-gold opacity-80" />
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white" id="faq">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
          <p className="text-lg text-warm-grey max-w-2xl mx-auto">
            Answers to common questions about our services
          </p>
        </div>

        <div className="max-w-3xl mx-auto" data-aos="fade-up">
          <Accordion items={faqItems} />
        </div>
      </Section>

      <Section
        full
        className="bg-gradient-navy text-cream min-h-96 flex items-center justify-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.3) 0%, transparent 50%)',
          }}
        ></div>

        <div className="container-px max-w-3xl mx-auto text-center relative z-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Ready to Elevate Your Online Presence?
          </h2>
          <p className="text-lg text-cream-dark mb-8 leading-relaxed">
            Let's create something amazing together. Start your project today with a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/8801835684626"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-gold text-navy hover:bg-gold-light shadow-gold-lg hover:shadow-gold-lg flex items-center justify-center gap-2"
            >
              <span>Chat on WhatsApp</span>
              <ArrowRight size={18} />
            </a>
            <Link
              to="/contact"
              className="btn-base bg-white/10 text-cream border-2 border-cream hover:bg-white hover:text-navy flex items-center justify-center gap-2"
            >
              <span>Get a Free Quote</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
