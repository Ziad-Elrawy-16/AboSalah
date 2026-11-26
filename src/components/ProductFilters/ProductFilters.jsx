import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import ColorPicker from '../ColorPicker/ColorPicker';

export default function ProductFilters({ f, onChange, onReset, options, total }) {
  const [open, setOpen] = useState(false); // the filter panel is collapsible on mobile
  const active = f.color || f.size || f.minPrice || f.maxPrice;
  const chip = (on) => `inline-flex items-center rounded-full border bg-base-100 px-3 py-1 text-sm transition ${on ? 'border-primary ring-2 ring-primary' : 'border-base-300'}`;
  return (
    <div className="mb-6">
      <div className="mb-2 grid grid-cols-12 gap-2">
        <div className="col-span-12 md:col-span-6"><input className="input input-bordered w-full" placeholder="ابحث بالاسم" value={f.search} onChange={e => onChange('search', e.target.value)} /></div>
        <div className="col-span-8 md:col-span-4"><select className="select select-bordered w-full" aria-label="الترتيب" value={f.sort} onChange={e => onChange('sort', e.target.value)}><option value="">الأحدث</option><option value="price_asc">السعر: من الأقل</option><option value="price_desc">السعر: من الأعلى</option></select></div>
        <div className="col-span-4 md:hidden"><button type="button" className="btn btn-outline btn-primary w-full" aria-expanded={open} onClick={() => setOpen(o => !o)}><SlidersHorizontal size={16} /> تصفية</button></div>
      </div>
      <div className={`${open ? 'block' : 'hidden'} rounded-box border border-base-300 bg-base-100 p-4 md:block`}>
        <div className="grid grid-cols-12 gap-4">
          {options.colors.length > 0 && <div className="col-span-12 lg:col-span-5"><div className="mb-1 text-sm">اللون</div><ColorPicker colors={options.colors} value={f.color} onChange={n => onChange('color', f.color === n ? '' : n)} /></div>}
          {options.sizes.length > 0 && (
            <div className="col-span-12 lg:col-span-4"><div className="mb-1 text-sm">المقاس</div>
              <div className="flex flex-wrap gap-2">{options.sizes.map(s => <button key={s} type="button" className={chip(f.size === s)} aria-pressed={f.size === s} onClick={() => onChange('size', f.size === s ? '' : s)}>{s}</button>)}</div></div>)}
          <div className="col-span-12 lg:col-span-3"><div className="mb-1 text-sm">السعر (ج.م)</div>
            <div className="flex gap-2"><input type="number" min="0" className="input input-bordered w-full" placeholder="من" aria-label="أقل سعر" value={f.minPrice} onChange={e => onChange('minPrice', e.target.value)} /><input type="number" min="0" className="input input-bordered w-full" placeholder={options.maxPrice ? `حتى ${options.maxPrice}` : 'إلى'} aria-label="أعلى سعر" value={f.maxPrice} onChange={e => onChange('maxPrice', e.target.value)} /></div></div>
        </div>
      </div>
      <div className="mt-2 text-sm text-base-content/60">{total.toLocaleString('ar-EG')} منتج{active && <button type="button" className="btn btn-link btn-sm" onClick={onReset}>مسح الفلاتر</button>}</div>
    </div>
  );
}
