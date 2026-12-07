import ProductCard from '@/components/ProductCard';
import { P, WA } from '@/lib/data';

export const metadata = { title: 'Menu' };
const LOCAL = ['Tea and bread', 'Coffee and pastries', 'Waakye', 'Hausa koko', 'Rice water', 'Porridge', 'Local breakfast combos'];
const CONT = ['Toast and eggs', 'Pancakes', 'Sausages and eggs', 'Breakfast sandwiches', 'Coffee specials'];

export default function Menu() {
  const cats = [...new Set(P.map((p) => p.cat))];
  return (
    <div className="wrap"><section>
      <h1>Menu</h1>
      <p>All prices in Ghana cedis. Add items to your cart, then choose delivery or collection and how you want to pay.</p>
      {cats.map((c) => (
        <div key={c}>
          <h2 style={{ marginTop: 40 }}>{c}</h2>
          <div className="grid">{P.filter((p) => p.cat === c).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      ))}
      <h2 style={{ marginTop: 48 }}>Breakfast</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
        <div className="card"><h3>Local</h3><ul className="chips">{LOCAL.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="card"><h3>Continental</h3><ul className="chips">{CONT.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <p style={{ marginTop: 16 }}>Breakfast prices change with the order. <a href={`https://wa.me/${WA}?text=${encodeURIComponent('Hello, I would like to order breakfast.')}`}>Ask on WhatsApp</a> for today’s prices.</p>
    </section></div>
  );
}
