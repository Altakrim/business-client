import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Accordion = ({ items = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={index}
          className="border border-cream-dark rounded-lg overflow-hidden hover:border-gold transition-colors"
        >
          {/* Header */}
          <button
            onClick={() => toggleItem(index)}
            className="w-full px-5 md:px-6 py-4 flex items-center justify-between bg-white hover:bg-pale-grey transition-colors text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gold"
          >
            <h3 className="font-serif text-base md:text-lg font-bold text-navy pr-4">
              {item.question}
            </h3>
            <ChevronDown
              size={20}
              className={`text-gold flex-shrink-0 transition-transform duration-300 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Content */}
          {openIndex === index && (
            <div className="px-5 md:px-6 py-4 bg-pale-grey border-t border-cream-dark">
              <p className="text-warm-grey leading-relaxed">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
