import { useState } from 'react';
import toast from 'react-hot-toast';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import Pager from '../../components/Pager/Pager';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import useDebounce from '../../hooks/useDebounce';
import { bookings, setBookingStatus, deleteBooking } from '../../services/adminService';
import { errMsg } from '../../utils/errors';
import { STATUS, waLink } from '../../utils/labels';
import AddBookingForm from './AddBookingForm';

const ACTIONS = { pending: [['confirmed', 'تأكيد', 'btn-outline btn-success'], ['cancelled', 'إلغاء', 'btn-outline btn-error']], confirmed: [['completed', 'إكمال', 'btn-outline btn-primary'], ['cancelled', 'إلغاء', 'btn-outline btn-error']], completed: [], cancelled: [] };

export default function Bookings() {
  usePageMeta('إدارة الحجوزات');
  const [f, setF] = useState({ q: '', status: '', date: '', page: 1 }), [tick, setTick] = useState(0), [confirm, setConfirm] = useState(null), [busy, setBusy] = useState(false), [showAdd, setShowAdd] = useState(false);
  const set = (k, v) => setF(p => ({ ...p, [k]: v, page: 1 }));
  const q = useDebounce(f.q);
  const { data, loading, error } = useFetch(() => bookings({ q: q || undefined, status: f.status || undefined, date: f.date || undefined, page: f.page, limit: 10 }), [q, f.status, f.date, f.page, tick]);
  const run = async () => {
    setBusy(true);
    try {
      if (confirm.type === 'delete') await deleteBooking(confirm.b._id); else await setBookingStatus(confirm.b._id, confirm.status);
      toast.success('تم التنفيذ'); setConfirm(null); setTick(t => t + 1);
      window.dispatchEvent(new Event('pending-changed')); // refresh the sidebar badge
    } catch (e) { toast.error(errMsg(e)); setConfirm(null); } finally { setBusy(false); }
  };
  const act = (b, status) => setConfirm({ b, status, type: 'status' });
  return (
    <>
      <div className="flex justify-between items-center mb-4"><h1 className="text-2xl font-bold mb-0">الحجوزات</h1><button className="btn btn-primary btn-sm" onClick={() => setShowAdd(s => !s)}>{showAdd ? 'إغلاق' : 'حجز جديد'}</button></div>
      {showAdd && <AddBookingForm onCreated={() => { setShowAdd(false); setTick(t => t + 1); window.dispatchEvent(new Event('pending-changed')); }} />}
      <div className="grid grid-cols-12 gap-2 mb-4">
        <div className="md:col-span-4 col-span-12"><input className="input input-bordered w-full" placeholder="بحث بالمرجع أو الاسم أو الهاتف" value={f.q} onChange={e => set('q', e.target.value)} /></div>
        <div className="col-span-6 md:col-span-3"><select className="select select-bordered w-full" value={f.status} onChange={e => set('status', e.target.value)}><option value="">كل الحالات</option>{Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select></div>
        <div className="col-span-6 md:col-span-3"><input type="date" className="input input-bordered w-full" value={f.date} onChange={e => set('date', e.target.value)} /></div>
      </div>
      {loading ? <LoadingSpinner /> : error ? <div className="alert alert-error">{error}</div> : (
        <div className="rounded-box border border-base-300 bg-base-100 p-4 p-0"><div className="overflow-x-auto"><table className="table align-middle mb-0">
          <thead><tr><th>المرجع</th><th>العميل</th><th>المنتج</th><th>الموعد</th><th>الحالة</th><th /></tr></thead>
          <tbody>
            {data.items.length === 0 && <tr><td colSpan={6} className="text-center text-base-content/60 py-6">لا توجد حجوزات مطابقة.</td></tr>}
            {data.items.map(b => (
              <tr key={b._id}>
                <td dir="ltr">{b.bookingReference}</td>
                <td>{b.customerName}<div className="text-sm text-base-content/60" dir="ltr">{b.phone}</div><a className="text-sm" target="_blank" rel="noreferrer" href={waLink(b.phone, `مرحبًا ${b.customerName}، بخصوص حجزك رقم ${b.bookingReference} يوم ${b.appointmentDate} الساعة ${b.appointmentTime}`)}>واتساب</a>{b.notes && <div className="text-sm italic">{b.notes}</div>}</td>
                <td>{b.product?.name || 'محذوف'}<div className="text-sm text-base-content/60">مقاس {b.selectedSize}</div></td>
                <td className="text-sm">{b.appointmentDate}<div dir="ltr">{b.appointmentTime}</div></td>
                <td><span className={`badge ${STATUS[b.status][1]}`}>{STATUS[b.status][0]}</span></td>
                <td className="whitespace-nowrap">
                  {ACTIONS[b.status].map(([s, l, c]) => <button key={s} className={`btn btn-sm ${c} me-1`} onClick={() => act(b, s)}>{l}</button>)}
                  {['completed', 'cancelled'].includes(b.status) && <button className="btn btn-sm btn-outline btn-error" onClick={() => setConfirm({ b, type: 'delete' })}>حذف</button>}
                </td>
              </tr>))}
          </tbody></table></div></div>
      )}
      <Pager page={data?.page} pages={data?.pages} onChange={n => setF(p => ({ ...p, page: n }))} />
      <ConfirmModal show={!!confirm} title={confirm?.type === 'delete' ? 'حذف الحجز' : 'تغيير حالة الحجز'}
        message={confirm?.type === 'delete' ? 'سيتم حذف الحجز نهائيًا.' : `هل تريد تغيير حالة الحجز ${confirm?.b.bookingReference} إلى "${STATUS[confirm?.status]?.[0]}"؟ لا يمكن التراجع بعد الإكمال أو الإلغاء.`}
        confirmText="تأكيد" busy={busy} onConfirm={run} onCancel={() => setConfirm(null)} />
    </>
  );
}
