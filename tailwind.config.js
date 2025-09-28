/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(210, 80%, 50%)',
          50: 'hsl(210, 80%, 95%)',
          100: 'hsl(210, 80%, 90%)',
          500: 'hsl(210, 80%, 50%)',
          600: 'hsl(210, 80%, 45%)',
          700: 'hsl(210, 80%, 40%)',
        },
        accent: {
          DEFAULT: 'hsl(16, 90%, 55%)',
          50: 'hsl(16, 90%, 95%)',
          100: 'hsl(16, 90%, 90%)',
          500: 'hsl(16, 90%, 55%)',
          600: 'hsl(16, 90%, 50%)',
        },
        surface: 'hsl(0, 0%, 100%)',
        muted: 'hsl(210, 30%, 60%)',
        background: 'hsl(210, 30%, 98%)',
        text: 'hsl(210, 30%, 20%)',
        dark: {
          bg: 'hsl(220, 30%, 8%)',
          surface: 'hsl(220, 30%, 12%)',
          border: 'hsl(220, 30%, 18%)',
          text: 'hsl(220, 30%, 90%)',
          muted: 'hsl(220, 30%, 60%)',
        }
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
    },
  },
  plugins: [],
}