import React from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-cream border-t border-gold/20">
      <div className="container-px max-w-7xl mx-auto">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-md flex items-center justify-center text-navy font-bold">
                W
              </div>
              <span className="font-serif text-lg font-bold text-gold">Web Dev Pro</span>
            </div>
            <p className="text-sm leading-relaxed text-cream-dark">
              Creating stunning digital experiences for businesses across Bangladesh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'Portfolio', href: '/portfolio' },
                { label: 'About', href: '/about' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="text-cream-dark hover:text-gold transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-bold text-gold mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                'Web Design',
                'Portfolio Sites',
                'Branding',
                'Maintenance',
              ].map((service) => (
                <li key={service} className="text-cream-dark text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-bold text-gold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-gold mt-1 flex-shrink-0" />
                <a
                  href="https://wa.me/8801835684626"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-dark hover:text-gold transition-colors text-sm"
                >
                  (+88) 01835 684626
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-gold mt-1 flex-shrink-0" />
                <a
                  href="mailto:hello@webdevpro.bd"
                  className="text-cream-dark hover:text-gold transition-colors text-sm break-all"
                >
                  hello@webdevpro.bd
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <span className="text-cream-dark text-sm">Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="py-6 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-cream-dark text-sm text-center md:text-left mb-4 md:mb-0">
            © {currentYear} Web Dev Pro. All rights reserved.
          </p>
          <div className="flex gap-4">
            {[
              { icon: Facebook, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Instagram, href: '#' },
            ].map(({ icon: Icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
