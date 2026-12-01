import { useEffect, useRef, useState } from 'react';

export interface Bar {
  key: string;
  label: string; // tick label, e.g. "1 Dec"
  long: string; // tooltip title, e.g. "Mon 1 Dec"
  value: number;
}

/** Clean y-axis maximum and 3–4 tick steps. */
function ticks(max: number) {
  if (max <= 0) return { top: 4, step: 1 };
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  return { top: Math.ceil(max / step) * step, step };
}

/**
 * Single-series column chart: thin columns (≤ 24px), 4px rounded tops, square at the baseline,
 * hairline grid, hover/focus tooltip. One series, so no legend; the heading names it.
 */
export default function BarChart({ data, unit, height = 220 }: { data: Bar[]; unit: string; height?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const pad = { l: 34, r: 8, t: 12, b: 26 };
  const w = Math.max(width - pad.l - pad.r, 50);
  const h = height - pad.t - pad.b;
  const max = Math.max(...data.map((d) => d.value), 0);
  const { top, step } = ticks(max);
  const band = w / Math.max(data.length, 1);
  const barW = Math.min(24, Math.max(band - 2, 2));
  const y = (v: number) => pad.t + h - (v / top) * h;
  const every = Math.ceil(data.length / Math.max(Math.floor(w / 56), 1));
  const r = Math.min(4, barW / 2);

  const bar = (v: number, x: number) => {
    const y0 = pad.t + h;
    const y1 = y(v);
    if (v <= 0) return '';
    const rr = Math.min(r, y0 - y1);
    return `M${x},${y0} V${y1 + rr} Q${x},${y1} ${x + rr},${y1} H${x + barW - rr} Q${x + barW},${y1} ${x + barW},${y1 + rr} V${y0} Z`;
  };

  const hv = hover !== null ? data[hover] : null;
  const hx = hover !== null ? pad.l + band * hover + band / 2 : 0;

  return (
    <div className="chart" ref={wrap} onMouseLeave={() => setHover(null)}>
      <svg width={width} height={height} role="img" aria-label={`${unit} per day`}>
        {Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step).map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={pad.l + w} y1={y(v)} y2={y(v)} className="grid" />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="tick">
              {v.toLocaleString()}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + band * i + (band - barW) / 2;
          return (
            <g key={d.key}>
              <path d={bar(d.value, x)} className={`bar${hover === i ? ' on' : ''}`} />
              {i % every === 0 && (
                <text x={pad.l + band * i + band / 2} y={height - 8} textAnchor="middle" className="tick">
                  {d.label}
                </text>
              )}
              {/* hit target: the whole band, full height */}
              <rect
                x={pad.l + band * i}
                y={pad.t}
                width={band}
                height={h}
                fill="transparent"
                tabIndex={0}
                aria-label={`${d.long}: ${d.value} ${unit}`}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              />
            </g>
          );
        })}
      </svg>
      {hv && (
        <div className="tip" style={{ left: Math.min(Math.max(hx, 70), width - 70), top: Math.max(y(hv.value) - 54, 0) }}>
          <strong>{hv.value.toLocaleString()}</strong> {unit}
          <span>{hv.long}</span>
        </div>
      )}
    </div>
  );
}
