import api from './api';
import { CONFIG } from '../config';
import * as mock from '../mock/api';

// Real API. To add server-side colour/price filters later, pass them as params here.
const real = {
  list: (params) => api.get('/products', { params }).then(r => r.data),
  get: (id) => api.get(`/products/${id}`).then(r => r.data),
  categories: () => api.get('/categories').then(r => r.data),
  settings: () => api.get('/settings').then(r => r.data),
};
const impl = CONFIG.useMock ? mock : real;

export const list = (params) => impl.list(params);
export const get = (id) => impl.get(id);
export const categories = () => impl.categories();
export const settings = () => impl.settings();

// Loads every page (the API caps a page at 50). The category page filters and paginates client-side.
export async function listAll(params = {}) {
  const first = await impl.list({ ...params, page: 1, limit: 50 });
  const rest = await Promise.all(Array.from({ length: Math.max(0, first.pages - 1) }, (_, i) => impl.list({ ...params, page: i + 2, limit: 50 })));
  return [first, ...rest].flatMap(r => r.items);
}
