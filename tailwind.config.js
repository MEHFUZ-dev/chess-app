/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chess-light': '#F0D9B5',
        'chess-dark': '#B58863',
        'chess-highlight': '#BACA44',
        'chess-selected': '#F6F669',
        'chess-light-3d': '#F5E6D3',
        'chess-dark-3d': '#C19A6B',
        'board-frame': '#8B4513',
        'board-shadow': 'rgba(0, 0, 0, 0.3)',
      },
      boxShadow: {
        '3d': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'piece': '0 4px 8px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2)',
        'piece-hover': '0 6px 12px rgba(0, 0, 0, 0.4), 0 3px 6px rgba(0, 0, 0, 0.3)',
        'board': '0 20px 40px rgba(0, 0, 0, 0.4), 0 10px 20px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        'piece-move': 'pieceMove 0.3s ease-in-out',
        'piece-capture': 'pieceCapture 0.4s ease-in-out',
        'check-pulse': 'checkPulse 1s ease-in-out infinite',
      },
      keyframes: {
        pieceMove: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        pieceCapture: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(1.2) rotate(10deg)', opacity: '0.8' },
          '100%': { transform: 'scale(0) rotate(20deg)', opacity: '0' },
        },
        checkPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(239, 68, 68, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(239, 68, 68, 0)' },
        },
      },
    },
  },
  plugins: [],
}
