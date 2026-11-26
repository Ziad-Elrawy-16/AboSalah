import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Shirt, CalendarCheck, Users, Tags, Settings } from 'lucide-react';
import Brand from '../Brand/Brand';
import { bookings } from '../../services/adminService';

export const ADMIN_LINKS = [
  ['/admin', 'لوحة المعلومات', LayoutDashboard, true],
  ['/admin/products', 'المنتجات', Shirt],
  ['/admin/bookings', 'الحجوزات', CalendarCheck],
  ['/admin/users', 'المستخدمون', Users],
  ['/admin/categories', 'التصنيفات', Tags],
  ['/admin/settings', 'إعدادات المتجر', Settings],
];
const linkClass = ({ isActive }) => `mx-2 flex items-center gap-2 rounded px-3 py-2 transition hover:bg-primary/20 hover:text-primary ${isActive ? 'bg-primary/20 text-primary' : ''}`;

export default function AdminSidebar({ open, onNavigate }) {
  const [pending, setPending] = useState(0);
  useEffect(() => {
    let live = true;
    const load = () => bookings({ status: 'pending', limit: 1 }).then(r => live && setPending(r.total)).catch(() => {});
    load();
    const timer = setInterval(load, 60000); // refresh every 60 seconds
    window.addEventListener('pending-changed', load); // the bookings page fires this after a change
    return () => { live = false; clearInterval(timer); window.removeEventListener('pending-changed', load); };
  }, []);
  return (
    <aside className={`fixed inset-y-0 start-0 z-50 w-60 shrink-0 border-e-2 border-primary bg-neutral pb-4 text-neutral-content transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'}`}>
      <div className="p-4 font-serif text-xl font-bold text-white"><Brand compact /></div>
      <nav className="grid gap-1">
        {ADMIN_LINKS.map(([to, label, Icon, end]) => (
          <NavLink key={to} to={to} end={end} onClick={onNavigate} className={linkClass}>
            <Icon size={18} /> {label}
            {to === '/admin/bookings' && pending > 0 && <span className="badge badge-error badge-sm ms-auto text-white" aria-label={`${pending} حجز معلّق`}>{pending.toLocaleString('ar-EG')}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
