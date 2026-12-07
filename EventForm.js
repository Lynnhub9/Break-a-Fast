'use client';
import { useState } from 'react';
import { waLink } from '@/lib/data';

export default function EventForm() {
  const [f, setF] = useState({ n: '', p: '', t: 'Birthday', d: '', g: '', m: '' });
  const [err, setErr] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.n.trim() || !f.p.trim()) { setErr(true); return; }
    setErr(false);
    window.open(waLink(`Event enquiry\nName: ${f.n}\nPhone: ${f.p}\nEvent: ${f.t}\nDate: ${f.d || 'not set'}\nGuests: ${f.g || 'not set'}\nDetails: ${f.m}`), '_blank', 'noopener');
  };
  return (
    <div className="card" style={{ marginTop: 24, maxWidth: 640 }}>
      <h2 style={{ fontSize: '1.6rem' }}>Tell us about your event</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="en">Your name</label><input id="en" value={f.n} onChange={set('n')} autoComplete="name" />
        <label htmlFor="ep">Phone number</label><input id="ep" type="tel" value={f.p} onChange={set('p')} autoComplete="tel" />
        <div className="two">
          <div><label htmlFor="et">Event type</label>
            <select id="et" value={f.t} onChange={set('t')}>
              {['Birthday', 'Wedding', 'Corporate event', 'Bridal shower', 'Family gathering', 'Church programme', 'Other'].map((x) => <option key={x}>{x}</option>)}
            </select></div>
          <div><label htmlFor="ed">Event date</label><input id="ed" type="date" value={f.d} onChange={set('d')} /></div>
        </div>
        <label htmlFor="eg">Estimated guests</label><input id="eg" type="number" min="1" inputMode="numeric" value={f.g} onChange={set('g')} />
        <label htmlFor="em">What do you need?</label><textarea id="em" rows="4" value={f.m} onChange={set('m')} />
        {err && <p className="err">Enter your name and phone number.</p>}
        <button className="btn" style={{ marginTop: 18 }}>Send enquiry on WhatsApp</button>
      </form>
    </div>
  );
}
