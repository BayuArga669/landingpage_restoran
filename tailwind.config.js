// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // Tambahkan baris ini
  darkMode: 'class', 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#c9302c',
        'secondary': '#f4f4f4',
        'dark': '#1a1a1a',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Montserrat', 'sans-serif'],
      },
      // ... (konfigurasi gradien lainnya bisa tetap ada atau dihapus)
    },
  },
  plugins: [],
}