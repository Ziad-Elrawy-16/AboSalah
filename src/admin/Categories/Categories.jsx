import { useState } from 'react';
import toast from 'react-hot-toast';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import useFetch from '../../hooks/useFetch';
import usePageMeta from '../../hooks/usePageMeta';
import { useSite } from '../../context/SiteContext';
import { categories } from '../../services/productService';
import { saveCategory, deleteCategory } from '../../services/adminService';
import { errMsg } from '../../utils/errors';

const EMPTY = { name: '', slug: '', description: '' };
export default function Categories() {
  usePageMeta('إدارة التصنيفات');
  const { refresh } = useSite();
  const [tick, setTick] = useState(0), [f, setF] = useState(EMPTY), [editId, setEditId] = useState(null), [target, setTarget] = useState(null), [busy, setBusy] = useState(false);
  const { data, loading, error } = useFetch(categories, [tick]);
  const reset = () => { setF(EMPTY); setEditId(null); };
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await saveCategory(editId, f); toast.success('تم الحفظ'); reset(); setTick(t => t + 1); refresh(); } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); }
  };
  const remove = async () => {
    setBusy(true);
    try { await deleteCategory(target._id); toast.success('تم الحذف'); setTick(t => t + 1); refresh(); } catch (err) { toast.error(errMsg(err)); } finally { setBusy(false); setTarget(null); }
  };
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">التصنيفات</h1>
      <form onSubmit={submit} className="rounded-box border border-base-300 bg-base-100 p-4 grid grid-cols-12 gap-2 mb-6">
        <div className="md:col-span-4 col-span-12"><input className="input input-bordered w-full" required placeholder="الاسم" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
        <div className="md:col-span-3 col-span-12"><input className="input input-bordered w-full" required dir="ltr" pattern="[a-z0-9\-]+" placeholder="slug (men, kids...)" title="حروف إنجليزية صغيرة وأرقام و -" value={f.slug} onChange={e => setF({ ...f, slug: e.target.value })} /></div>
        <div className="md:col-span-3 col-span-12"><input className="input input-bordered w-full" placeholder="الوصف" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></div>
        <div className="md:col-span-2 flex gap-1 col-span-12"><button className="btn btn-primary grow" disabled={busy}>{editId ? 'تحديث' : 'إضافة'}</button>{editId && <button type="button" className="btn btn-outline btn-primary" onClick={reset}>إلغاء</button>}</div>
        <div className="mt-1 block text-xs text-base-content/60">صفحتا "بدل رجالي" و"بدل أطفال" تعتمدان على slug: <code>men</code> و<code>kids</code>. لا تغيّرهما.</div>
      </form>
      {loading ? <LoadingSpinner /> : error ? <div className="alert alert-error">{error}</div> : (
        <div className="rounded-box border border-base-300 bg-base-100 p-4 p-0"><table className="table align-middle mb-0"><thead><tr><th>الاسم</th><th>slug</th><th>الوصف</th><th /></tr></thead>
          <tbody>{data.map(c => <tr key={c._id}><td>{c.name}</td><td dir="ltr" className="text-end">{c.slug}</td><td className="text-sm">{c.description}</td>
            <td className="whitespace-nowrap"><button className="btn btn-sm btn-outline btn-primary me-1" onClick={() => { setEditId(c._id); setF({ name: c.name, slug: c.slug, description: c.description || '' }); }}>تعديل</button><button className="btn btn-sm btn-outline btn-error" onClick={() => setTarget(c)}>حذف</button></td></tr>)}</tbody></table></div>
      )}
      <ConfirmModal show={!!target} title="حذف التصنيف" message={`حذف "${target?.name}"؟ لا يمكن حذف تصنيف مرتبط بمنتجات.`} confirmText="حذف" busy={busy} onConfirm={remove} onCancel={() => setTarget(null)} />
    </>
  );
}
