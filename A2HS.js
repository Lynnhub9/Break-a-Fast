'use client';
import { useEffect, useState } from 'react';

export default function A2HS() {
  const [show, setShow] = useState(false);
  const [dp, setDp] = useState(null);
  const [ios, setIos] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem('baf-a2hs') === '1'; } catch (e) {}
    if (seen || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const onPrompt = (e) => { e.preventDefault(); setDp(e); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    const t = setTimeout(() => setShow(true), 5000);
    return () => { clearTimeout(t); window.removeEventListener('beforeinstallprompt', onPrompt); };
  }, []);
  const close = () => { try { localStorage.setItem('baf-a2hs', '1'); } catch (e) {} setShow(false); };
  const install = async () => { if (dp) { dp.prompt(); await dp.userChoice.catch(() => {}); } close(); };
  if (!show) return null;
  const how = dp ? 'Install Break-a-Fast on your phone for quick ordering.'
    : ios ? 'Add Break-a-Fast to your home screen: tap the Share button, then “Add to Home Screen”.'
    : 'Add Break-a-Fast to your home screen: open your browser menu, then tap “Add to Home screen”.';
  return (
    <div className="a2hs" role="dialog" aria-label="Add to home screen">
      <p><strong>Order faster next time.</strong> {how}</p>
      <div className="row">
        <button className="btn alt" onClick={close}>Not now</button>
        {dp ? <button className="btn" onClick={install}>Add to home screen</button> : <button className="btn" onClick={close}>Got it</button>}
      </div>
    </div>
  );
}
