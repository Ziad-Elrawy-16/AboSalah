import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import ChangePassword from './ChangePassword';
import usePageMeta from '../../hooks/usePageMeta';
import { errMsg } from '../../utils/errors';

export default function Profile() {
  usePageMeta('الملف الشخصي');
  const { user, updateProfile } = useAuth();
  const [f, setF] = useState({ name: user.name, phone: user.phone }), [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await updateProfile(f); toast.success('تم حفظ التغييرات'); } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <div className="mx-auto w-full max-w-md px-4  py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">الملف الشخصي</h1>
      <form onSubmit={submit} className="grid gap-4">
        <div><label className="mb-1 block text-sm">الاسم</label><input className="input input-bordered w-full" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
        <div><label className="mb-1 block text-sm">البريد الإلكتروني</label><input className="input input-bordered w-full" value={user.email} disabled dir="ltr" /></div>
        <div><label className="mb-1 block text-sm">رقم الهاتف</label><input type="tel" className="input input-bordered w-full" required value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></div>
        <small className="text-base-content/60">تاريخ التسجيل: {new Date(user.createdAt).toLocaleDateString('ar-EG')}</small>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحفظ...' : 'حفظ التغييرات'}</button>
      </form>
      <ChangePassword />
    </div>
  );
}
