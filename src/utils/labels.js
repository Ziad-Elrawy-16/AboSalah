// [label, badge class, progress class] — full class names so Tailwind can see them
export const STATUS = {
  pending: ['قيد الانتظار', 'badge-warning', 'progress-warning'],
  confirmed: ['مؤكد', 'badge-success', 'progress-success'],
  completed: ['مكتمل', 'badge-primary', 'progress-primary'],
  cancelled: ['ملغي', 'badge-ghost', 'progress'],
};
export const todayStr = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
export const formatPrice = (n) => (n > 0 ? `${n.toLocaleString('ar-EG')} ج.م` : 'السعر في المحل');
export const dateAfter = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-CA'); };
// WhatsApp links: local Egyptian numbers (01...) are converted to the international format (201...)
export const waNumber = (phone) => { const d = String(phone || '').replace(/\D/g, ''); return d.startsWith('0') ? `20${d.slice(1)}` : d; };
export const waLink = (phone, text) => `https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(text)}`;
