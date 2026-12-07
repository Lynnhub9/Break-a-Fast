import './globals.css';
import Link from 'next/link';
import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import A2HS from '@/components/A2HS';
import { PHONE, WA } from '@/lib/data';

export const metadata = {
  title: { default: 'Break-a-Fast Bistro and Bar | Handcrafted cinnamon rolls, spring rolls and catering', template: '%s | Break-a-Fast Bistro and Bar' },
  description: 'Handcrafted cinnamon rolls, frozen spring rolls, breakfast and event catering. Order online from Break-a-Fast Bistro and Bar. Traditional Flavour. Modern Spirit.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main id="app">{children}</main>
          <footer><div className="wrap">
            <p><strong>Break-a-Fast Bistro and Bar.</strong> Traditional Flavour. Modern Spirit.</p>
            <p>WhatsApp / call <a href={`https://wa.me/${WA}`}>{PHONE}</a> &nbsp; Instagram <a href="https://instagram.com/bistro_bar16">@bistro_bar16</a></p>
          </div></footer>
          <A2HS />
        </CartProvider>
      </body>
    </html>
  );
}
