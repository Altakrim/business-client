import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-smooth ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-luxe-md border-b border-cream-dark'
          : 'bg-cream border-b border-cream-dark'
      }`}
    >
      <div className="container-px max-w-7xl mx-auto flex justify-between items-center h-16 md:h-20">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-serif font-bold text-navy hover:text-gold transition-colors"
        >
          <div className="w-10 h-10 bg-gold rounded-md flex items-center justify-center text-white font-bold">
            W
          </div>
          <span className="hidden sm:inline">Web Dev Pro</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              to={href}
              className="text-navy hover:text-gold transition-colors font-medium text-sm"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/8801835684626"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base bg-gold text-white hover:bg-gold-dark shadow-gold-sm hover:shadow-gold-lg"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-navy hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-cream-dark">
          <div className="container-px py-4 space-y-3">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                onClick={() => setIsOpen(false)}
                className="block text-navy hover:text-gold transition-colors font-medium py-2"
              >
                {label}
              </Link>
            ))}
            <a
              href="https://wa.me/8801835684626"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block btn-base bg-gold text-white hover:bg-gold-dark text-center mt-4"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
