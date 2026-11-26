import { Link } from 'react-router-dom';
import CartItemRow from '../../components/CartItemRow/CartItemRow';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import { useCart } from '../../context/CartContext';
import usePageMeta from '../../hooks/usePageMeta';

export default function Cart() {
  usePageMeta('سلة المشتريات');
  const { items, subtotal, hasUnpriced, setQty, remove, clear } = useCart();
  if (items.length === 0) return <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center"><h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold text-start">سلة المشتريات</h1><p className="text-lg">سلتك فارغة.</p><Link to="/men" className="btn btn-primary">تصفح البدل</Link></div>;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">سلة المشتريات</h1>
      <div className="grid grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid gap-4 content-start col-span-12">
          {items.map(i => <CartItemRow key={i.key} item={i} onQty={setQty} onRemove={remove} />)}
          <div className="flex justify-between"><Link to="/men">← متابعة التسوق</Link><button type="button" className="btn btn-link text-error p-0" onClick={clear}>تفريغ السلة</button></div>
        </div>
        <div className="lg:col-span-4 col-span-12"><OrderSummary items={items} subtotal={subtotal} hasUnpriced={hasUnpriced}><Link to="/checkout" className="btn btn-primary w-full">إتمام الطلب</Link></OrderSummary></div>
      </div>
    </div>
  );
}
