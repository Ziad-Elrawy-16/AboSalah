import daisyui from 'daisyui';
import { heroui } from '@heroui/theme';

// Brand palette (from the design file): navy #14213D, gold #C6A15B.
// daisyUI themes and HeroUI themes use the SAME values so both libraries look identical.
const light = {
  primary: '#C6A15B', 'primary-content': '#14213D', secondary: '#14213D', 'secondary-content': '#FFFFFF',
  accent: '#C6A15B', 'accent-content': '#14213D', neutral: '#14213D', 'neutral-content': '#E8E4D8',
  'base-100': '#FFFFFF', 'base-200': '#F5F5F3', 'base-300': '#E4E1D8', 'base-content': '#252525',
  info: '#3B82F6', success: '#2E7D4F', 'success-content': '#FFFFFF', warning: '#B7791F', 'warning-content': '#FFFFFF',
  error: '#AA3333', 'error-content': '#FFFFFF', 'color-scheme': 'light',
  '--rounded-box': '0.25rem', '--rounded-btn': '0.25rem', '--rounded-badge': '0.25rem', '--btn-text-case': 'none', '--animation-btn': '0s', '--btn-focus-scale': '1',
};
const dark = {
  ...light, secondary: '#24365F', neutral: '#14213D', 'base-100': '#0D1526', 'base-200': '#111C33', 'base-300': '#2A3756',
  'base-content': '#ECEAE4', 'color-scheme': 'dark',
};

export default {
  content: ['./index.html', './src/**/*.{js,jsx}', // only the HeroUI components this project uses (Modal, Dropdown, Pagination and what they depend on)
    './node_modules/@heroui/theme/dist/components/(modal|dropdown|menu|popover|pagination|button|ripple|spinner|divider|scroll-shadow|link).js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Tajawal', 'system-ui', 'sans-serif'], serif: ['Amiri', 'Georgia', 'serif'] },
      // Same hero gradient as mostafa-suits-design.html
      backgroundImage: { 'hero-gradient': 'radial-gradient(circle at 80% 20%, rgba(198,161,91,.18), transparent 45%), linear-gradient(135deg, #14213D, #1d3157)' },
    },
  },
  plugins: [
    daisyui,
    heroui({
      themes: {
        light: { colors: { background: '#FFFFFF', foreground: '#252525', divider: '#E4E1D8', content1: '#FFFFFF', content2: '#F5F5F3', primary: { DEFAULT: '#C6A15B', foreground: '#14213D' }, secondary: { DEFAULT: '#14213D', foreground: '#FFFFFF' }, success: '#2E7D4F', warning: '#B7791F', danger: '#AA3333' } },
        dark: { colors: { background: '#0D1526', foreground: '#ECEAE4', divider: '#2A3756', content1: '#16223D', content2: '#1D2B4A', primary: { DEFAULT: '#C6A15B', foreground: '#14213D' }, secondary: { DEFAULT: '#24365F', foreground: '#FFFFFF' }, success: '#2E7D4F', warning: '#B7791F', danger: '#AA3333' } },
      },
    }),
  ],
  daisyui: { themes: [{ mostafa: light }, { 'mostafa-dark': dark }], darkTheme: 'mostafa-dark', logs: false },
};
