import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'btn-base font-semibold transition-smooth duration-300 focus:outline-none';

  const variants = {
    primary: 'bg-gold text-white hover:bg-gold-dark shadow-gold-sm hover:shadow-gold-lg',
    secondary:
      'bg-transparent text-gold border-2 border-gold hover:bg-gold hover:text-white shadow-none hover:shadow-gold-sm',
    dark: 'bg-navy text-cream hover:bg-navy-dark shadow-luxe-md hover:shadow-luxe-lg',
    outline:
      'bg-transparent text-navy border-2 border-navy hover:bg-navy hover:text-cream',
    whatsapp:
      'bg-[#25D366] text-white hover:bg-[#20BA58] shadow-gold-sm hover:shadow-gold-lg',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${
        sizes[size] || sizes.md
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
