import { useState } from 'react';
import toast from 'react-hot-toast';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import Pager from '../../components/Pager/Pager';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import useDebounce from '../../hooks/useDebounce';
import { users, deleteUser, updateUser } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../utils/errors';
import UserModal from './UserModal';

export default function Users() {
  usePageMeta('إدارة المستخدمين');
  const { user: me } = useAuth();
  const [f, setF] = useState({ q: '', role: '', page: 1 }), [tick, setTick] = useState(0), [open, setOpen] = useState(null), [target, setTarget] = useState(null), [busy, setBusy] = useState(false);
  const set = (k, v) => setF(p => ({ ...p, [k]: v, page: 1 }));
  const q = useDebounce(f.q);
  const { data, loading, error } = useFetch(() => users({ q: q || undefined, role: f.role || undefined, page: f.page, limit: 10 }), [q, f.role, f.page, tick]);
  const toggle = async (u) => { try { await updateUser(u._id, { isActive: !u.isActive }); setTick(t => t + 1); } catch (e) { toast.error(errMsg(e)); } };
  const remove = async () => {
    setBusy(true);
    try { await deleteUser(target._id); toast.success('تم حذف المستخدم'); setTarget(null); setTick(t => t + 1); }
    catch (e) { toast.error(errMsg(e)); setTarget(null); } finally { setBusy(false); }
  };
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">المستخدمون</h1>
      <div className="grid grid-cols-12 gap-2 mb-4">
        <div className="md:col-span-6 col-span-12"><input className="input input-bordered w-full" placeholder="بحث بالاسم أو البريد أو الهاتف" value={f.q} onChange={e => set('q', e.target.value)} /></div>
        <div className="md:col-span-3 col-span-12"><select className="select select-bordered w-full" value={f.role} onChange={e => set('role', e.target.value)}><option value="">كل الأدوار</option><option value="user">مستخدم</option><option value="admin">أدمن</option></select></div>
      </div>
      {loading ? <LoadingSpinner /> : error ? <div className="alert alert-error">{error}</div> : (
        <div className="rounded-box border border-base-300 bg-base-100 p-4 p-0"><div className="overflow-x-auto"><table className="table align-middle mb-0">
          <thead><tr><th>الاسم</th><th>البريد</th><th>الهاتف</th><th>الدور</th><th>نشط</th><th>التسجيل</th><th /></tr></thead>
          <tbody>
            {data.items.length === 0 && <tr><td colSpan={7} className="text-center text-base-content/60 py-6">لا يوجد مستخدمون.</td></tr>}
            {data.items.map(u => (
              <tr key={u._id}>
                <td><button className="btn btn-link p-0" onClick={() => setOpen(u._id)}>{u.name}</button></td>
                <td dir="ltr" className="text-end">{u.email}</td><td>{u.phone}</td>
                <td><span className={`badge ${u.role === 'admin' ? 'badge-neutral' : 'badge-ghost'}`}>{u.role === 'admin' ? 'أدمن' : 'مستخدم'}</span></td>
                <td><div className="flex items-center gap-2"><input type="checkbox" className="toggle toggle-primary toggle-sm" checked={u.isActive} disabled={u._id === me.id} onChange={() => toggle(u)} aria-label="تفعيل الحساب" /></div></td>
                <td className="text-sm">{new Date(u.createdAt).toLocaleDateString('ar-EG')}</td>
                <td><button className="btn btn-sm btn-outline btn-error" disabled={u._id === me.id} onClick={() => setTarget(u)}>حذف</button></td>
              </tr>))}
          </tbody></table></div></div>
      )}
      <Pager page={data?.page} pages={data?.pages} onChange={n => setF(p => ({ ...p, page: n }))} />
      {open && <UserModal id={open} onClose={() => setOpen(null)} onSaved={() => { setOpen(null); setTick(t => t + 1); }} />}
      <ConfirmModal show={!!target} title="حذف المستخدم" message={`سيتم حذف حساب "${target?.name}" وإلغاء حجوزاته النشطة. هل أنت متأكد؟`} confirmText="حذف" busy={busy} onConfirm={remove} onCancel={() => setTarget(null)} />
    </>
  );
}
