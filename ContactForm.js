'use client';
import { useState } from 'react';
import { waLink } from '@/lib/data';

export default function ContactForm() {
  const [n, setN] = useState('');
  const [m, setM] = useState('');
  const [err, setErr] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!n.trim() || !m.trim()) { setErr(true); return; }
    setErr(false);
    window.open(waLink(`Hello, I’m ${n}. ${m}`), '_blank', 'noopener');
  };
  return (
    <div className="card" style={{ maxWidth: 640 }}>
      <h2 style={{ fontSize: '1.6rem' }}>Send a message</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="cn">Your name</label><input id="cn" value={n} onChange={(e) => setN(e.target.value)} autoComplete="name" />
        <label htmlFor="cm">Message</label><textarea id="cm" rows="4" value={m} onChange={(e) => setM(e.target.value)} />
        {err && <p className="err">Enter your name and a message.</p>}
        <button className="btn" style={{ marginTop: 18 }}>Send on WhatsApp</button>
      </form>
    </div>
  );
}
