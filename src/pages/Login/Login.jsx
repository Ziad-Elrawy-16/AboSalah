import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../utils/errors';
import usePageMeta from '../../hooks/usePageMeta';

export default function Login() {
  usePageMeta('تسجيل الدخول');
  const { login } = useAuth(), navigate = useNavigate(), location = useLocation();
  const [f, setF] = useState({ email: '', password: '' }), [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { const u = await login(f); toast.success('تم تسجيل الدخول'); navigate(location.state?.from || (u.role === 'admin' ? '/admin' : '/'), { replace: true }); }
    catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <div className="mx-auto w-full max-w-md px-4  py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">تسجيل الدخول</h1>
      <form onSubmit={submit} className="grid gap-4">
        <input type="email" required className="input input-bordered w-full" placeholder="البريد الإلكتروني" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
        <input type="password" required className="input input-bordered w-full" placeholder="كلمة المرور" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
        <button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الدخول...' : 'دخول'}</button>
        <small>ليس لديك حساب؟ <Link to="/register">أنشئ حسابًا</Link></small>
      </form>
    </div>
  );
}
