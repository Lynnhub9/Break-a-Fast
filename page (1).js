import EventForm from '@/components/EventForm';

export const metadata = { title: 'Events and catering' };
const ITEMS = ['Cinnamon rolls', 'Spring rolls', 'Pastry boxes', 'Breakfast packages', 'Refreshment packs'];

export default function Events() {
  return (
    <div className="wrap"><section>
      <h1>Events and catering</h1>
      <p>We cater birthdays, weddings, corporate events, bridal showers, family gatherings and church programmes.</p>
      <ul className="chips">{ITEMS.map((x) => <li key={x}>{x}</li>)}</ul>
      <EventForm />
    </section></div>
  );
}
