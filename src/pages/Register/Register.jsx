import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../utils/errors';
import usePageMeta from '../../hooks/usePageMeta';

export default function Register() {
  usePageMeta('إنشاء حساب');
  const { register } = useAuth(), navigate = useNavigate(), location = useLocation();
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' }), [busy, setBusy] = useState(false);
  const bind = (k) => ({ value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const submit = async (e) => {
    e.preventDefault();
    if (f.password.length < 8) return toast.error('كلمة المرور 8 أحرف على الأقل');
    setBusy(true);
    try { await register(f); toast.success('تم إنشاء الحساب'); navigate(location.state?.from || '/', { replace: true }); }
    catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <div className="mx-auto w-full max-w-md px-4  py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">إنشاء حساب</h1>
      <form onSubmit={submit} className="grid gap-4">
        <input required className="input input-bordered w-full" placeholder="الاسم الكامل" {...bind('name')} />
        <input type="email" required className="input input-bordered w-full" placeholder="البريد الإلكتروني" {...bind('email')} />
        <input type="tel" required className="input input-bordered w-full" placeholder="رقم الهاتف" {...bind('phone')} />
        <input type="password" required minLength={8} className="input input-bordered w-full" placeholder="كلمة المرور (8 أحرف على الأقل)" {...bind('password')} />
        <button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الإنشاء...' : 'إنشاء الحساب'}</button>
        <small>لديك حساب؟ <Link to="/login">سجّل الدخول</Link></small>
      </form>
    </div>
  );
}
