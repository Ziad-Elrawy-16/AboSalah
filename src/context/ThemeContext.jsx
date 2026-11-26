import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext();
const read = () => { try { return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; } };
// daisyUI reads data-theme, HeroUI reads the .dark / .light class: both are kept in sync here.
const apply = (t) => {
  const r = document.documentElement;
  r.setAttribute('data-theme', t === 'dark' ? 'mostafa-dark' : 'mostafa');
  r.classList.toggle('dark', t === 'dark'); r.classList.toggle('light', t !== 'dark');
};
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    apply(theme);
    try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
  }, [theme]);
  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}
export const useTheme = () => useContext(ThemeContext);
