/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37',
        'gold-light': '#E8C547',
        'gold-dark': '#B8942F',
        navy: '#1A2F5F',
        'navy-light': '#2D4A8C',
        'navy-dark': '#0F1A36',
        cream: '#F5F3F0',
        'cream-dark': '#EBE8E3',
        'warm-grey': '#7A7A7A',
        'light-grey': '#D3D3D3',
        'pale-grey': '#F9F8F7',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['2rem', { lineHeight: '2.5rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
      },
      spacing: {
        '128': '32rem',
      },
      boxShadow: {
        'luxe-sm': '0 1px 2px rgba(0, 0, 0, 0.08)',
        'luxe-md': '0 4px 12px rgba(0, 0, 0, 0.12)',
        'luxe-lg': '0 8px 24px rgba(0, 0, 0, 0.15)',
        'gold-sm': '0 2px 8px rgba(212, 175, 55, 0.15)',
        'gold-lg': '0 8px 24px rgba(212, 175, 55, 0.2)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #F5F3F0 100%)',
        'gradient-navy': 'linear-gradient(135deg, #1A2F5F 0%, #2D4A8C 100%)',
        'gradient-subtle': 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(26, 47, 95, 0.05) 100%)',
      },
      borderColor: {
        gold: '#D4AF37',
        navy: '#1A2F5F',
      },
    },
  },
  plugins: [],
};
