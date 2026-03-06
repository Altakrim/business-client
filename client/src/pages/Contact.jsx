import React, { useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import AOS from 'aos';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <>
      <Section full className="bg-gradient-subtle min-h-screen flex items-center">
        <div className="container-px max-w-4xl mx-auto text-center py-20">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6"
            data-aos="fade-up"
          >
            Get in <span className="text-gold">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-warm-grey mb-8" data-aos="fade-up" data-aos-delay="100">
            Have a project in mind? We'd love to hear about it. Reach out and let's create something amazing together.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-navy mb-8" data-aos="fade-up">
              Contact <span className="text-gold">Details</span>
            </h2>

            <div className="space-y-6">
              <div data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/8801835684626"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-gold-dark font-semibold"
                    >
                      (+88) 01835 684626
                    </a>
                    <p className="text-sm text-warm-grey mt-1">Usually replies within 1 hour</p>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="150">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy mb-1">Email</h3>
                    <a
                      href="mailto:hello@webdevpro.bd"
                      className="text-gold hover:text-gold-dark font-semibold break-all"
                    >
                      hello@webdevpro.bd
                    </a>
                    <p className="text-sm text-warm-grey mt-1">Response within 24 hours</p>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy mb-1">Location</h3>
                    <p className="text-warm-grey">Dhaka, Bangladesh</p>
                    <p className="text-sm text-warm-grey mt-1">Available for remote projects worldwide</p>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="250">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-warm-grey rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy mb-1">Business Hours</h3>
                    <p className="text-warm-grey">Monday - Friday</p>
                    <p className="text-warm-grey">9:00 AM - 6:00 PM (GMT+6)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2" data-aos="fade-up" data-aos-delay="100">
            <div className="card-luxury">
              <h2 className="text-2xl font-serif font-bold text-navy mb-6">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      <Section full className="bg-gradient-navy text-cream min-h-80 flex items-center">
        <div className="container-px max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4" data-aos="fade-up">
            Ready to Start Today?
          </h2>
          <p className="text-lg text-cream-dark mb-8" data-aos="fade-up" data-aos-delay="100">
            No long waiting times. Let's get your project moving.
          </p>
          <a
            href="https://wa.me/8801835684626"
            target="_blank"
            rel="noopener noreferrer"
            data-aos="fade-up"
            data-aos-delay="200"
            className="inline-flex items-center gap-2 btn-base bg-[#25D366] text-white hover:bg-[#20BA58] shadow-gold-lg text-lg"
          >
            <span>Message on WhatsApp</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </Section>
    </>
  );
};

export default Contact;
