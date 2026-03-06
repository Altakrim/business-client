import React from 'react';

const Section = ({ id = '', children, className = '', full = false }) => {
  return (
    <section
      id={id}
      className={`${full ? 'w-full' : 'container-px max-w-7xl mx-auto'} section-py ${className}`}
    >
      {children}
    </section>
  );
};

export default Section;
