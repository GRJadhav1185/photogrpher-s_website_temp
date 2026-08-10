/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0b0b0b',
          50: '#222225',
          100: '#1c1c1f',
          200: '#18181b',
          300: '#141416',
          400: '#101012',
          500: '#0b0b0b', // Base off-black
          600: '#080808',
          700: '#050505',
          800: '#030303',
          900: '#000000',
          950: '#060608',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7F0D5',
          200: '#EFE1AA',
          300: '#E6D17F',
          400: '#DFC255',
          500: '#D4AF37', // Metallic Champagne Gold
          600: '#C59E27',
          700: '#9E7E1C',
          800: '#755D13',
          900: '#4D3D0B',
          champagne: '#F3E5AB',
          metallic: '#D4AF37',
          brushed: '#DFBA73',
          soft: '#E8D49E',
          dark: '#9A7B1C',
        },
        champagne: {
          DEFAULT: '#F3E5AB',
          50: '#FDFCF7',
          100: '#FAF6EB',
          200: '#F5EDD5',
          300: '#EFE1B8',
          400: '#EAD79D',
          500: '#E2C889',
        },
        terracotta: {
          50: '#FCF9EE',
          100: '#F7F0D5',
          200: '#EFE1AA',
          300: '#E6D17F',
          400: '#DFC255',
          500: '#D4AF37', // Standardized to signature gold
          600: '#C59E27',
          700: '#9E7E1C',
          800: '#755D13',
          900: '#4D3D0B',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F5F1EB',
          200: '#EBE5DC',
          300: '#DDD5C7',
          400: '#C4B8A5',
          500: '#9E907B',
          600: '#7A6E5C',
          700: '#595042',
          800: '#3D362C',
          900: '#24201A',
        },
        charcoal: {
          50: '#FAFAFA',
          100: '#F4F4F5',
          200: '#E4E4E7',
          300: '#D4D4D8',
          400: '#A1A1AA',
          500: '#71717A',
          600: '#52525B',
          700: '#3F3F46',
          800: '#27272A',
          900: '#18181B',
          950: '#0F0F11',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Italiana"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        accent: ['"Syne"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.25em',
        'widest-xl': '0.35em',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite linear',
        'spin-slow': 'spin 20s linear infinite',
        'marquee': 'marquee 35s linear infinite',
        'beam': 'beam 8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.04)', opacity: '0.92' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212, 175, 55, 0.2)' },
          '50%': { boxShadow: '0 0 35px rgba(212, 175, 55, 0.55)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        beam: {
          '0%, 100%': { opacity: '0.2', transform: 'translateX(-20%) rotate(45deg)' },
          '50%': { opacity: '0.6', transform: 'translateX(120%) rotate(45deg)' },
        }
      }
    },
  },
  plugins: [],
}
