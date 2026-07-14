/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        ink: '#14181F',
        muted: '#6B7280',
        line: '#E4E2DB',
        primary: {
          DEFAULT: '#2F6F4F', // verde-dado: métricas, tags de sucesso, accent principal
          light: '#EAF2ED',
        },
        accent: {
          DEFAULT: '#3B5BDB', // azul: links, CTAs interativos
          light: '#EBEFFC',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
