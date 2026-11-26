import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ShoppingBag } from 'lucide-react';
import BookingForm from '../../components/BookingForm/BookingForm';
import ColorPicker from '../../components/ColorPicker/ColorPicker';
import QuantityInput from '../../components/QuantityInput/QuantityInput';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import { get } from '../../services/productService';
import { formatPrice, waLink } from '../../utils/labels';
import { useSite } from '../../context/SiteContext';
import { useCart } from '../../context/CartContext';
import { categoryPath } from '../../utils/categories';

export default function ProductDetails() {
  const { id } = useParams();
  return <ProductView key={id} id={id} />; // a new product starts with fresh selections
}

function ProductView({ id }) {
  const { data: p, loading, error } = useFetch(() => get(id), [id]);
  const { settings } = useSite(), { addItem } = useCart();
  const [img, setImg] = useState(0), [size, setSize] = useState(''), [color, setColor] = useState(''), [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false), [done, setDone] = useState(null);
  const formRef = useRef(null);
  usePageMeta(p?.name || 'تفاصيل المنتج', p?.description);
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="mx-auto w-full max-w-6xl px-4 py-12"><div className="alert alert-error">{error}</div><Link to="/">العودة للرئيسية</Link></div>;

  const colors = p.colors || [];
  const inStock = p.isAvailable && p.totalStock > 0;
  const stock = size ? (p.sizes.find(s => s.size === size)?.stock ?? 0) : p.totalStock;
  const pickSize = (s) => { setSize(s); setQty(1); };
  const startBooking = () => { setOpen(true); setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); };
  const addToCart = () => {
    if (p.sizes.length && !size) return toast.error('اختر المقاس أولًا');
    if (colors.length && !color) return toast.error('اختر اللون أولًا');
    const { capped } = addItem({ product: p, size, color, qty });
    toast.success(capped ? 'أُضيفت بحد الكمية المتاحة' : 'تمت الإضافة إلى السلة');
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <nav className="text-sm mb-4">{p.category ? <Link to={categoryPath(p.category.slug)}>{p.category.name}</Link> : 'المنتجات'} / {p.name}</nav>
      <div className="grid grid-cols-12 gap-6">
        <div className="md:col-span-6 col-span-12">
          <div className="relative aspect-[4/5] bg-base-200 aspect-[4/5] border border-base-300">{p.images[img] ? <img src={p.images[img]} alt={p.name} /> : <div className="grid h-full place-items-center font-serif text-xl text-primary">مصطفى للبدل</div>}</div>
          {p.images.length > 1 && <div className="flex gap-2 mt-2 flex-wrap">{p.images.map((src, i) => <button key={src} className={`h-16 w-16 overflow-hidden border-2 border-base-300 p-0 [&_img]:h-full [&_img]:w-full [&_img]:object-cover ${i === img ? 'border-primary ring-2 ring-primary' : ''}`} onClick={() => setImg(i)} aria-label={`صورة ${i + 1}`}><img src={src} alt="" /></button>)}</div>}
        </div>
        <div className="md:col-span-6 col-span-12">
          <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">{p.name}</h1>
          <div className="text-xl font-semibold text-primary">{formatPrice(p.price)}</div>
          <span className={`badge ${inStock ? 'badge-success text-white' : 'badge-error text-white'} mb-4`}>{inStock ? 'متوفر' : 'غير متوفر'}</span>
          <p className="whitespace-pre-line">{p.description}</p>
          {colors.length > 0 && <><h2 className="text-base font-semibold">اللون</h2><div className="mb-4"><ColorPicker colors={colors} value={color} onChange={setColor} /></div></>}
          <h2 className="text-base font-semibold">المقاسات والكميات</h2>
          <div className="flex flex-wrap gap-2 mb-2">
            {p.sizes.map(s => (
              <button key={s.size} disabled={s.stock < 1} className={`flex min-w-[74px] flex-col items-center rounded border border-base-300 bg-base-100 px-3 py-1 text-base-content [&_small]:text-primary disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${size === s.size ? 'border-primary ring-2 ring-primary' : ''}`} onClick={() => pickSize(s.size)}>
                <strong>{s.size}</strong><small>{s.stock > 0 ? `${s.stock} قطعة` : 'نفدت'}</small>
              </button>))}
          </div>
          <div className="text-sm text-base-content/60 mb-4">إجمالي المتاح: {p.totalStock} قطعة</div>
          {inStock && (
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <QuantityInput value={qty} max={stock || 1} onChange={n => setQty(Math.min(Math.max(1, n), stock || 1))} />
              <button type="button" className="btn btn-primary btn-lg" onClick={addToCart}><ShoppingBag size={18} /> أضف إلى السلة</button>
            </div>)}
          {done ? (
            <div className="alert alert-success" role="status">
              <h3 className="text-lg font-semibold">تم الحجز بنجاح</h3>
              <div>رقم الحجز: <strong dir="ltr">{done.bookingReference}</strong></div>
              <div>الموعد: {done.appointmentDate} – <span dir="ltr">{done.appointmentTime}</span></div>
              <Link to="/my-bookings" className="btn btn-secondary btn-sm mt-2">عرض حجوزاتي</Link>
              {settings.whatsapp && <a className="btn btn-outline btn-primary btn-sm mt-2 ms-2" target="_blank" rel="noreferrer" href={waLink(settings.whatsapp, `مرحبًا، حجزت موعد قياس.\nرقم الحجز: ${done.bookingReference}\nالمنتج: ${p.name}\nالمقاس: ${done.selectedSize}\nالموعد: ${done.appointmentDate} ${done.appointmentTime}`)}>أرسل تفاصيل الحجز للمحل على واتساب</a>}
            </div>
          ) : (
            <>
              {!open && <button className="btn btn-outline btn-primary" disabled={!inStock} onClick={startBooking}>أو احجز موعد قياس في المحل</button>}
              <div ref={formRef}>{open && <BookingForm product={p} size={size} onSizeChange={pickSize} onSuccess={setDone} />}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
