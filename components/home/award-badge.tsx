/** Floating "Fortune Best Companies to Work For" medal from the hero. */
const LEAVES: [number, number, number, number, number, number][] = [
  [5.6, 3.1, 2.2, 30.5, 67.0, 140.0],
  [5.6, 3.1, 2.2, 31.4, 62.1, 85.0],
  [5.3, 2.9, 2.1, 20.7, 63.6, 159.0],
  [5.3, 2.9, 2.1, 23.2, 59.2, 104.0],
  [4.9, 2.7, 2.0, 12.6, 57.1, 178.0],
  [4.9, 2.7, 2.0, 16.3, 53.7, 123.0],
  [4.6, 2.5, 1.8, 7.0, 48.3, 197.0],
  [4.6, 2.5, 1.8, 11.6, 46.4, 142.0],
  [4.3, 2.3, 1.7, 4.6, 38.2, 216.0],
  [4.3, 2.3, 1.7, 9.6, 37.8, 161.0],
  [3.9, 2.2, 1.6, 5.6, 27.8, 235.0],
  [3.9, 2.2, 1.6, 10.4, 29.1, 180.0],
  [3.6, 2.0, 1.4, 9.9, 18.4, 254.0],
  [3.6, 2.0, 1.4, 14.0, 21.2, 199.0],
  [5.6, 3.1, 2.2, 41.5, 67.0, 40.0],
  [5.6, 3.1, 2.2, 40.6, 62.1, 95.0],
  [5.3, 2.9, 2.1, 51.3, 63.6, 21.0],
  [5.3, 2.9, 2.1, 48.8, 59.2, 76.0],
  [4.9, 2.7, 2.0, 59.4, 57.1, 2.0],
  [4.9, 2.7, 2.0, 55.7, 53.7, 57.0],
  [4.6, 2.5, 1.8, 65.0, 48.3, -17.0],
  [4.6, 2.5, 1.8, 60.4, 46.4, 38.0],
  [4.3, 2.3, 1.7, 67.4, 38.2, -36.0],
  [4.3, 2.3, 1.7, 62.4, 37.8, 19.0],
  [3.9, 2.2, 1.6, 66.4, 27.8, -55.0],
  [3.9, 2.2, 1.6, 61.6, 29.1, 0.0],
  [3.6, 2.0, 1.4, 62.1, 18.4, -74.0],
  [3.6, 2.0, 1.4, 58.0, 21.2, -19.0],
];

export function AwardBadge() {
  return (
    <div className="floaty award">
      <div className="medal">
        <svg className="laurel" width="76" height="76" viewBox="0 0 72 72" aria-hidden="true">
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFE3A3" />
              <stop offset="1" stopColor="#F5A623" />
            </linearGradient>
          </defs>
          <path d="M35.0 64.0 A28 28 0 0 1 14.6 18.0 M37.0 64.0 A28 28 0 0 0 57.4 18.0" fill="none" stroke="url(#gold)" strokeWidth="1.3" strokeLinecap="round" />
          <g fill="url(#gold)">
            {LEAVES.map(([l, a, b, x, y, r], i) => (
              <path key={i} d={`M0 ${l} C${a} ${b} ${a} -${b} 0 -${l} C-${a} -${b} -${a} ${b} 0 ${l} Z`} transform={`translate(${x} ${y}) rotate(${r})`} />
            ))}
          </g>
        </svg>
        <span className="medal-core">
          <b>#37</b>
        </span>
      </div>
      <div>
        <div className="text-[11px] font-bold tracking-[1.2px] text-[#FFC163]">FORTUNE · ĐÔNG NAM Á 2025</div>
        <div className="mt-0.5 text-base font-semibold whitespace-nowrap text-white">Best Companies to Work For™</div>
        <div className="mt-0.5 text-xs text-lavender">Ngân hàng Việt Nam xếp hạng cao nhất</div>
      </div>
    </div>
  );
}
