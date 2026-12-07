'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import { money } from '@/lib/data';

export default function Checkout() {
  const { cart, change, total, placeOrder, ready } = useCart();
  const router = useRouter();
  const [f, setF] = useState({ n: '', p: '', mode: 'Delivery', a: '', pay: 'Mobile Money', nw: 'MTN Mobile Money', nt: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (!ready) return <div className="wrap"><section><h1>Checkout</h1></section></div>;
  if (!cart.length) return (
    <div className="wrap"><section>
      <h1>Your cart is empty</h1>
      <p>Add cinnamon rolls or spring rolls from the menu to start an order.</p>
      <Link className="btn" href="/menu">View menu</Link>
    </section></div>
  );

  const submit = (e) => {
    e.preventDefault();
    if (!f.n.trim() || f.p.replace(/\D/g, '').length < 9) { setErr('Enter your full name and a valid phone number.'); return; }
    if (f.mode === 'Delivery' && !f.a.trim()) { setErr('Enter a delivery address, or choose collection.'); return; }
    placeOrder({
      id: 'BAF-' + Date.now().toString(36).slice(-5).toUpperCase(), items: cart, total,
      name: f.n.trim(), phone: f.p.trim(), mode: f.mode, addr: f.a.trim(), pay: f.pay, net: f.nw, notes: f.nt.trim(),
      status: f.pay.startsWith('Cash') ? 'Cash on delivery' : 'Pending payment',
    });
    router.push('/confirmation/');
  };

  return (
    <div className="wrap"><section>
      <h1>Checkout</h1>
      {cart.map((i, x) => (
        <div className="cartrow" key={i.id + i.variant + i.pack}>
          <div><strong>{i.name}</strong><br /><span style={{ color: 'var(--muted)' }}>{i.variant} · {i.pack} · {money(i.price)}</span></div>
          <div className="qty">
            <button type="button" onClick={() => change(x, -1)} aria-label="Remove one">−</button>
            <span>{i.qty}</span>
            <button type="button" onClick={() => change(x, 1)} aria-label="Add one">+</button>
          </div>
        </div>
      ))}
      <p className="price" style={{ marginTop: 14 }}>Total {money(total)}</p>
      <form onSubmit={submit} noValidate style={{ maxWidth: 640 }}>
        <div className="two">
          <div><label htmlFor="n">Full name</label><input id="n" value={f.n} onChange={set('n')} autoComplete="name" /></div>
          <div><label htmlFor="p">Phone number</label><input id="p" type="tel" value={f.p} onChange={set('p')} autoComplete="tel" /></div>
        </div>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, marginTop: 14 }}>Delivery or collection</legend>
          <div className="opts" style={{ marginTop: 6 }}>
            <label className="opt"><input type="radio" name="mode" value="Delivery" checked={f.mode === 'Delivery'} onChange={set('mode')} />Delivery (fee confirmed on WhatsApp)</label>
            <label className="opt"><input type="radio" name="mode" value="Collection" checked={f.mode === 'Collection'} onChange={set('mode')} />Collection</label>
          </div>
        </fieldset>
        {f.mode === 'Delivery' && (<div><label htmlFor="a">Delivery address</label><textarea id="a" rows="2" value={f.a} onChange={set('a')} autoComplete="street-address" /></div>)}
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, marginTop: 14 }}>Payment method</legend>
          <div className="opts" style={{ marginTop: 6 }}>
            {[['Mobile Money', 'Mobile Money (MTN, Telecel or AirtelTigo)'], ['Bank Transfer', 'Bank transfer'], ['Cash on Delivery/Collection', 'Cash on delivery or collection']].map(([v, t]) => (
              <label className="opt" key={v}><input type="radio" name="pay" value={v} checked={f.pay === v} onChange={set('pay')} />{t}</label>
            ))}
          </div>
        </fieldset>
        {f.pay === 'Mobile Money' && (
          <div><label htmlFor="nw">Your network</label>
            <select id="nw" value={f.nw} onChange={set('nw')}><option>MTN Mobile Money</option><option>Telecel Cash</option><option>AirtelTigo Money</option></select></div>
        )}
        <label htmlFor="nt">Notes (optional)</label><textarea id="nt" rows="2" value={f.nt} onChange={set('nt')} />
        {err && <p className="err">{err}</p>}
        <button className="btn" style={{ marginTop: 18 }}>Place order</button>
      </form>
    </section></div>
  );
}
