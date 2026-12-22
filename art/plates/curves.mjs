// Four functions sampled at the same parameter, so each one can turn into the next.
import { plate, text, n, range, TAU } from '../lib.mjs';
const N = 200, X = 372, Y = 148;
const polar = (f, s, to = TAU) => u => { const t = u * to, r = f(t) * s; return [X + r * Math.cos(t), Y - r * Math.sin(t)]; };
const shapes = [
  ['y = sin(x) / x', u => { const x = (u - .5) * 54; return [X + x * 14.5, Y - (x ? Math.sin(x) / x : 1) * 128]; }],
  ['r = cos(2t)', polar(t => Math.cos(2 * t), 136)],
  ['(cos 3t, sin 2t)', u => [X + 160 * Math.cos(3 * u * TAU), Y - 116 * Math.sin(2 * u * TAU)]],
  ['r = 1 + cos(t)', u => { const p = polar(t => 1 + Math.cos(t), 92)(u); return [p[0] - 80, p[1]]; }],
];
export default ({ paper, ink, red }) => {
  const d = shapes.map(([, f]) => 'M' + range(N + 1, i => f(i / N).map(n).join(' ')).join('L'));
  const times = [], vals = [];
  shapes.forEach((_, i) => { times.push(i / 4, i / 4 + .17); vals.push(d[i], d[i]); });
  times.push(1); vals.push(d[0]);
  const css = `.l{animation:l 18s infinite both}@keyframes l{0%,17%{opacity:1}20%,97%{opacity:0}100%{opacity:1}}`;
  const label = (i, a) => text(shapes[i][0], 30, 48, 24, { fill: ink, attrs: a });
  const stroke = `fill="none" stroke="${red}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  return plate({
    title: 'Curves', line: 'Type any function and watch it draw itself.', ground: paper, fg: ink, css,
    art: `<g stroke="${ink}" stroke-opacity=".16" stroke-width="1.5">${range(16, i => `<path d="M${X - 360 + i * 40} 0V280"/>`).join('')}${range(7, i => `<path d="M0 ${Y - 120 + i * 40}H600"/>`).join('')}</g>
<path d="M0 ${Y}H600M${X} 0V280" stroke="${ink}" stroke-width="2.5"/>
<g class="moving"><path d="${d[0]}" ${stroke}><animate attributeName="d" dur="18s" repeatCount="indefinite" calcMode="spline" keyTimes="${times.map(t => +t.toFixed(3)).join(';')}" keySplines="${times.slice(1).map(() => '.7 0 .2 1').join(';')}" values="${vals.join(';')}"/></path>
${shapes.map((_, i) => label(i, `class="l" style="animation-delay:${i ? n(i * 4.5 - 18) : 0}s"`)).join('')}</g>
<g class="still"><path d="${d[1]}" ${stroke}/>${label(1, '')}</g>`,
  });
};
