// Tonight's moon phase and the next solar term, both computed.
import { plate, n, range, rng, flecks, K, C } from '../lib.mjs';
import { days, moonPhase, nextTerm } from '../sky.mjs';
export default ({ red }, { date }) => {
  const f = moonPhase(days(date)), X = 428, Y = 116, R = 82, lit = (1 - Math.cos(f * 2 * Math.PI)) / 2;
  // Lit limb on the right while waxing; the terminator is half an ellipse.
  const wax = f < .5, k = Math.cos(f * 2 * Math.PI) * (wax ? 1 : -1);
  const s = wax ? 1 : 0;
  const moon = `M${X} ${Y - R}A${R} ${R} 0 0 ${s} ${X} ${Y + R}A${n(Math.abs(k) * R)} ${R} 0 0 ${(wax ? k > 0 : k < 0) ? 0 : 1} ${X} ${Y - R}Z`;
  const term = nextTerm(date);
  const when = term.in === 0 ? `${term.name} today.` : term.in === 1 ? `${term.name} tomorrow.` : `${term.name} in ${term.in} days.`;
  const ridge = (seed, y, amp) => {
    const r = rng(seed), ph = range(6, () => r() * 7), h = x => y - amp * range(6, i => Math.abs(Math.sin(x / (170 / 1.75 ** i) + ph[i])) / 1.8 ** i).reduce((a, b) => a + b) * .6;
    return `M-60 420L${range(121, i => `${-60 + i * 6} ${n(h(-60 + i * 6))}`).join('L')}L660 420Z`;
  };
  const css = `.m1{animation:m 26s ease-in-out infinite alternate}.m2{animation:m 19s ease-in-out infinite alternate-reverse}@keyframes m{from{transform:translateX(-46px)}to{transform:translateX(46px)}}`;
  const mist = (c, x, y, w) => `<path class="${c}" d="M${x} ${y}h${w}M${x + 50} ${y + 13}h${w * .7}" stroke="${red}" stroke-width="7" stroke-linecap="round"/>`;
  return plate({
    title: 'Calendar', line: `Moon ${Math.round(lit * 100)}% lit tonight. ${when}`, ground: red, fg: C, css,
    art: `<circle cx="${X}" cy="${Y}" r="${R}" fill="${K}" fill-opacity=".3"/><path d="${moon}" fill="${C}"/>
<g fill="${red}" fill-opacity=".22"><circle cx="${X - 26}" cy="${Y - 24}" r="19"/><circle cx="${X + 16}" cy="${Y - 34}" r="13"/><circle cx="${X - 38}" cy="${Y + 14}" r="12"/><circle cx="${X + 34}" cy="${Y + 4}" r="9"/></g>
<path d="${ridge(11, 238, 72)}" fill="#A5340F"/>${mist('m1', 60, 206, 190)}
<path d="${ridge(29, 268, 62)}" fill="#5E2310"/>${mist('m2', 330, 244, 170)}
<path d="${ridge(5, 292, 40)}" fill="${K}"/>${flecks(90, 4, r => [r() * 600, 292 + r() * 100], red, 1.4)}`,
  });
};
