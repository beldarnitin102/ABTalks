/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0F14',
        'ink-900': '#050608',
        'ink2': '#E6EEF2',
        ember: '#FF8A3D',
        'ember-dim': '#FF6F1E',
        'ember-soft': '#FFBFA3',
        commit: '#4CAF50',
        signal: '#7FB3FF',
        danger: '#FF4D4F',
        'surface': '#0F1720',
        'surface-line': '#1f2933',
        muted: '#9AA6B2'
      },
      fontFamily: {
        display: ['font1', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
