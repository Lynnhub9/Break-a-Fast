'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';

const NAV = [['/', 'Home'], ['/menu', 'Menu'], ['/events', 'Events and catering'], ['/about', 'About'], ['/contact', 'Contact']];

export default function Header() {
  const path = (usePathname() || '/').replace(/(.)\/$/, '$1');
  const { count } = useCart();
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/">Break-a-Fast<small>Bistro and Bar</small></Link>
        <nav aria-label="Main">
          {NAV.map(([href, t]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{t}</Link>)}
        </nav>
        <Link className="cartbtn" href="/checkout">Cart ({count})</Link>
      </div>
    </header>
  );
}
