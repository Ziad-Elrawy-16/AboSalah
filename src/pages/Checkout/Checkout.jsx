import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import { useCart } from '../../context/CartContext';
import { useSite } from '../../context/SiteContext';
import usePageMeta from '../../hooks/usePageMeta';
import { CONFIG } from '../../config';
import { buildOrder, buildWhatsAppMessage, isValidPhone, submitOrder } from '../../services/orderService';
import { errMsg } from '../../utils/errors';
import { waLink } from '../../utils/labels';

export default function Checkout() {
  usePageMeta('إتمام الطلب');
  const { items, subtotal, hasUnpriced, clear } = useCart();
  const { settings } = useSite();
  const [f, setF] = useState({ name: '', phone: '', address: '', notes: '', channel: 'whatsapp' });
  const [busy, setBusy] = useState(false), [done, setDone] = useState(null);
  const formEnabled = CONFIG.useMock || CONFIG.ordersApi; // the form channel needs POST /api/orders
  const bind = (k) => ({ value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  const finish = (order) => { setDone({ ref: order.ref, channel: order.channel }); clear(); };

  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast.error('اكتب اسمك');
    if (!isValidPhone(f.phone)) return toast.error('اكتب رقم هاتف صحيحًا');
    const order = buildOrder({ customer: f, items, subtotal });
    if (f.channel === 'whatsapp') {
      if (!settings.whatsapp) return toast.error('رقم واتساب المتجر غير مضبوط بعد');
      window.open(waLink(settings.whatsapp, buildWhatsAppMessage(order)), '_blank', 'noopener');
      return finish(order);
    }
    setBusy(true);
    try { const res = await submitOrder(order); finish({ ...order, ref: res?.ref || order.ref }); }
    catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };

  if (done) return (
    <div className="mx-auto w-full max-w-xl px-4 py-12 text-center">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold text-start">تم تجهيز طلبك</h1>
      <div className="alert alert-success" role="status">رقم الطلب: <strong dir="ltr">{done.ref}</strong><div className="text-sm mt-1">{done.channel === 'whatsapp' ? 'أكمل إرسال الرسالة في واتساب وسنتواصل معك لتأكيد الطلب.' : 'وصلنا طلبك وسنتواصل معك قريبًا.'}</div></div>
      <Link to="/" className="btn btn-primary">العودة للرئيسية</Link>
    </div>
  );
  if (items.length === 0) return <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center"><p className="text-lg">سلتك فارغة.</p><Link to="/men" className="btn btn-primary">تصفح البدل</Link></div>;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">إتمام الطلب</h1>
      <div className="grid grid-cols-12 gap-6">
        <form id="checkout-form" onSubmit={submit} className="lg:col-span-8 grid gap-4 content-start col-span-12" noValidate>
          <div className="grid grid-cols-12 gap-4">
            <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm" htmlFor="co-name">الاسم</label><input id="co-name" className="input input-bordered w-full" required {...bind('name')} /></div>
            <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm" htmlFor="co-phone">رقم الهاتف</label><input id="co-phone" type="tel" className="input input-bordered w-full" required {...bind('phone')} /></div>
          </div>
          <div><label className="mb-1 block text-sm" htmlFor="co-addr">العنوان (اختياري)</label><input id="co-addr" className="input input-bordered w-full" {...bind('address')} /></div>
          <div><label className="mb-1 block text-sm" htmlFor="co-notes">ملاحظات (اختياري)</label><textarea id="co-notes" rows={3} className="textarea textarea-bordered w-full" {...bind('notes')} /></div>
          <fieldset className="rounded-box border border-base-300 bg-base-100 p-4"><legend className="text-base font-semibold">طريقة إرسال الطلب</legend>
            <div className="flex items-center gap-2"><input id="ch-wa" type="radio" className="radio radio-primary radio-sm" checked={f.channel === 'whatsapp'} onChange={() => setF({ ...f, channel: 'whatsapp' })} /><label htmlFor="ch-wa" className="text-sm">واتساب (يُفتح برسالة جاهزة فيها تفاصيل الطلب)</label></div>
            <div className="flex items-center gap-2"><input id="ch-form" type="radio" className="radio radio-primary radio-sm" disabled={!formEnabled} checked={f.channel === 'form'} onChange={() => setF({ ...f, channel: 'form' })} /><label htmlFor="ch-form" className="text-sm">إرسال مباشر للمتجر{!formEnabled && ' (يُفعَّل عند ربط الباك إند)'}</label></div>
          </fieldset>
        </form>
        <div className="lg:col-span-4 col-span-12"><OrderSummary items={items} subtotal={subtotal} hasUnpriced={hasUnpriced}><button form="checkout-form" className="btn btn-primary w-full" disabled={busy}>{busy ? 'جاري الإرسال...' : f.channel === 'whatsapp' ? 'إرسال الطلب عبر واتساب' : 'إرسال الطلب'}</button></OrderSummary></div>
      </div>
    </div>
  );
}
