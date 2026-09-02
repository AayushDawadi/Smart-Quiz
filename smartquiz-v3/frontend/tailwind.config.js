export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { 50:'#eef2ff',100:'#e0e7ff',200:'#c7d2fe',300:'#a5b4fc',400:'#818cf8',500:'#6366f1',600:'#4f46e5',700:'#4338ca',800:'#3730a3',900:'#312e81' }
      },
      fontFamily: { sans: ['Inter','system-ui','sans-serif'] },
      boxShadow: {
        'glow':   '0 4px 20px rgba(99,102,241,0.35)',
        'glow-lg':'0 8px 40px rgba(99,102,241,0.45)',
        'card':   '0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04)',
        'card-dark':'0 1px 3px rgba(0,0,0,0.3),0 4px 16px rgba(0,0,0,0.2)',
      },
    },
  },
  plugins: [],
}
