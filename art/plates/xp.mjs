// A frozen window dragged by gravity, leaving its trail.
import { plate, n, K, C } from '../lib.mjs';
export default ({ paper, ink, red }) => {
  const pts = []; let x = -40, y = 6, vy = 0;
  while (x < 424) { pts.push([n(x), n(y)]); x += 10.5; vy += 2.1; y += vy; if (y > 142) { y = 142; vy *= -.86; } }
  const step = .075, total = n(pts.length * step + 4.5), pc = t => +(t / total * 100).toFixed(2);
  let css = `.a>*{animation-duration:${total}s;animation-iteration-count:infinite;animation-timing-function:step-end}`;
  const win = pts.map(([a, b], i) => {
    css += `.w${i}{animation-name:w${i}}@keyframes w${i}{0%{opacity:0}${pc(.3 + i * step)}%{opacity:1}97%{opacity:0}}`;
    return `<use xlink:href="#w" x="${a}" y="${b}" class="w${i}"/>`;
  }).join('');
  return plate({
    title: 'Claude XP Theme', line: 'A 2001 desktop for the Claude app.', ground: paper, fg: ink, css,
    art: `<defs><g id="w"><rect x="1.5" y="1.5" width="168" height="122" rx="7" fill="${C}" stroke="${K}" stroke-width="3"/><path d="M3 30V9Q3 3 9 3H162Q168 3 168 9V30Z" fill="${red}"/><path d="M3 30H168" stroke="${K}" stroke-width="3"/><path d="M13 17H70" stroke="${K}" stroke-width="6"/><rect x="146" y="9" width="15" height="15" rx="2" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M150 13L157 20M157 13L150 20" stroke="${K}" stroke-width="2.4"/><path d="M104 9h15v15h-15zM125 9h15v15h-15z" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M107 20h7M128 13h9v8h-9z" fill="none" stroke="${K}" stroke-width="2.2"/><circle cx="34" cy="62" r="14" fill="${red}" stroke="${K}" stroke-width="3"/><path d="M29 57L39 67M39 57L29 67" stroke="${K}" stroke-width="3.4"/><path d="M62 56H146M62 69H120" stroke="${K}" stroke-width="5"/><rect x="61" y="90" width="50" height="20" rx="3" fill="${C}" stroke="${K}" stroke-width="2.6"/><path d="M76 100H96" stroke="${K}" stroke-width="4.5"/></g></defs><g class="a">${win}</g>`,
  });
};
