import api from './api';
import { CONFIG } from '../config';
import { formatPrice } from '../utils/labels';

const newRef = () => 'ORD-' + Math.random().toString(16).slice(2, 8).toUpperCase();
export const isValidPhone = (p) => String(p || '').replace(/\D/g, '').length >= 8;

// The order object below is also the body the backend will receive on POST /api/orders.
export function buildOrder({ customer, items, subtotal }) {
  return {
    ref: newRef(),
    customer: { name: customer.name.trim(), phone: customer.phone.trim(), address: customer.address.trim(), notes: customer.notes.trim() },
    items: items.map(i => ({ productId: i.productId, name: i.name, size: i.size, color: i.color, qty: i.qty, price: i.price })),
    subtotal, channel: customer.channel,
  };
}

export function buildWhatsAppMessage(o) {
  const lines = o.items.map((i, n) => `${n + 1}) ${i.name}${i.size ? ` – المقاس ${i.size}` : ''}${i.color ? ` – اللون ${i.color}` : ''} × ${i.qty} = ${i.price > 0 ? formatPrice(i.price * i.qty) : 'السعر في المحل'}`);
  return ['طلب جديد من الموقع', `رقم الطلب: ${o.ref}`, `الاسم: ${o.customer.name}`, `الهاتف: ${o.customer.phone}`,
    o.customer.address ? `العنوان: ${o.customer.address}` : null, '', 'المنتجات:', ...lines, '', `الإجمالي: ${formatPrice(o.subtotal)}`,
    o.customer.notes ? `ملاحظات: ${o.customer.notes}` : null].filter(l => l !== null).join('\n');
}

export const submitOrder = (order) => CONFIG.useMock
  ? new Promise(r => setTimeout(() => r({ ref: order.ref }), 400)) // simulated
  : api.post('/orders', order).then(r => r.data);
