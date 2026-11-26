import { Minus, Plus } from 'lucide-react';
export default function QuantityInput({ value, max = 99, onChange }) {
  return (
    <div className="join border border-base-300 bg-base-100" role="group" aria-label="الكمية">
      <button type="button" className="btn btn-ghost btn-sm join-item" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="تقليل الكمية"><Minus size={14} /></button>
      <span className="join-item grid min-w-10 place-items-center font-bold" aria-live="polite">{value.toLocaleString('ar-EG')}</span>
      <button type="button" className="btn btn-ghost btn-sm join-item" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="زيادة الكمية"><Plus size={14} /></button>
    </div>
  );
}
