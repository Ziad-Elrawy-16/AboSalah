import ProductCard from '../ProductCard/ProductCard';
export default function ProductGrid({ items }) {
  if (!items.length) return <div className="text-center text-base-content/60 py-12">لا توجد منتجات مطابقة. جرّب تغيير البحث أو الفلاتر.</div>;
  return <div className="grid grid-cols-12 gap-6">{items.map(p => <div className="col-span-12 sm:col-span-6 lg:col-span-3" key={p._id}><ProductCard product={p} /></div>)}</div>;
}
