import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import AdminNavbar from '../../components/AdminNavbar/AdminNavbar';
export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-base-200">
      <AdminSidebar open={open} onNavigate={() => setOpen(false)} />
      <div className="min-w-0 flex-1">
        <AdminNavbar onMenu={() => setOpen(o => !o)} />
        <div className="p-5"><Outlet /></div>
      </div>
    </div>
  );
}
