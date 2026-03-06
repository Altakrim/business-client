import React from 'react';
import { ExternalLink } from 'lucide-react';

const PortfolioCard = ({ image, title, description, tools, link = '#' }) => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden border border-cream-dark shadow-luxe-md hover:shadow-luxe-lg transition-smooth duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-subtle h-48 md:h-56">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-gold font-serif font-bold">
            {title.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-gold-dark transition-colors"
          >
            <ExternalLink size={16} />
            View Project
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <h3 className="font-serif text-lg font-bold text-navy mb-2 group-hover:text-gold transition-colors">
          {title}
        </h3>
        <p className="text-sm text-warm-grey mb-3 line-clamp-2">{description}</p>

        {/* Tools */}
        {tools && tools.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tools.map((tool, idx) => (
              <span
                key={idx}
                className="inline-block px-2 py-1 bg-gradient-subtle text-gold text-xs font-semibold rounded"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioCard;
