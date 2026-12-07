import { USP } from '@/lib/data';

export const metadata = { title: 'About' };
const SOON = ['Doughnuts', 'Meat pies', 'Sausage rolls', 'Mini pizza', 'Frozen samosas', 'Chicken wings', 'Dessert cups', 'Cheesecakes', 'Cookies', 'Beverages'];

export default function About() {
  return (
    <div className="wrap"><section>
      <h1>About Break-a-Fast</h1>
      <p>Break-a-Fast Bistro and Bar is more than a restaurant. It is a growing food brand delivering handcrafted pastries, signature cinnamon rolls, frozen snacks, breakfast solutions and event catering, made to bring people together through great food.</p>
      <div className="grid" style={{ marginTop: 24 }}>
        <div className="card"><h3>Our mission</h3><p>To deliver high-quality handcrafted food that brings comfort, convenience and satisfaction to every customer.</p></div>
        <div className="card"><h3>Our vision</h3><p>To be a leading local food brand known for innovative pastries, frozen snacks, breakfast specialties and catering excellence.</p></div>
      </div>
      <h2 style={{ marginTop: 40 }}>What sets us apart</h2>
      <ul className="usp">{USP.slice(0, 6).map((x) => <li key={x}>{x}</li>)}</ul>
      <h2 style={{ marginTop: 40 }}>Coming soon</h2>
      <ul className="chips">{SOON.map((x) => <li key={x}>{x}</li>)}</ul>
    </section></div>
  );
}
