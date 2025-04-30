/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          neon: '#00D4FF',
          light: '#8B85FF',
        },
        secondary: {
          DEFAULT: '#FF6584',
          light: '#FF8B9E',
        },
        dark: {
          DEFAULT: '#1A1A1A',
          deeper: '#0A0A0A',
        },
        accent: {
          purple: '#8B5CF6',
        },
        'text-secondary': '#666666',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C63FF, #00D4FF)',
        'gradient-primary-soft': 'linear-gradient(135deg, rgba(108,99,255,0.9) 0%, rgba(0,212,255,0.9) 100%)',
        'gradient-primary-reverse': 'linear-gradient(-135deg, #6C63FF 0%, #7E77FF 35%, #4A8FFF 70%, #00D4FF 100%)',
        'gradient-dark': 'linear-gradient(135deg, #2D2B55 0%, #1E1E2E 100%)',
        'gradient-glow': 'radial-gradient(circle at center, rgba(108, 99, 255, 0.1), transparent)',
        'gradient-purple': 'linear-gradient(135deg, #8B5CF6, #6C63FF)',
        'gradient-blue': 'linear-gradient(135deg, #00D4FF 0%, #4A8FFF 50%, #0099FF 100%)',
        'gradient-text': 'linear-gradient(90deg, #6C63FF 0%, #4A8FFF 50%, #00D4FF 100%)',
        'gradient-border': 'linear-gradient(90deg, #6C63FF 0%, #4A8FFF 50%, #00D4FF 100%)',
      },
      boxShadow: {
        neon: '0 0 10px rgba(108, 99, 255, 0.5)',
        'neon-strong': '0 0 20px rgba(108, 99, 255, 0.7)',
        'neon-blue': '0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)',
        'neon-text': '0 0 10px rgba(108,99,255,0.5)',
        'neon-purple': '0 0 25px rgba(108,99,255,0.3), 0 0 50px rgba(108,99,255,0.1)',
        'neon-button': '0 4px 20px rgba(108,99,255,0.5), 0 0 30px rgba(0,212,255,0.3)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-strong': 'glowStrong 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(108,99,255,0.3), 0 0 40px rgba(108,99,255,0.1)' },
          '50%': { opacity: 0.8, boxShadow: '0 0 30px rgba(108,99,255,0.5), 0 0 60px rgba(108,99,255,0.2)' },
        },
        glowStrong: {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 25px rgba(108,99,255,0.5), 0 0 50px rgba(108,99,255,0.2)' },
          '50%': { opacity: 0.8, boxShadow: '0 0 35px rgba(108,99,255,0.7), 0 0 70px rgba(108,99,255,0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
} 