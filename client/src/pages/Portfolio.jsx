import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import AOS from 'aos';
import Section from '../components/Section';
import PortfolioCard from '../components/PortfolioCard';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    AOS.refresh();
  }, [filter]);

  const portfolioProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'ecommerce',
      description: 'Modern shopping experience with secure checkout and inventory management',
      tools: ['React', 'Tailwind CSS', 'Stripe'],
      image: null,
      link: '#',
    },
    {
      id: 2,
      title: 'Designer Portfolio',
      category: 'portfolio',
      description: 'Stunning visual portfolio showcasing creative work and case studies',
      tools: ['React', 'Framer Motion', 'Responsive Design'],
      image: null,
      link: '#',
    },
    {
      id: 3,
      title: 'Corporate Website',
      category: 'corporate',
      description: 'Professional corporate site with CMS and analytics integration',
      tools: ['Next.js', 'TypeScript', 'Headless CMS'],
      image: null,
      link: '#',
    },
    {
      id: 4,
      title: 'Photography Showcase',
      category: 'portfolio',
      description: 'High-performance gallery with lazy loading and image optimization',
      tools: ['React', 'Image Optimization', 'SEO'],
      image: null,
      link: '#',
    },
    {
      id: 5,
      title: 'SaaS Application',
      category: 'saas',
      description: 'Feature-rich SaaS platform with user authentication and dashboards',
      tools: ['React', 'Node.js', 'MongoDB', 'Auth0'],
      image: null,
      link: '#',
    },
    {
      id: 6,
      title: 'Brand Identity System',
      category: 'branding',
      description: 'Complete branding package with logo, guidelines, and visual system',
      tools: ['Brand Design', 'Typography', 'Color System'],
      image: null,
      link: '#',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'saas', label: 'SaaS' },
    { id: 'branding', label: 'Branding' },
  ];

  const filteredProjects =
    filter === 'all' ? portfolioProjects : portfolioProjects.filter((p) => p.category === filter);

  return (
    <>
      <Section full className="bg-gradient-subtle min-h-screen flex items-center">
        <div className="container-px max-w-4xl mx-auto text-center py-20">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6"
            data-aos="fade-up"
          >
            Our <span className="text-gold">Portfolio</span>
          </h1>
          <p className="text-lg md:text-xl text-warm-grey mb-8" data-aos="fade-up" data-aos-delay="100">
            A selection of recent projects showcasing our design and development expertise
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="flex flex-wrap gap-3 justify-center mb-12" data-aos="fade-up">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 rounded-full font-semibold transition-all text-sm md:text-base ${
                filter === cat.id
                  ? 'bg-gold text-white shadow-gold-lg'
                  : 'bg-pale-grey text-navy hover:bg-cream-dark border border-cream-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={project.id} data-aos="fade-up" data-aos-delay={idx * 50}>
              <PortfolioCard
                title={project.title}
                description={project.description}
                tools={project.tools}
                image={project.image}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-pale-grey">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '98%', label: 'Client Satisfaction' },
            { number: '3+', label: 'Years in Business' },
            { number: '24/7', label: 'Support Available' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center" data-aos="fade-up" data-aos-delay={idx * 100}>
              <p className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2">{stat.number}</p>
              <p className="text-warm-grey font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section full className="bg-gradient-navy text-cream min-h-80 flex items-center">
        <div className="container-px max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4" data-aos="fade-up">
            Let's Create Your Next Project
          </h2>
          <p className="text-lg text-cream-dark mb-8" data-aos="fade-up" data-aos-delay="100">
            Ready to see your vision come to life? Let's work together to create something exceptional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
            <a
              href="https://wa.me/8801835684626"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-gold text-navy hover:bg-gold-light shadow-gold-lg"
            >
              Start a Conversation
            </a>
            <Link to="/contact" className="btn-base bg-white/10 border-2 border-cream hover:bg-cream hover:text-navy">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Portfolio;
