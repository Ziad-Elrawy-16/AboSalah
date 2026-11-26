import { Link, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
export default function AdminNavbar({ onMenu }) {
  const { theme, toggle } = useTheme(), { user, logout } = useAuth(), navigate = useNavigate();
  return (
    <header className="flex items-center gap-2 border-b border-base-300 bg-base-100 px-4 py-2">
      <button type="button" className="btn btn-ghost btn-sm lg:hidden" onClick={onMenu} aria-label="القائمة"><Menu /></button>
      <span className="me-auto text-sm">مرحبًا، {user.name}</span>
      <Link to="/" className="btn btn-outline btn-primary btn-sm">زيارة الموقع</Link>
      <button type="button" className="btn btn-ghost btn-sm" onClick={toggle} aria-label="تبديل الثيم">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => { logout(); navigate('/login'); }} aria-label="تسجيل الخروج"><LogOut size={18} /></button>
    </header>
  );
}
