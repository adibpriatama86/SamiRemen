/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ─── Primary brand: warm Terracotta ───────────────────────
        brand: {
          50: '#fef5f2',
          100: '#fde8e2',
          200: '#fccfc4',
          300: '#f9a894',
          400: '#f47358',
          500: '#eb4f2c',
          600: '#d4431e', // ← main CTA
          700: '#b23417',
          800: '#932c14',
          900: '#7a2815',
          950: '#421108',
        },
        // ─── Background + surface ─────────────────────────────────
        warm: {
          50: '#f7efe5', // ← page background
          100: '#efe0cc',
          200: '#dfc9ae',
          300: '#ccad8c',
          400: '#b88d66',
          500: '#a47650',
          600: '#8c6141',
          700: '#744e35',
          800: '#5f402e',
          900: '#4e3527',
        },
        // ─── Neutrals (for text, borders, subtle surfaces) ───────
        ink: {
          50: '#f9f7f6',
          100: '#f1edeb',
          200: '#e3dad6',
          300: '#cdc0b9',
          400: '#b09fa5', // muted text
          500: '#8c7d7a',
          600: '#736564',
          700: '#5e5252',
          800: '#4e4444',
          900: '#3d3333', // body text
          950: '#221b1b',
        },

        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // main blue
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      backgroundColor: {
        page: '#f7efe5',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      // ─── Flat design shadows — very subtle ───────────────────────
      boxShadow: {
        'flat': 'none',
        'soft': '0 1px 4px 0 rgba(0,0,0,0.06)',
        'soft-md': '0 2px 8px 0 rgba(0,0,0,0.08)',
        'nav': '0 1px 0 0 #e3dad6',
      },
      borderColor: {
        DEFAULT: '#e3dad6',
      },
      animation: {
        'slide-in-right': 'slideInRight 0.3s cubic-bezier(0.16,1,0.3,1)',
        'slide-in-up': 'slideInUp 0.28s cubic-bezier(0.16,1,0.3,1)',
        'fade-in': 'fadeIn 0.18s ease-out',
        'toast-in': 'toastIn 0.3s cubic-bezier(0.16,1,0.3,1)',
        'toast-out': 'toastOut 0.25s ease-in forwards',
        'bounce-subtle': 'bounceSubtle 0.35s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        toastIn: {
          from: { transform: 'translateY(100%) scale(0.96)', opacity: '0' },
          to: { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        toastOut: {
          from: { transform: 'translateY(0) scale(1)', opacity: '1' },
          to: { transform: 'translateY(100%) scale(0.96)', opacity: '0' },
        },
        bounceSubtle: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
