// Mercury to Mars: true ellipses, true relative speeds, starting where the planets are today.
import { plate, n, range, flecks, K, C } from '../lib.mjs';
import { planets, period, position, days } from '../sky.mjs';
const AU = 106, X = 402, Y = 152, YEAR = 24, size = { mercury: 5, venus: 9, earth: 10, mars: 7 };
const xy = (p, d) => { const [x, y] = position(p, d); return [n(x * AU), n(-y * AU)]; };

export default ({ red }, { date }) => {
  const now = days(date);
  let css = '', orbits = '', bodies = '';
  for (const p of planets) {
    const T = period(p), steps = 48, path = range(steps + 1, i => xy(p, now + T * i / steps));
    orbits += `<path d="M${path.map(a => a.join(' ')).join('L')}Z"/>`;
    css += `.${p}{animation:${p} ${n(YEAR * T / 365.25)}s linear infinite}@keyframes ${p}{${path.map(([x, y], i) => `${+(i / steps * 100).toFixed(2)}%{transform:translate(${x}px,${y}px)}`).join('')}}`;
    const fill = p === 'earth' ? red : C;
    bodies += `<g class="${p}" transform="translate(${path[0].join(' ')})"><circle r="${size[p] + 5}" fill="${K}"/><circle r="${size[p]}" fill="${fill}"/>${p === 'earth' ? `<g class="moon"><circle cx="19" r="2.8" fill="${C}"/></g>` : ''}</g>`;
  }
  css += `.moon{animation:m ${n(YEAR * 27.32 / 365.25)}s linear infinite}@keyframes m{to{transform:rotate(-360deg)}}`;
  return plate({
    title: 'Solar', line: 'A true-scale solar system, set to the present.', ground: K, fg: C, css,
    art: flecks(130, 3, r => [r() * 600, r() * 400], C, 1.6)
      + `<g transform="translate(${X} ${Y})"><g fill="none" stroke="${C}" stroke-opacity=".42" stroke-width="1.6">${orbits}</g><circle r="19" fill="${red}"/>${bodies}</g>`,
  });
};
