import React, { useEffect } from 'react';
import { Award, Users, Zap, Heart } from 'lucide-react';
import AOS from 'aos';
import Section from '../components/Section';
import { Link } from 'react-router-dom';

const About = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <>
      <Section full className="bg-gradient-subtle min-h-screen flex items-center">
        <div className="container-px max-w-4xl mx-auto py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6">
                About <span className="text-gold">Web Dev Pro</span>
              </h1>
              <p className="text-lg text-warm-grey mb-6 leading-relaxed">
                We're a team of passionate designers and developers dedicated to creating stunning digital experiences that help businesses grow and succeed online.
              </p>
              <p className="text-lg text-warm-grey leading-relaxed">
                Since 2021, we've been transforming ideas into beautiful, functional websites that our clients love.
              </p>
            </div>
            <div data-aos="fade-left" className="hidden md:flex justify-center">
              <div className="w-80 h-80 bg-gradient-gold rounded-2xl shadow-luxe-lg flex items-center justify-center">
                <Users size={120} className="text-white opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div data-aos="fade-up">
            <h2 className="text-3xl font-serif font-bold text-navy mb-4">
              Our <span className="text-gold">Mission</span>
            </h2>
            <p className="text-lg text-warm-grey leading-relaxed">
              To create beautiful, functional websites that empower businesses to succeed in the digital world. We believe that great design isn't just about aesthetics—it's about creating meaningful experiences that connect with people and drive real results.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-3xl font-serif font-bold text-navy mb-4">
              Our <span className="text-gold">Values</span>
            </h2>
            <ul className="space-y-3 text-warm-grey">
              <li className="flex items-start gap-3">
                <Heart size={20} className="text-gold mt-1 flex-shrink-0" />
                <span><strong>Passion</strong> — We care deeply about our craft</span>
              </li>
              <li className="flex items-start gap-3">
                <Users size={20} className="text-gold mt-1 flex-shrink-0" />
                <span><strong>Collaboration</strong> — Your success is our success</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap size={20} className="text-gold mt-1 flex-shrink-0" />
                <span><strong>Excellence</strong> — We don't settle for good enough</span>
              </li>
              <li className="flex items-start gap-3">
                <Award size={20} className="text-gold mt-1 flex-shrink-0" />
                <span><strong>Integrity</strong> — Honest communication always</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-cream-dark">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
              Our <span className="text-gold">Expertise</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'React',
              'Next.js',
              'Tailwind CSS',
              'Node.js',
              'MongoDB',
              'PostgreSQL',
              'REST APIs',
              'GraphQL',
              'AWS',
              'Netlify',
              'Figma',
              'UI/UX Design',
              'SEO',
              'Performance',
              'Accessibility',
              'DevOps',
            ].map((skill, idx) => (
              <div
                key={idx}
                className="bg-pale-grey border border-cream-dark rounded-lg p-4 text-center hover:border-gold hover:shadow-gold-sm transition-all"
                data-aos="fade-up"
                data-aos-delay={idx * 30}
              >
                <p className="font-semibold text-navy">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-pale-grey">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '40+', label: 'Happy Clients' },
            { number: '3+', label: 'Years Experience' },
            { number: '98%', label: 'Satisfaction Rate' },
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
            Ready to Partner With Us?
          </h2>
          <p className="text-lg text-cream-dark mb-8" data-aos="fade-up" data-aos-delay="100">
            Let's discuss how we can help bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
            <a
              href="https://wa.me/8801835684626"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-gold text-navy hover:bg-gold-light shadow-gold-lg"
            >
              Start a Project
            </a>
            <Link to="/contact" className="btn-base bg-white/10 border-2 border-cream hover:bg-cream hover:text-navy">
              Get in Touch
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};

export default About;
