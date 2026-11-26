import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Pencil, Trash2, Star, Plus } from 'lucide-react';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import Pager from '../../components/Pager/Pager';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import useDebounce from '../../hooks/useDebounce';
import { list, categories } from '../../services/productService';
import { patchProduct, deleteProduct } from '../../services/adminService';
import { errMsg } from '../../utils/errors';
import { formatPrice } from '../../utils/labels';

export default function Products() {
  usePageMeta('إدارة المنتجات');
  const [f, setF] = useState({ search: '', category: '', page: 1 }), [tick, setTick] = useState(0), [target, setTarget] = useState(null), [busy, setBusy] = useState(false);
  const cats = useFetch(categories, []).data || [];
  const search = useDebounce(f.search);
  const { data, loading, error } = useFetch(() => list({ search: search || undefined, category: f.category || undefined, page: f.page, limit: 10 }), [search, f.category, f.page, tick]);
  const set = (k, v) => setF(p => ({ ...p, [k]: v, page: 1 }));
  const patch = async (p, body) => { try { await patchProduct(p._id, body); setTick(t => t + 1); } catch (e) { toast.error(errMsg(e)); } };
  const remove = async () => {
    setBusy(true);
    try { await deleteProduct(target._id); toast.success('تم حذف المنتج'); setTarget(null); setTick(t => t + 1); }
    catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  return (
    <>
      <div className="flex justify-between items-center mb-4"><h1 className="text-2xl font-bold mb-0">المنتجات</h1><Link to="/admin/products/new" className="btn btn-primary btn-sm"><Plus size={16} /> منتج جديد</Link></div>
      <div className="grid grid-cols-12 gap-2 mb-4">
        <div className="md:col-span-6 col-span-12"><input className="input input-bordered w-full" placeholder="ابحث بالاسم" value={f.search} onChange={e => set('search', e.target.value)} /></div>
        <div className="md:col-span-3 col-span-12"><select className="select select-bordered w-full" value={f.category} onChange={e => set('category', e.target.value)}><option value="">كل التصنيفات</option>{cats.map(c => <option key={c._id} value={c.slug}>{c.name}</option>)}</select></div>
      </div>
      {loading ? <LoadingSpinner /> : error ? <div className="alert alert-error">{error}</div> : (
        <div className="rounded-box border border-base-300 bg-base-100 p-4 p-0"><div className="overflow-x-auto"><table className="table align-middle mb-0">
          <thead><tr><th>المنتج</th><th>التصنيف</th><th>السعر</th><th>المخزون</th><th>متاح</th><th>مميز</th><th /></tr></thead>
          <tbody>
            {data.items.length === 0 && <tr><td colSpan={7} className="text-center text-base-content/60 py-6">لا توجد منتجات.</td></tr>}
            {data.items.map(p => (
              <tr key={p._id}>
                <td><div className="flex items-center gap-2"><div className="relative h-12 w-10 shrink-0 overflow-hidden bg-base-200 [&_img]:h-full [&_img]:w-full [&_img]:object-cover">{p.images[0] && <img src={p.images[0]} alt="" />}</div>{p.name}</div></td>
                <td>{p.category?.name}</td><td>{formatPrice(p.price)}</td>
                <td className="text-sm">{p.totalStock} <span className="text-base-content/60">({p.sizes.map(s => `${s.size}:${s.stock}`).join(' ')})</span></td>
                <td><div className="flex items-center gap-2"><input className="toggle toggle-primary toggle-sm" type="checkbox" checked={p.isAvailable} onChange={e => patch(p, { isAvailable: e.target.checked })} aria-label="متاح" /></div></td>
                <td><button className="btn btn-sm" onClick={() => patch(p, { isFeatured: !p.isFeatured })} aria-label="مميز"><Star size={18} fill={p.isFeatured ? '#C6A15B' : 'none'} color="#C6A15B" /></button></td>
                <td className="text-end whitespace-nowrap"><Link to={`/admin/products/${p._id}/edit`} className="btn btn-sm" aria-label="تعديل"><Pencil size={17} /></Link><button className="btn btn-sm text-error" onClick={() => setTarget(p)} aria-label="حذف"><Trash2 size={17} /></button></td>
              </tr>))}
          </tbody></table></div></div>
      )}
      <Pager page={data?.page} pages={data?.pages} onChange={n => setF(p => ({ ...p, page: n }))} />
      <ConfirmModal show={!!target} title="حذف المنتج" message={`سيتم حذف "${target?.name}" وصوره نهائيًا. هل أنت متأكد؟`} confirmText="حذف" busy={busy} onConfirm={remove} onCancel={() => setTarget(null)} />
    </>
  );
}
