'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { BANK, MOMO_NAME, MOMO_NUMBER, money, waLink } from '@/lib/data';

export default function Confirmation() {
  const { order: o, ready, show } = useCart();
  if (!ready) return <div className="wrap"><section><h1>Order</h1></section></div>;
  if (!o) return (
    <div className="wrap"><section>
      <h1>No recent order</h1><p>Start an order from the menu.</p><Link className="btn" href="/menu">View menu</Link>
    </section></div>
  );
  const copy = (t) => navigator.clipboard && navigator.clipboard.writeText(t).then(() => show('Copied'), () => show('Copy failed'));
  const Copy = ({ t }) => (<div className="copy"><span>{t}</span><button type="button" onClick={() => copy(t)}>Copy</button></div>);
  const msg = `Hello Break-a-Fast, I want to place order ${o.id}.\n` +
    o.items.map((i) => `${i.qty} x ${i.name} (${i.variant}, ${i.pack}) = ${money(i.price * i.qty)}`).join('\n') +
    `\nTotal: ${money(o.total)}\n${o.mode}${o.mode === 'Delivery' ? ': ' + o.addr : ''}\nPayment: ${o.pay}${o.pay === 'Mobile Money' ? ' (' + o.net + ')' : ''}\nName: ${o.name}\nPhone: ${o.phone}${o.notes ? '\nNotes: ' + o.notes : ''}`;
  const where = o.mode === 'Delivery' ? 'delivery' : 'collection';
  return (
    <div className="wrap"><section>
      <h1>Almost done</h1>
      <p>Your order <strong>{o.id}</strong> is ready. <strong>Send it to us on WhatsApp so we can start preparing it.</strong></p>
      <a className="btn" href={waLink(msg)}>Send order on WhatsApp</a>
      <div className="card" style={{ marginTop: 28, maxWidth: 640 }}>
        <h3>Order summary</h3>
        {o.items.map((i) => (
          <div className="cartrow" key={i.id + i.variant + i.pack}>
            <span>{i.qty} × {i.name}<br /><span style={{ color: 'var(--muted)' }}>{i.variant}, {i.pack}</span></span>
            <span>{money(i.price * i.qty)}</span>
          </div>
        ))}
        <p className="price" style={{ marginTop: 12 }}>Total {money(o.total)}</p>
        <p>{o.mode}{o.mode === 'Delivery' ? ': ' + o.addr : ''} · Status: {o.status}</p>
      </div>
      <div className="card" style={{ marginTop: 16, maxWidth: 640 }}>
        <h3>How to pay</h3>
        {o.pay === 'Mobile Money' && (<><p>Send <strong>{money(o.total)}</strong> from your {o.net} wallet to:</p><Copy t={MOMO_NUMBER} /><p>Account name: {MOMO_NAME}. Use <strong>{o.id}</strong> as the reference.</p></>)}
        {o.pay === 'Bank Transfer' && (BANK.number
          ? (<><p>Transfer <strong>{money(o.total)}</strong> to:</p><Copy t={BANK.bank + ' · ' + BANK.name} /><Copy t={BANK.number} /><p>Use <strong>{o.id}</strong> as the reference.</p></>)
          : <p>Our bank details will be sent to you on WhatsApp. Use <strong>{o.id}</strong> as the payment reference.</p>)}
        {o.pay.startsWith('Cash') && <p>You will pay <strong>{money(o.total)}</strong> on {where}.</p>}
        <p>We confirm your payment on WhatsApp, then arrange {where}.</p>
      </div>
    </section></div>
  );
}
