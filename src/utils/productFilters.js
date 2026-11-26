// Pure filtering helpers for the category page (easy to test, easy to replace with server-side filters).
export const INITIAL_FILTERS = { search: '', color: '', size: '', minPrice: '', maxPrice: '', sort: '' };

export function buildOptions(items) {
  const colors = new Map(), sizes = new Set();
  let maxPrice = 0;
  items.forEach(p => {
    (p.colors || []).forEach(c => colors.set(c.name, c));
    p.sizes.forEach(s => { if (s.stock > 0) sizes.add(s.size); });
    maxPrice = Math.max(maxPrice, p.price || 0);
  });
  return { colors: [...colors.values()], sizes: [...sizes].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })), maxPrice };
}

export function applyFilters(items, { search, color, size, minPrice, maxPrice, sort }) {
  const q = search.trim().toLowerCase(), min = Number(minPrice) || 0, max = Number(maxPrice) || Infinity, priced = min > 0 || max < Infinity;
  const out = items.filter(p =>
    (!q || p.name.toLowerCase().includes(q))
    && (!color || (p.colors || []).some(c => c.name === color))
    && (!size || p.sizes.some(s => s.size === size && s.stock > 0))
    && (!priced || (p.price > 0 && p.price >= min && p.price <= max))); // "price in store" items can't match a price range
  if (sort === 'price_asc') out.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') out.sort((a, b) => b.price - a.price);
  return out;
}
