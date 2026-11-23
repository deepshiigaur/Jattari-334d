/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#1E3A8A',
          deep: '#0B1F4B',
          light: '#3B82F6',
        },
        gold: {
          DEFAULT: '#D4AF37',
          bright: '#F5C542',
          dark: '#B8860B',
        },
        maroon: {
          DEFAULT: '#800000',
          deep: '#5B0F1A',
        },
        cream: '#FFF8E7',
        charcoal: '#1F2937',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5C542, #B8860B)',
        'royal-gradient': 'linear-gradient(135deg, #1E3A8A, #0B1F4B)',
        'maroon-gradient': 'linear-gradient(135deg, #800000, #5B0F1A)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212,175,55,0.35)',
        'gold-sm': '0 0 12px rgba(212,175,55,0.25)',
        'royal': '0 10px 40px rgba(11,31,75,0.25)',
        'card': '0 8px 30px rgba(0,0,0,0.08)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'aurora': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(30px,-20px) scale(1.1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        aurora: 'aurora 12s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
