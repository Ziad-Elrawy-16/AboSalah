import { createContext, useContext, useEffect, useState } from 'react';
import * as auth from '../services/authService';
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));
  useEffect(() => {
    if (!localStorage.getItem('token')) return undefined;
    let live = true, timer;
    const load = () => auth.me()
      .then(u => { if (live) { setUser(u); setLoading(false); } })
      .catch(e => {
        if (!live) return;
        if (e.response?.status === 401) { localStorage.removeItem('token'); setLoading(false); } // only an invalid session logs out
        else timer = setTimeout(load, 5000); // backend unreachable: keep the token and retry
      });
    load();
    return () => { live = false; clearTimeout(timer); };
  }, []);
  const accept = ({ token, user }) => { localStorage.setItem('token', token); setUser(user); return user; };
  const value = {
    user, loading, isAdmin: user?.role === 'admin',
    login: (d) => auth.login(d).then(accept),
    register: (d) => auth.register(d).then(accept),
    logout: () => { localStorage.removeItem('token'); setUser(null); },
    changePassword: (d) => auth.changePassword(d),
    updateProfile: (d) => auth.updateMe(d).then(setUser),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
