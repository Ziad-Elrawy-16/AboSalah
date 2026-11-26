import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import { useSite } from '../../context/SiteContext';
import { settings } from '../../services/productService';
import { saveSettings } from '../../services/adminService';
import { errMsg } from '../../utils/errors';

const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export default function Settings() {
  usePageMeta('إعدادات المتجر');
  const { refresh } = useSite();
  const { data, loading, error } = useFetch(settings, []);
  const [f, setF] = useState(null), [busy, setBusy] = useState(false), [newDate, setNewDate] = useState('');
  useEffect(() => { if (data) setF({ ...data, closedDates: data.closedDates || [], bookingWindowDays: data.bookingWindowDays ?? 30, social: { facebook: '', instagram: '', tiktok: '', ...(data.social || {}) } }); }, [data]);
  if (loading || (!f && !error)) return <LoadingSpinner />;
  if (error) return <div className="alert alert-error">{error}</div>;
  const bind = (k) => ({ value: f[k] ?? '', onChange: e => setF({ ...f, [k]: e.target.value }) });
  const social = (k) => ({ value: f.social[k] || '', dir: 'ltr', onChange: e => setF({ ...f, social: { ...f.social, [k]: e.target.value } }) });
  const toggleDay = (i) => setF({ ...f, closedWeekdays: f.closedWeekdays.includes(i) ? f.closedWeekdays.filter(d => d !== i) : [...f.closedWeekdays, i] });
  const addDate = () => { if (!newDate || f.closedDates.includes(newDate)) return; setF({ ...f, closedDates: [...f.closedDates, newDate].sort() }); setNewDate(''); };
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try {
      const { storeName, logo, phone, whatsapp, address, social: sc, workingHours, openTime, closeTime, closedWeekdays, closedDates } = f;
      await saveSettings({ storeName, logo, phone, whatsapp, address, social: sc, workingHours, openTime, closeTime, closedWeekdays, closedDates, bookingWindowDays: Number(f.bookingWindowDays) || 30, slotDurationMinutes: Number(f.slotDurationMinutes) || 30 });
      toast.success('تم حفظ الإعدادات'); refresh();
    } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="rounded-box border border-base-300 bg-base-100 p-4 grid max-w-4xl grid-cols-12 gap-4">
      <h1 className="text-2xl font-bold">إعدادات المتجر</h1>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">اسم المتجر</label><input className="input input-bordered w-full" {...bind('storeName')} /></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">رابط الشعار</label><input className="input input-bordered w-full" dir="ltr" placeholder="https://..." {...bind('logo')} /></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">الهاتف</label><input className="input input-bordered w-full" dir="ltr" {...bind('phone')} /></div>
      <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">واتساب (بالرمز الدولي)</label><input className="input input-bordered w-full" dir="ltr" placeholder="2010xxxxxxxx" {...bind('whatsapp')} /></div>
      <div className="col-span-12"><label className="mb-1 block text-sm">العنوان</label><input className="input input-bordered w-full" {...bind('address')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">فيسبوك</label><input className="input input-bordered w-full" {...social('facebook')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">إنستجرام</label><input className="input input-bordered w-full" {...social('instagram')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">تيك توك</label><input className="input input-bordered w-full" {...social('tiktok')} /></div>
      <div className="col-span-12"><label className="mb-1 block text-sm">مواعيد العمل (نص يظهر للزوار)</label><input className="input input-bordered w-full" placeholder="يوميًا من 11 صباحًا حتى 10 مساءً" {...bind('workingHours')} /></div>
      <h2 className="text-base font-semibold mt-4">مواعيد الحجز</h2>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">بداية العمل</label><input type="time" className="input input-bordered w-full" {...bind('openTime')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">نهاية العمل</label><input type="time" className="input input-bordered w-full" {...bind('closeTime')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">مدة الموعد (دقيقة)</label><input type="number" min="10" step="5" className="input input-bordered w-full" {...bind('slotDurationMinutes')} /></div>
      <div className="md:col-span-4 col-span-12"><label className="mb-1 block text-sm">أقصى مدة للحجز مقدمًا (يوم)</label><input type="number" min="1" max="365" className="input input-bordered w-full" value={f.bookingWindowDays} onChange={e => setF({ ...f, bookingWindowDays: e.target.value })} /></div>
      <div className="col-span-12"><label className="mb-1 block text-sm block">أيام إجازة محددة (أعياد، سفر، جرد)</label>
        <div className="flex gap-2 mb-2"><input type="date" className="input input-bordered w-full max-w-[220px]" value={newDate} onChange={e => setNewDate(e.target.value)} /><button type="button" className="btn btn-outline btn-primary" onClick={addDate}>إضافة</button></div>
        <div className="flex flex-wrap gap-2">{f.closedDates.map(d => <button type="button" key={d} className="btn btn-sm btn-outline" onClick={() => setF({ ...f, closedDates: f.closedDates.filter(x => x !== d) })} aria-label={`إزالة ${d}`}>{d} ×</button>)}</div></div>
      <div className="col-span-12"><label className="mb-1 block text-sm block">أيام الإجازة (لا تُحجز فيها مواعيد)</label>
        <div className="flex flex-wrap gap-4">{DAYS.map((d, i) => <div className="flex items-center gap-2" key={d}><input id={`d${i}`} type="checkbox" className="checkbox checkbox-primary checkbox-sm" checked={f.closedWeekdays.includes(i)} onChange={() => toggleDay(i)} /><label htmlFor={`d${i}`} className="text-sm">{d}</label></div>)}</div></div>
      <div className="col-span-12"><button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحفظ...' : 'حفظ الإعدادات'}</button></div>
    </form>
  );
}
