/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        star: {
          bg: '#0a0e1a',
          card: 'rgba(15, 23, 42, 0.6)',
          accent: '#38bdf8',
          muted: '#94a3b8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        nebula:
          'radial-gradient(ellipse at 20% 50%, rgba(56, 189, 248, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139, 92, 246, 0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(30, 58, 138, 0.2) 0%, transparent 60%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
