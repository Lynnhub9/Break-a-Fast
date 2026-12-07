'use client';
import { useState } from 'react';
import { useCart } from './CartProvider';
import Swirl from './Swirl';
import { FLAV, PHOTOS, money } from '@/lib/data';

export default function ProductCard({ p }) {
  const { add } = useCart();
  const [v, setV] = useState(p.variants[0]);
  const [o, setO] = useState(0);
  return (
    <article className="card pcard">
      {PHOTOS[p.id] ? <img className="ph" src={PHOTOS[p.id]} alt={p.name} loading="lazy" /> : <Swirl color={FLAV[v]} />}
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      {p.variants.length > 1 && (
        <div>
          <label htmlFor={`v-${p.id}`} style={{ marginTop: 0 }}>Flavour</label>
          <select id={`v-${p.id}`} value={v} onChange={(e) => setV(e.target.value)}>
            {p.variants.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
      )}
      <div>
        <label htmlFor={`o-${p.id}`} style={{ marginTop: 0 }}>Pack size</label>
        <select id={`o-${p.id}`} value={o} onChange={(e) => setO(+e.target.value)}>
          {p.opts.map((x, i) => <option key={x[0]} value={i}>{x[0]} · {money(x[1])}</option>)}
        </select>
      </div>
      <button className="btn" onClick={() => add({ id: p.id, name: p.name, variant: v, pack: p.opts[o][0], price: p.opts[o][1] })}>Add to cart</button>
    </article>
  );
}
