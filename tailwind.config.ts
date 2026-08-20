import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand — derived from the official Nasrullah Enterprises logo
        brand: {
          navy: '#001A33',        // logo wordmark / B2B block
          navyDeep: '#001124',
          navyLight: '#0A2B4D',
          green: '#228B22',       // logo "E" accent / divider
          lime: '#76B947',        // logo highlight
          limeBright: '#A3E635',
          chrome: '#C0C0C0',      // logo metallic ring
          steel: '#4F4F4F',
        },
        // Store environment — derived from the showroom image
        store: {
          blue: '#3366FF',        // racking / electric blue
          blueDeep: '#1B3FBF',
          indigo: '#1A1A4D',      // ambient shadow wash
          indigoDeep: '#101030',
          glow: '#00FF66',        // HUD inventory badges
          gold: '#FFD700',        // HUD zone badges
        },
        dark: {
          950: '#060A14',
          900: '#0A0E1C',
          850: '#0E1526',
          800: '#121A2E',
          700: '#1A2440',
          600: '#223052',
        },
        accent: {
          gold: '#d4a574',
          copper: '#b87333',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #001A33 0%, #0A2B4D 45%, #228B22 120%)',
        'store-gradient': 'linear-gradient(160deg, #0A0E1C 0%, #121A2E 40%, #1A1A4D 100%)',
        'cta-gradient': 'linear-gradient(120deg, #228B22 0%, #3366FF 100%)',
      },
      boxShadow: {
        'glow-green': '0 0 24px rgba(0, 255, 102, 0.25)',
        'glow-blue': '0 0 32px rgba(51, 102, 255, 0.3)',
        'glow-lime': '0 0 20px rgba(118, 185, 71, 0.35)',
        card: '0 10px 40px -12px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'glow-breathe': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-line': 'scan-line 9s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'glow-breathe': 'glow-breathe 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
