import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import * as bookingService from '../../services/bookingService';
import { errMsg } from '../../utils/errors';
import { todayStr, dateAfter } from '../../utils/labels';
import { useSite } from '../../context/SiteContext';

export default function BookingForm({ product, size, onSizeChange, onSuccess }) {
  const { user } = useAuth(), { settings } = useSite();
  const [f, setF] = useState({ date: '', time: '', name: user?.name || '', phone: user?.phone || '', notes: '' });
  const [slots, setSlots] = useState(null), [busy, setBusy] = useState(false);
  const sizes = product.sizes.filter(s => s.stock > 0);

  useEffect(() => {
    if (!f.date) return;
    let live = true; setSlots(null); setF(p => ({ ...p, time: '' }));
    bookingService.slots(f.date).then(s => live && setSlots(s)).catch(e => { toast.error(errMsg(e)); live && setSlots([]); });
    return () => { live = false; };
  }, [f.date]);

  if (!user) return <div className="alert alert-warning">لحجز موعد القياس <Link to="/login" state={{ from: `/product/${product._id}` }}>سجّل الدخول</Link> أو <Link to="/register" state={{ from: `/product/${product._id}` }}>أنشئ حسابًا</Link>.</div>;

  const submit = async (e) => {
    e.preventDefault();
    if (!size) return toast.error('اختر المقاس');
    if (!f.time) return toast.error('اختر وقت الموعد');
    setBusy(true);
    try {
      const b = await bookingService.create({ product: product._id, selectedSize: size, appointmentDate: f.date, appointmentTime: f.time, customerName: f.name, phone: f.phone, notes: f.notes });
      onSuccess(b);
    } catch (err) { toast.error(errMsg(err)); if (f.date) bookingService.slots(f.date).then(setSlots).catch(() => {}); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 border border-primary bg-base-100 p-5 grid gap-4">
      <h3 className="text-lg font-semibold mb-0">احجز موعد قياس</h3>
      <div><label className="mb-1 block text-sm">المقاس</label>
        <select className="select select-bordered w-full" value={size} onChange={e => onSizeChange(e.target.value)} required>
          <option value="">اختر المقاس</option>{sizes.map(s => <option key={s.size} value={s.size}>{s.size}</option>)}
        </select></div>
      <div><label className="mb-1 block text-sm">التاريخ</label><input type="date" className="input input-bordered w-full" min={todayStr()} max={dateAfter(settings.bookingWindowDays ?? 30)} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} required /></div>
      {f.date && (
        <div><label className="mb-1 block text-sm">الوقت</label>
          {slots === null ? <div className="text-sm text-base-content/60">جاري تحميل المواعيد...</div>
            : slots.length === 0 ? <div className="text-sm text-error">لا توجد مواعيد متاحة في هذا اليوم، اختر يومًا آخر.</div>
            : <div className="flex flex-wrap gap-2">{slots.map(t => <button type="button" key={t} dir="ltr" className={`btn btn-sm ${f.time === t ? 'btn-primary' : 'btn-outline btn-primary'}`} onClick={() => setF({ ...f, time: t })}>{t}</button>)}</div>}
        </div>
      )}
      <div className="grid grid-cols-12 gap-2">
        <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">الاسم</label><input className="input input-bordered w-full" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
        <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">رقم الهاتف</label><input type="tel" className="input input-bordered w-full" required value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></div>
      </div>
      <div><label className="mb-1 block text-sm">ملاحظات (اختياري)</label><textarea className="textarea textarea-bordered w-full" rows={2} maxLength={500} value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} /></div>
      <button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحجز...' : 'تأكيد الحجز'}</button>
    </form>
  );
}
