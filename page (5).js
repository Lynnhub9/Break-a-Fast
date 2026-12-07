import ContactForm from '@/components/ContactForm';
import { PHONE, WA } from '@/lib/data';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <div className="wrap"><section>
      <h1>Contact us</h1>
      <p>The fastest way to reach us is WhatsApp.</p>
      <div className="cta" style={{ margin: '0 0 32px' }}>
        <a className="btn" href={`https://wa.me/${WA}`}>WhatsApp {PHONE}</a>
        <a className="btn alt" href={`tel:${PHONE}`}>Call {PHONE}</a>
        <a className="btn alt" href="https://instagram.com/bistro_bar16">Instagram @bistro_bar16</a>
      </div>
      <ContactForm />
    </section></div>
  );
}
