import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Modal, ModalContent, ModalHeader, ModalBody } from '@heroui/modal';
import useFetch from '../../hooks/useFetch';
import { getUser, updateUser } from '../../services/adminService';
import { errMsg } from '../../utils/errors';
import { STATUS } from '../../utils/labels';

const input = 'input input-bordered w-full';
export default function UserModal({ id, onClose, onSaved }) {
  const { data, loading } = useFetch(() => getUser(id), [id]);
  const [f, setF] = useState(null), [busy, setBusy] = useState(false);
  useEffect(() => { if (data) setF({ name: data.user.name, email: data.user.email, phone: data.user.phone, role: data.user.role, isActive: data.user.isActive, password: '' }); }, [data]);
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    try {
      const { password, ...rest } = f;
      await updateUser(id, password ? f : rest); // password is sent only when filled
      toast.success('تم حفظ بيانات المستخدم'); onSaved();
    } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <Modal isOpen onClose={onClose} size="3xl" scrollBehavior="inside" placement="center">
      <ModalContent>
        <ModalHeader>بيانات المستخدم</ModalHeader>
        <ModalBody className="pb-6">
          {loading || !f ? <div className="py-6 text-center">جاري التحميل...</div> : (
            <>
              <form onSubmit={save} className="mb-4 grid grid-cols-12 gap-4">
                <label className="col-span-12 md:col-span-6"><span className="mb-1 block text-sm">الاسم</span><input className={input} required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></label>
                <label className="col-span-12 md:col-span-6"><span className="mb-1 block text-sm">البريد</span><input type="email" className={input} required dir="ltr" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></label>
                <label className="col-span-12 md:col-span-6"><span className="mb-1 block text-sm">الهاتف</span><input className={input} required value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></label>
                <label className="col-span-6 md:col-span-3"><span className="mb-1 block text-sm">الدور</span><select className="select select-bordered w-full" value={f.role} onChange={e => setF({ ...f, role: e.target.value })}><option value="user">مستخدم</option><option value="admin">أدمن</option></select></label>
                <label className="col-span-6 flex items-end gap-2 pb-3 md:col-span-3"><input type="checkbox" className="toggle toggle-primary toggle-sm" checked={f.isActive} onChange={e => setF({ ...f, isActive: e.target.checked })} /><span className="text-sm">الحساب نشط</span></label>
                <label className="col-span-12"><span className="mb-1 block text-sm">كلمة مرور جديدة (لعميل نسي كلمته)</span><input type="text" autoComplete="off" minLength={8} className={input} dir="ltr" placeholder="اتركها فارغة بدون تغيير" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} /><span className="mt-1 block text-xs text-base-content/60">8 أحرف على الأقل. أبلغ العميل بها بعد الحفظ.</span></label>
                <div className="col-span-12"><button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحفظ...' : 'حفظ'}</button></div>
              </form>
              <h3 className="mb-2 text-base font-semibold">سجل الحجوزات ({data.bookings.length})</h3>
              {data.bookings.length === 0 ? <div className="text-sm text-base-content/60">لا توجد حجوزات.</div> : data.bookings.map(b => (
                <div key={b._id} className="flex justify-between gap-2 border-b border-base-300 py-2 text-sm"><span>{b.product?.name || 'محذوف'} – مقاس {b.selectedSize} – {b.appointmentDate} <span dir="ltr">{b.appointmentTime}</span></span><span className={`badge ${STATUS[b.status][1]}`}>{STATUS[b.status][0]}</span></div>))}
            </>)}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
