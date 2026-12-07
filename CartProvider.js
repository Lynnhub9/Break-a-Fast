'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(null);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem('baf-cart') || '[]'));
      setOrder(JSON.parse(localStorage.getItem('baf-order') || 'null'));
    } catch (e) {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem('baf-cart', JSON.stringify(cart)); } catch (e) {}
  }, [cart, ready]);

  const show = useCallback((m) => { setToast(m); setTimeout(() => setToast(''), 2200); }, []);
  const add = (item) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.id === item.id && x.variant === item.variant && x.pack === item.pack);
      if (i > -1) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + 1 }; return n; }
      return [...c, { ...item, qty: 1 }];
    });
    show('Added to cart');
  };
  const change = (i, d) => setCart((c) => c.map((x, k) => (k === i ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0));
  const placeOrder = (o) => {
    setOrder(o); setCart([]);
    try { localStorage.setItem('baf-order', JSON.stringify(o)); } catch (e) {}
  };
  const total = cart.reduce((t, i) => t + i.price * i.qty, 0);
  const count = cart.reduce((n, i) => n + i.qty, 0);
  return (
    <Ctx.Provider value={{ cart, add, change, total, count, order, placeOrder, show, ready }}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  );
}
