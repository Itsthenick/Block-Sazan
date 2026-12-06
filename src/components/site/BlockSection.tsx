/**
 * Drawing of the product: a cross-section of the insulated block —
 * grey concrete shell around a white core with a stepped, interlocking edge.
 */
export default function BlockSection({ className }: { className?: string }) {
  const x0 = 20;
  const step = 40;
  const n = 9;
  const top = (i: number) => (i % 2 === 0 ? 124 : 100);
  const thick = 72;

  let d = `M${x0} ${top(0)}`;
  for (let i = 0; i < n; i++) {
    d += ` H${x0 + step * (i + 1)}`;
    if (i < n - 1) d += ` V${top(i + 1)}`;
  }
  d += ` V${top(n - 1) + thick}`;
  for (let i = n - 1; i >= 0; i--) {
    d += ` H${x0 + step * i}`;
    if (i > 0) d += ` V${top(i - 1) + thick}`;
  }
  d += 'Z';

  return (
    <svg className={`block-section ${className ?? ''}`} viewBox="0 0 600 300" role="img" aria-label="برش بلوک: پوسته‌ی بتنی و هسته‌ی عایق پله‌ای">
      <defs>
        <filter id="bs-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.36" />
        </filter>
      </defs>
      <rect className="bs-shell" x="20" y="40" width="360" height="220" />
      <rect x="20" y="40" width="360" height="220" filter="url(#bs-grain)" opacity=".5" />
      <path className="bs-core" d={d} />
      <g>
        <circle cx="330" cy="70" r="4" fill="#f5f6f3" />
        <path className="bs-line" d="M330 70H430" />
        <text x="515" y="78" textAnchor="middle" direction="rtl">پوسته‌ی بتنی</text>
        <circle cx="330" cy="136" r="4" fill="#232628" stroke="#f5f6f3" strokeWidth="1.5" />
        <path className="bs-line" d="M330 136H430" />
        <text x="515" y="144" textAnchor="middle" direction="rtl">هسته‌ی عایق</text>
      </g>
    </svg>
  );
}
