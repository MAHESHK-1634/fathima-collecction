/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDF3EA',
        peach: '#F6DCC6',
        terracotta: {
          DEFAULT: '#D2622A',
          dark: '#B64F1D',
          light: '#E37C48',
        },
        gold: {
          DEFAULT: '#E8A317',
          soft: '#F4C762',
        },
        brown: {
          DEFAULT: '#7A4A22',
          deep: '#4D2C12',
          light: '#9B683B',
        },
        charcoal: {
          DEFAULT: '#1C1C1C',
          soft: '#2E2A27',
        },
        borderSoft: '#EFE2D5',
        success: '#2E9E5B',
        error: '#D64545',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      borderRadius: {
        card: '20px',
        hero: '28px',
        banner: '24px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(122, 74, 34, 0.07)',
        card: '0 4px 20px rgba(28, 28, 28, 0.05)',
        elevated: '0 16px 40px rgba(77, 44, 18, 0.14)',
      },
    },
  },
  plugins: [],
};
