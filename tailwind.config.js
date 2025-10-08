/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef7f0',
          100: '#fdeee0',
          200: '#fbd9c1',
          300: '#f8c4a2',
          400: '#f5af83',
          500: '#F37021', // Primær oransje
          600: '#C65017', // Mørk oransje / aksent
          700: '#a03d12',
          800: '#7a2e0e',
          900: '#541f0a',
        },
        gray: {
          50: '#F2F2F2', // Lys bakgrunnsgrå
          100: '#e5e5e5',
          200: '#cccccc',
          300: '#b3b3b3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4d4d4d',
          800: '#333333', // Mørk grå / tekst
          900: '#1a1a1a',
        }
      }
    },
  },
  plugins: [],
}
