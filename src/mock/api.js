// Same function names and response shapes as services/productService.js (real API), backed by sample data.
import { PRODUCTS, CATEGORIES, SETTINGS } from './data';
const delay = (v) => new Promise(r => setTimeout(() => r(v), 120));
const notFound = () => Promise.reject({ isAxiosError: true, response: { status: 404, data: { message: 'المنتج غير موجود' } } });

export const list = ({ category, search, size, sort, featured, available, page = 1, limit = 12 } = {}) => {
  const isTrue = (v) => v === true || v === 'true';
  let a = PRODUCTS.filter(p => (!category || p.category.slug === category) && (!search || p.name.includes(search))
    && (!size || p.sizes.some(s => s.size === String(size) && s.stock > 0)) && (!isTrue(featured) || p.isFeatured) && (!isTrue(available) || p.isAvailable));
  if (sort === 'price_asc') a = [...a].sort((x, y) => x.price - y.price);
  if (sort === 'price_desc') a = [...a].sort((x, y) => y.price - x.price);
  const pages = Math.ceil(a.length / limit);
  return delay({ items: a.slice((page - 1) * limit, page * limit), total: a.length, page, pages });
};
export const get = (id) => { const p = PRODUCTS.find(x => x._id === id); return p ? delay(p) : notFound(); };
export const categories = () => delay(CATEGORIES);
export const settings = () => delay(SETTINGS);
