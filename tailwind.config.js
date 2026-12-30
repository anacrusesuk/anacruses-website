/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Anacruses brand colours (see Anacruses brand guide, December 2026)
        navy:  { DEFAULT: '#0C3C60', light: '#1B5578', dark: '#082B45' },
        teal:  { DEFAULT: '#9EE0E0', mid: '#4FB9BD', deep: '#17696F' },
        silver: { DEFAULT: '#A7B3B3' },
        ice:   { 50: '#EEF6F7', 100: '#DCEDEF', 200: '#BFDDE1' },
        // Accent switches by background: deep teal on light, pale teal on navy (app/globals.css)
        accent: { DEFAULT: 'var(--accent)', dark: 'var(--accent-dark)' },
        'on-accent': 'var(--on-accent)',
        slate: { DEFAULT: '#2C2C2C' },
        mist:  { DEFAULT: '#F5F8F9' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
