import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/dropdown';
import { Moon, Sun, User, ShoppingBag, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useCart } from '../../context/CartContext';
import { categoryPath } from '../../utils/categories';
import Brand from '../Brand/Brand';

const iconBtn = 'btn btn-ghost btn-circle btn-sm text-white hover:text-primary';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const { categories } = useSite();
  const { count } = useCart();
  const close = () => setOpen(false);
  const links = [['/', 'الرئيسية'], ...categories.map(c => [categoryPath(c.slug), c.name]), ['/about', 'من نحن'], ['/contact', 'اتصل بنا']];
  const menuItems = [
    { key: 'profile', label: 'الملف الشخصي', to: '/profile' },
    { key: 'bookings', label: 'حجوزاتي', to: '/my-bookings' },
    ...(isAdmin ? [{ key: 'admin', label: 'لوحة التحكم', to: '/admin' }] : []),
    { key: 'logout', label: 'تسجيل الخروج' },
  ];
  const onAction = (key) => {
    close();
    if (key === 'logout') { logout(); navigate('/'); } else navigate(menuItems.find(i => i.key === key).to);
  };
  const linkClass = ({ isActive }) => `px-3 py-2 transition hover:text-primary ${isActive ? 'text-primary' : ''}`;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-primary bg-neutral text-neutral-content">
      <div className="relative mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="font-serif text-2xl font-bold text-white" onClick={close}><Brand /></Link>
        <button type="button" className="btn btn-square btn-ghost border border-white/40 text-white lg:hidden" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(o => !o)}><Menu size={20} /></button>
        <div className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-3 border-b-2 border-primary bg-neutral p-4 lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:border-0 lg:bg-transparent lg:p-0`}>
          <nav className="flex flex-col lg:ms-6 lg:flex-row">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={close} className={linkClass}>{label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/cart" onClick={close} aria-label={`السلة (${count})`} className={iconBtn}>
              <span className="indicator"><ShoppingBag size={18} />{count > 0 && <span className="badge indicator-item badge-primary badge-xs">{count.toLocaleString('ar-EG')}</span>}</span>
            </Link>
            <button type="button" className={iconBtn} onClick={toggle} aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
            {user ? (
              <Dropdown placement="bottom-end">
                <DropdownTrigger><button type="button" className="btn btn-outline btn-primary btn-sm gap-1"><User size={16} />{user.name.split(' ')[0]}</button></DropdownTrigger>
                <DropdownMenu aria-label="قائمة الحساب" items={menuItems} onAction={onAction}>{item => <DropdownItem key={item.key}>{item.label}</DropdownItem>}</DropdownMenu>
              </Dropdown>
            ) : (
              <><Link to="/login" className="btn btn-outline btn-primary btn-sm" onClick={close}>دخول</Link><Link to="/register" className="btn btn-primary btn-sm" onClick={close}>حساب جديد</Link></>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
