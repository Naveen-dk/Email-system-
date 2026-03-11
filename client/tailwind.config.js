/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8fafd',
        surface: '#ffffff',
        primary: '#0b57d0',
        onPrimary: '#ffffff',
        secondary: '#c2e7ff',
        onSecondary: '#001d35',
        surfaceVariant: '#e1e3e1',
        onSurfaceVariant: '#444746',
        error: '#b3261e',
      },
      fontFamily: {
        sans: ['"Google Sans"', 'Roboto', '"Helvetica Neue"', 'sans-serif'],
      },
      transitionTimingFunction: {
        'in-out-back': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      }
    },
  },
  plugins: [],
}
