/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        kashala: {
          canvas: '#f3f4f6',
          surface: '#f8f9fb',
          'surface-dim': '#d9dadc',
          'surface-bright': '#f8f9fb',
          'surface-lowest': '#ffffff',
          'surface-low': '#f9fafb',
          'surface-container': '#edeef0',
          'surface-high': '#e7e8ea',
          'surface-highest': '#e1e2e4',
          text: '#191c1e',
          muted: '#444748',
          inverse: '#2e3132',
          outline: '#e5e7eb',
          'outline-variant': '#c4c7c8',
          primary: '#2563eb',
          'primary-strong': '#1d4ed8',
          secondary: '#4b5563',
          tertiary: '#5d5f5f',
          success: '#15803d',
          warning: '#d97706',
          error: '#ba1a1a',
          'error-soft': '#ffdad6'
        }
      },
      fontFamily: {
        sans: [
          'CursorGothic',
          'CursorGothic Fallback',
          'system-ui',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif'
        ]
      },
      boxShadow: {
        panel: '0 1px 3px rgba(0, 0, 0, 0.05)',
        ambient: '0 16px 32px rgba(17, 24, 39, 0.14)'
      },
      borderRadius: {
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem'
      },
      spacing: {
        gutter: '16px'
      }
    }
  },
  plugins: []
};
