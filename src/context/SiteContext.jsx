import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { settings as fetchSettings, categories as fetchCategories } from '../services/productService';

// Settings and categories are fetched once here and shared by Navbar, Footer, Home, etc.
const SiteContext = createContext({ settings: {}, categories: [], loaded: false, refresh: () => {} });

export function SiteProvider({ children }) {
  const [state, setState] = useState({ settings: {}, categories: [], loaded: false });
  const refresh = useCallback(async () => {
    const [s, c] = await Promise.allSettled([fetchSettings(), fetchCategories()]);
    setState(p => ({
      settings: s.status === 'fulfilled' ? s.value : p.settings,
      categories: c.status === 'fulfilled' ? c.value : p.categories,
      loaded: true,
    }));
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return <SiteContext.Provider value={{ ...state, refresh }}>{children}</SiteContext.Provider>;
}
export const useSite = () => useContext(SiteContext);
