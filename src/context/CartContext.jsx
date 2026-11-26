import { createContext, useContext, useEffect, useState } from 'react';

// UI-only cart: lives in the browser (localStorage). Nothing is sent anywhere until checkout.
const KEY = 'cart';
const CartContext = createContext(null);
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, setItems] = useState(read);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ } }, [items]);

  // Adds a line (same product + size + colour merges). Quantity never exceeds the stock we know about.
  const addItem = ({ product, size = '', color = '', qty = 1 }) => {
    const stock = size ? (product.sizes.find(s => s.size === size)?.stock ?? 0) : product.totalStock;
    const key = [product._id, size, color].join('|');
    const found = items.find(i => i.key === key);
    const want = (found?.qty || 0) + qty, next = Math.min(want, Math.max(stock, 1));
    const line = { key, productId: product._id, name: product.name, price: product.price, image: product.images?.[0] || '', size, color, qty: next, stock };
    setItems(found ? items.map(i => (i.key === key ? line : i)) : [...items, line]);
    return { capped: next < want };
  };
  const setQty = (key, qty) => setItems(items.map(i => (i.key === key ? { ...i, qty: Math.min(Math.max(1, qty), i.stock || 99) } : i)));
  const remove = (key) => setItems(items.filter(i => i.key !== key));
  const clear = () => setItems([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + (i.price > 0 ? i.price * i.qty : 0), 0);
  const hasUnpriced = items.some(i => !(i.price > 0));
  return <CartContext.Provider value={{ items, count, subtotal, hasUnpriced, addItem, setQty, remove, clear }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
