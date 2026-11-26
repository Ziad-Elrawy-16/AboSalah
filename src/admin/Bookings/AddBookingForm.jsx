import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useFetch from '../../hooks/useFetch';
import { list } from '../../services/productService';
import * as bookingService from '../../services/bookingService';
import { createBooking } from '../../services/adminService';
import { useSite } from '../../context/SiteContext';
import { errMsg } from '../../utils/errors';
import { todayStr, dateAfter } from '../../utils/labels';

// For a customer who phoned the shop: books the slot so nobody else can take it online.
export default function AddBookingForm({ onCreated }) {
  const { settings } = useSite();
  const products = useFetch(() => list({ limit: 50, available: 'true' }), []).data?.items || [];
  const [f, setF] = useState({ product: '', size: '', date: '', time: '', name: '', phone: '', notes: '' });
  const [slots, setSlots] = useState(null), [busy, setBusy] = useState(false);
  const product = products.find(p => p._id === f.product);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  useEffect(() => {
    if (!f.date) return undefined;
    let live = true; setSlots(null); setF(p => ({ ...p, time: '' }));
    bookingService.slots(f.date).then(s => live && setSlots(s)).catch(e => { toast.error(errMsg(e)); live && setSlots([]); });
    return () => { live = false; };
  }, [f.date]);

  const submit = async (e) => {
    e.preventDefault();
    if (!f.time) return toast.error('اختر وقت الموعد');
    setBusy(true);
    try {
      await createBooking({ customerName: f.name, phone: f.phone, product: f.product, selectedSize: f.size, appointmentDate: f.date, appointmentTime: f.time, notes: f.notes });
      toast.success('تم تسجيل الحجز'); onCreated();
    } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="rounded-box border border-base-300 bg-base-100 p-4 grid grid-cols-12 gap-2 mb-6">
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">المنتج</label>
        <select className="select select-bordered w-full" required value={f.product} onChange={e => setF(p => ({ ...p, product: e.target.value, size: '' }))}><option value="">اختر</option>{products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}</select></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">المقاس</label>
        <select className="select select-bordered w-full" required value={f.size} onChange={e => set('size', e.target.value)}><option value="">اختر</option>{(product?.sizes || []).filter(s => s.stock > 0).map(s => <option key={s.size} value={s.size}>{s.size}</option>)}</select></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">التاريخ</label><input type="date" className="input input-bordered w-full" required min={todayStr()} max={dateAfter(settings.bookingWindowDays ?? 30)} value={f.date} onChange={e => set('date', e.target.value)} /></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">الوقت</label>
        {!f.date ? <div className="text-sm text-base-content/60 pt-2">اختر التاريخ أولًا</div> : slots === null ? <div className="text-sm text-base-content/60 pt-2">جاري التحميل...</div>
          : slots.length === 0 ? <div className="text-sm text-error pt-2">لا توجد مواعيد متاحة في هذا اليوم</div>
          : <div className="flex flex-wrap gap-2">{slots.map(t => <button type="button" key={t} dir="ltr" className={`btn btn-sm ${f.time === t ? 'btn-primary' : 'btn-outline btn-primary'}`} onClick={() => set('time', t)}>{t}</button>)}</div>}</div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">اسم العميل</label><input className="input input-bordered w-full" required value={f.name} onChange={e => set('name', e.target.value)} /></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">هاتف العميل</label><input type="tel" className="input input-bordered w-full" required value={f.phone} onChange={e => set('phone', e.target.value)} /></div>
      <div className="col-span-12"><label className="mb-1 block text-sm">ملاحظات</label><input className="input input-bordered w-full" maxLength={500} value={f.notes} onChange={e => set('notes', e.target.value)} /></div>
      <div className="col-span-12"><button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحفظ...' : 'تسجيل الحجز'}</button></div>
    </form>
  );
}
