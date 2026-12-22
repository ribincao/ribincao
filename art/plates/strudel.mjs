// Euclidean rhythms, the "(3,8)" of Strudel, on rings that pass one playhead.
import { plate, n, range, TAU, K, C } from '../lib.mjs';
const X = 408, Y = 148;
const euclid = (k, m) => range(m, i => (i * k) % m < k);
export default ({ red }) => {
  const rings = [[3, 8, 46, 8], [5, 8, 78, 12], [7, 16, 108, 16], [9, 16, 136, 24]]; // onsets, steps, radius, seconds a turn
  let css = '@keyframes o{to{transform:rotate(-360deg)}}@keyframes q{0%{transform:scale(1.9);fill:' + red + '}14%,100%{transform:none;fill:' + C + '}}.q{transform-box:fill-box;transform-origin:center}', art = '';
  rings.forEach(([k, m, r, sec], j) => {
    css += `.o${j}{animation:o ${sec}s linear infinite}.o${j} .q{animation:q ${sec}s linear infinite}`;
    art += `<circle r="${r}" fill="none" stroke="${C}" stroke-opacity=".28" stroke-width="1.6"/><g class="o${j}">` + euclid(k, m).map((on, i) => {
      const a = i / m * TAU, x = n(r * Math.sin(a)), y = n(-r * Math.cos(a));
      return on ? `<circle class="q" cx="${x}" cy="${y}" r="7" fill="${C}" style="animation-delay:${n(i / m * sec - sec)}s"/>` : `<circle cx="${x}" cy="${y}" r="2.6" fill="${C}" fill-opacity=".6"/>`;
    }).join('') + '</g>';
  });
  return plate({
    title: 'Strudel Dreamcore', line: 'Slow, drifting music, written as code.', ground: K, fg: C, css,
    art: `<g transform="translate(${X} ${Y})"><path d="M0 -22V-160" stroke="${red}" stroke-width="4"/><circle r="14" fill="${red}"/>${art}</g>`,
  });
};
