/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0b0f19',
          light: '#f7f8fb',
        },
        foreground: {
          DEFAULT: '#e6ecff',
          muted: '#a5b4fc',
          light: '#0b0f19',
        },
        primary: {
          DEFAULT: '#6366f1',
          foreground: '#ffffff',
        },
        accent: '#22d3ee',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};


