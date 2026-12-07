export default function Swirl({ color, className }) {
  let d = 'M50 50';
  for (let i = 0; i <= 260; i++) {
    const a = i * 0.09, r = 1.6 + a * 1.9;
    d += ' L' + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1);
  }
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Cinnamon roll">
      <circle cx="50" cy="50" r="47" fill="var(--dough)" />
      <circle cx="50" cy="50" r="40" fill={color} opacity=".35" />
      <path d={d} fill="none" stroke="#7a3f1d" strokeWidth="3.4" strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}
