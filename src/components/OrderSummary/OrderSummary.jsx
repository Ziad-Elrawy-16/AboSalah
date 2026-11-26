import { formatPrice } from '../../utils/labels';
export default function OrderSummary({ items, subtotal, hasUnpriced, children }) {
  return (
    <aside className="rounded-box border border-base-300 bg-base-100 p-4 sticky top-24">
      <h2 className="text-lg font-semibold mb-4">ملخص الطلب</h2>
      <div className="flex justify-between mb-1"><span>عدد القطع</span><span>{items.reduce((n, i) => n + i.qty, 0).toLocaleString('ar-EG')}</span></div>
      <div className="flex justify-between font-bold text-xl mb-2"><span>الإجمالي</span><span className="text-primary">{formatPrice(subtotal)}</span></div>
      {hasUnpriced && <div className="text-sm text-base-content/60 mb-2">بعض المنتجات سعرها يُحدد في المحل ولا يدخل في الإجمالي.</div>}
      <div className="text-sm text-base-content/60 mb-4">لا يوجد دفع إلكتروني. نتواصل معك لتأكيد الطلب والدفع عند الاستلام أو في المحل.</div>
      {children}
    </aside>
  );
}
