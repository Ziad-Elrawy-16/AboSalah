import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../utils/errors';

export default function ChangePassword() {
  const { changePassword } = useAuth();
  const [f, setF] = useState({ currentPassword: '', newPassword: '', confirm: '' }), [busy, setBusy] = useState(false);
  const bind = (k) => ({ value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const submit = async (e) => {
    e.preventDefault();
    if (f.newPassword.length < 8) return toast.error('كلمة المرور الجديدة 8 أحرف على الأقل');
    if (f.newPassword !== f.confirm) return toast.error('تأكيد كلمة المرور غير مطابق');
    setBusy(true);
    try { await changePassword({ currentPassword: f.currentPassword, newPassword: f.newPassword }); toast.success('تم تغيير كلمة المرور'); setF({ currentPassword: '', newPassword: '', confirm: '' }); }
    catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="grid gap-4 mt-12 pt-6 border-t border-base-300">
      <h2 className="text-lg font-semibold mb-0">تغيير كلمة المرور</h2>
      <input type="password" required autoComplete="current-password" className="input input-bordered w-full" placeholder="كلمة المرور الحالية" {...bind('currentPassword')} />
      <input type="password" required minLength={8} autoComplete="new-password" className="input input-bordered w-full" placeholder="كلمة المرور الجديدة (8 أحرف على الأقل)" {...bind('newPassword')} />
      <input type="password" required autoComplete="new-password" className="input input-bordered w-full" placeholder="تأكيد كلمة المرور الجديدة" {...bind('confirm')} />
      <button className="btn btn-secondary" disabled={busy}>{busy ? 'جاري التغيير...' : 'تغيير كلمة المرور'}</button>
    </form>
  );
}
