import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, deliveryTime, price, cta = true }) => {
  return (
    <div className="card-luxury group hover:border-gold hover:scale-105">
      <div className="flex items-start justify-between mb-4">
        {Icon && (
          <div className="w-12 h-12 bg-gradient-subtle rounded-lg flex items-center justify-center text-gold">
            <Icon size={24} />
          </div>
        )}
      </div>

      <h3 className="text-xl font-serif font-bold text-navy mb-2">{title}</h3>
      <p className="text-warm-grey text-sm md:text-base mb-4 line-clamp-3">{description}</p>

      {deliveryTime && (
        <div className="flex items-center gap-2 text-sm text-warm-grey mb-4">
          <Clock size={16} className="text-gold" />
          <span>{deliveryTime}</span>
        </div>
      )}

      {price && (
        <p className="text-lg font-serif font-bold text-navy mb-4">
          {price}
        </p>
      )}

      {cta && (
        <div className="flex items-center gap-2 text-gold font-semibold mt-6 group-hover:gap-3 transition-all">
          <span>Learn More</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
