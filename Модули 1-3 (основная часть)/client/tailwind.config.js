/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'shadow-card',
    {
      pattern: /banquet-(gold|peach|cream|red|green|ink|muted)/,
    },
  ],
  theme: {
    extend: {
      colors: {
        banquet: {
          gold: '#A67C52',
          peach: '#E5D4C0',
          cream: '#F4EFE6',
          red: '#8B3A4A',
          green: '#4A6B5D',
          ink: '#3D3229',
          muted: '#6B7F76',
        },
        primary: {
          50: '#F4EFE6',
          100: '#E5D4C0',
          200: '#D4C4B0',
          300: '#A67C52',
          400: '#A67C52',
          500: '#8B3A4A',
          600: '#8B3A4A',
          700: '#6E2E3B',
          800: '#4A6B5D',
          900: '#3A5549',
        }
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px rgba(139, 58, 74, 0.1)',
        soft: '0 2px 12px rgba(61, 50, 41, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
