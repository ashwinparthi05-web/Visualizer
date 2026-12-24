/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-display)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-display)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
        mono: ['var(--font-mono)', 'ui-monospace', 'Consolas', 'monospace'],
      },
      colors: {
        ink: 'var(--ink)',
        inkSoft: 'var(--ink-soft)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        cream: 'var(--bg-panel)',
        sun: '#E6A832',
        sunSoft: '#F7E5BC',
        mint: '#5B8A8C',
        mintSoft: '#D3E3E3',
        sky: '#7FD8FF',
        skySoft: '#DCEBF5',
        grape: '#A594C8',
        grapeSoft: '#EAE4F2',
        peach: '#D98E5C',
        peachSoft: '#F5DFCD',
        bubble: '#D67B8E',
        bubbleSoft: '#F5DAE0',
        cherry: '#D9533F',
        cherrySoft: '#F6CFC7',
      },
    },
  },
  plugins: [],
};
