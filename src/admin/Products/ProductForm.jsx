import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { X, Plus } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import { get, categories } from '../../services/productService';
import { saveProduct } from '../../services/adminService';
import { errMsg } from '../../utils/errors';

const EMPTY = { name: '', description: '', category: '', price: 0, isFeatured: false, isAvailable: true };

export default function ProductForm() {
  const { id } = useParams(), navigate = useNavigate();
  usePageMeta(id ? 'تعديل منتج' : 'منتج جديد');
  const cats = useFetch(categories, []);
  const prod = useFetch(() => (id ? get(id) : Promise.resolve(null)), [id]);
  const [f, setF] = useState(EMPTY), [sizes, setSizes] = useState([]), [images, setImages] = useState([]), [files, setFiles] = useState([]), [busy, setBusy] = useState(false);

  useEffect(() => {
    const p = prod.data; if (!p) return;
    setF({ name: p.name, description: p.description, category: p.category?._id || '', price: p.price, isFeatured: p.isFeatured, isAvailable: p.isAvailable });
    setSizes(p.sizes.map(s => ({ ...s }))); setImages(p.images);
  }, [prod.data]);

  if (cats.loading || prod.loading) return <LoadingSpinner />;
  if (prod.error) return <div className="alert alert-error">{prod.error}</div>;
  const setSize = (i, k, v) => setSizes(s => s.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.category) return toast.error('اختر التصنيف');
    if (sizes.some(s => !String(s.size).trim())) return toast.error('اكتب اسم كل مقاس');
    const fd = new FormData();
    Object.entries(f).forEach(([k, v]) => fd.append(k, v));
    fd.append('sizes', JSON.stringify(sizes.map(s => ({ size: String(s.size).trim(), stock: Number(s.stock) || 0 }))));
    if (id) fd.append('keepImages', JSON.stringify(images));
    files.forEach(file => fd.append('images', file));
    setBusy(true);
    try { await saveProduct(id, fd); toast.success('تم حفظ المنتج'); navigate('/admin/products'); }
    catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="rounded-box border border-base-300 bg-base-100 p-4 grid max-w-3xl gap-4">
      <h1 className="text-2xl font-bold">{id ? 'تعديل منتج' : 'منتج جديد'}</h1>
      <div><label className="mb-1 block text-sm">اسم المنتج</label><input className="input input-bordered w-full" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
      <div><label className="mb-1 block text-sm">الوصف</label><textarea className="textarea textarea-bordered w-full" rows={4} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></div>
      <div className="grid grid-cols-12 gap-4">
        <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">التصنيف</label><select className="select select-bordered w-full" required value={f.category} onChange={e => setF({ ...f, category: e.target.value })}><option value="">اختر</option>{cats.data.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
        <div className="md:col-span-6 col-span-12"><label className="mb-1 block text-sm">السعر (0 = السعر في المحل)</label><input type="number" min="0" className="input input-bordered w-full" value={f.price} onChange={e => setF({ ...f, price: e.target.value })} /></div>
      </div>
      <div><label className="mb-1 block text-sm">المقاسات والمخزون</label>
        {sizes.map((s, i) => (
          <div className="flex gap-2 mb-2" key={i}>
            <input className="input input-bordered w-full" placeholder="المقاس (مثل 50)" value={s.size} onChange={e => setSize(i, 'size', e.target.value)} />
            <input type="number" min="0" className="input input-bordered w-full" placeholder="الكمية" value={s.stock} onChange={e => setSize(i, 'stock', e.target.value)} />
            <button type="button" className="btn btn-outline btn-error" onClick={() => setSizes(sizes.filter((_, j) => j !== i))} aria-label="حذف المقاس"><X size={16} /></button>
          </div>))}
        <button type="button" className="btn btn-outline btn-primary btn-sm" onClick={() => setSizes([...sizes, { size: '', stock: 0 }])}><Plus size={14} /> إضافة مقاس</button>
      </div>
      <div><label className="mb-1 block text-sm">الصور</label>
        {images.length > 0 && <div className="flex flex-wrap gap-2 mb-2">{images.map(src => <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-base-200 [&_img]:h-full [&_img]:w-full [&_img]:object-cover !h-24 !w-20" key={src}><img src={src} alt="" /><button type="button" className="absolute start-0.5 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-error text-white" onClick={() => setImages(images.filter(i => i !== src))} aria-label="إزالة الصورة"><X size={12} /></button></div>)}</div>}
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="file-input file-input-bordered w-full" onChange={e => setFiles([...e.target.files].slice(0, 6))} />
        <div className="mt-1 block text-xs text-base-content/60">حتى 6 صور بحجم أقصى 5MB للصورة.</div>
      </div>
      <div className="flex gap-6">
        <div className="flex items-center gap-2"><input id="feat" type="checkbox" className="checkbox checkbox-primary checkbox-sm" checked={f.isFeatured} onChange={e => setF({ ...f, isFeatured: e.target.checked })} /><label htmlFor="feat" className="text-sm">منتج مميز</label></div>
        <div className="flex items-center gap-2"><input id="av" type="checkbox" className="checkbox checkbox-primary checkbox-sm" checked={f.isAvailable} onChange={e => setF({ ...f, isAvailable: e.target.checked })} /><label htmlFor="av" className="text-sm">متاح للحجز</label></div>
      </div>
      <div className="flex gap-2"><button className="btn btn-primary" disabled={busy}>{busy ? 'جاري الحفظ...' : 'حفظ'}</button><button type="button" className="btn btn-outline btn-primary" onClick={() => navigate('/admin/products')}>إلغاء</button></div>
    </form>
  );
}
