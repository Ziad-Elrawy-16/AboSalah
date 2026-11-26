// Sample catalogue used when VITE_USE_MOCK=true. Same shape as the real API responses.
const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16), c = (v) => Math.max(0, Math.min(255, v + amt));
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => c(v).toString(16).padStart(2, '0')).join('');
};
// Draws a suit in the given colour as an inline SVG, so the demo needs no image files.
const suitImage = (hex, variant = 0) => {
  const bg = ['#f1efe9', '#e7e3d8', '#f7f5ef'][variant % 3];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/><path d="M140 70l60 70 60-70 90 55 30 150-50 12v150H70V287l-50-12 30-150z" fill="${hex}"/><path d="M200 140v290M200 140l-45 100 45 60 45-60z" fill="none" stroke="${shade(hex, 45)}" stroke-width="5"/><circle cx="200" cy="340" r="6" fill="${shade(hex, 70)}"/><circle cx="200" cy="385" r="6" fill="${shade(hex, 70)}"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const C = {
  navy: { name: 'كحلي', hex: '#14213D' }, black: { name: 'أسود', hex: '#1a1a1a' }, gray: { name: 'رمادي', hex: '#6b7280' },
  brown: { name: 'بني', hex: '#6b4423' }, royal: { name: 'أزرق ملكي', hex: '#1e40af' }, beige: { name: 'بيج', hex: '#d6c3a1' },
};
export const CATEGORIES = [
  { _id: 'c-men', name: 'بدل رجالي', slug: 'men', description: 'كلاسيك وسموكنج وتصميمات عصرية.' },
  { _id: 'c-kids', name: 'بدل أطفال', slug: 'kids', description: 'أناقة ومقاسات مريحة للصغار.' },
];
const make = (n, cat, name, price, isFeatured, description, sizes, colors) => ({
  _id: `p${n}`, name, description, category: CATEGORIES.find(c => c.slug === cat), price, isFeatured, isAvailable: true,
  sizes: Object.entries(sizes).map(([size, stock]) => ({ size, stock })), colors,
  totalStock: Object.values(sizes).reduce((a, b) => a + b, 0), createdAt: new Date(2026, 10, 20 - n).toISOString(),
  images: [suitImage(colors[0].hex, 0), suitImage(shade(colors[0].hex, -25), 1), suitImage(shade(colors[0].hex, 25), 2)],
});
export const PRODUCTS = [
  make(1, 'men', 'بدلة كلاسيك كحلي', 4500, true, 'بدلة كلاسيك بقصة عصرية وخامة عالية الجودة تناسب العمل والمناسبات.', { 48: 3, 50: 5, 52: 2 }, [C.navy, C.gray]),
  make(2, 'men', 'بدلة سموكنج سوداء', 5200, true, 'مثالية للأفراح والمناسبات الرسمية بتفاصيل أنيقة.', { 50: 4, 52: 3 }, [C.black]),
  make(3, 'men', 'بدلة رمادي فاتح', 4200, false, 'ألوان هادئة للعمل والمقابلات الرسمية.', { 46: 0, 48: 2, 54: 1 }, [C.gray, C.beige]),
  make(4, 'men', 'بدلة بنية ثلاث قطع', 6100, true, 'جاكت وبنطلون وجيليه لإطلالة كاملة.', { 50: 2, 52: 2, 54: 1 }, [C.brown]),
  make(5, 'men', 'بدلة أزرق ملكي', 4800, false, 'لون جريء بقصة ضيقة وخامة مريحة.', {}, [C.royal]),
  make(6, 'men', 'بدلة تفصيل خاص', 0, false, 'تُفصَّل على مقاسك. السعر يُحدد في المحل.', { 50: 1 }, [C.navy]),
  make(7, 'kids', 'بدلة أطفال رمادي', 1800, true, 'بدلة أنيقة ومريحة للأطفال بخامة ناعمة.', { 6: 4, 8: 3, 10: 2 }, [C.gray, C.navy]),
  make(8, 'kids', 'بدلة أطفال كحلي', 1900, false, 'مناسبة للمدرسة والمناسبات العائلية.', { 4: 2, 6: 1, 8: 1 }, [C.navy]),
  make(9, 'kids', 'طقم أطفال للأفراح', 2300, false, 'طقم كامل مع بابيون للأفراح.', { 6: 2, 10: 3 }, [C.black, C.beige]),
];
export const SETTINGS = {
  storeName: '', logo: '', phone: '+20 100 000 0000', whatsapp: '201000000000', address: 'القاهرة، مصر',
  social: { facebook: '', instagram: '', tiktok: '' }, workingHours: 'يوميًا من 11 صباحًا حتى 10 مساءً',
  closedWeekdays: [5], closedDates: [], bookingWindowDays: 30,
};
