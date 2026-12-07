import Link from 'next/link';
import Swirl from '@/components/Swirl';
import ProductCard from '@/components/ProductCard';
import { P, USP } from '@/lib/data';

export default function Home() {
  return (
    <>
      <div className="wrap"><div className="hero">
        <div>
          <h1>Traditional flavour. Modern spirit.</h1>
          <p>Handcrafted cinnamon rolls, frozen spring rolls, breakfast and event catering from Break-a-Fast Bistro and Bar.</p>
          <div className="cta"><Link className="btn" href="/menu">Order now</Link><Link className="btn alt" href="/events">Plan an event</Link></div>
        </div>
        <Swirl color="#e8587a" className="swirl" />
      </div></div>
      <div className="wrap">
        <section>
          <h2>Our signature rolls</h2>
          <div className="grid">{[P[0], P[1]].map((p) => <ProductCard key={p.id} p={p} />)}</div>
          <p style={{ marginTop: 20 }}><Link href="/menu">See the full menu</Link> including frozen spring rolls and breakfast.</p>
        </section>
        <section><div className="soft"><h2>Why customers choose us</h2><ul className="usp">{USP.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
        <section>
          <h2>Birthdays, weddings, offices and churches</h2>
          <p>Bulk orders of cinnamon rolls, spring rolls, pastry boxes, breakfast packages and refreshment packs.</p>
          <Link className="btn" href="/events">Send an enquiry</Link>
        </section>
      </div>
    </>
  );
}
