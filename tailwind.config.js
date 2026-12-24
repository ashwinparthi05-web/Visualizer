/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        serif: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        hand: ['Patrick Hand', 'cursive'],
        mono: ['JetBrains Mono', 'ui-monospace', 'Consolas', 'monospace'],
      },
      colors: {
        ink: '#1f1d2b',
        inkSoft: '#4a4760',
        muted: '#77738c',
        line: '#e7e4f0',
        cream: '#fffdf7',
        sun: '#ffd84d',
        sunSoft: '#fff4c2',
        mint: '#8fe3a8',
        mintSoft: '#dcf8e5',
        sky: '#8ecbff',
        skySoft: '#ddf0ff',
        grape: '#c3b1ff',
        grapeSoft: '#ece6ff',
        peach: '#ffb37a',
        peachSoft: '#ffe8d6',
        bubble: '#ff9ec4',
        bubbleSoft: '#ffe1ee',
        cherry: '#ff7a7a',
        cherrySoft: '#ffe0e0',
      },
    },
  },
  plugins: [],
};
