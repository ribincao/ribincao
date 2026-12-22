// A full game of gomoku, played here by a small heuristic against itself.
import { plate, n } from '../lib.mjs';
const COLS = 14, ROWS = 7, dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
function play(careless) {
  const b = Array.from({ length: ROWS }, () => Array(COLS).fill(0)), moves = [];
  const get = (x, y) => b[y]?.[x];
  const run = (x, y, dx, dy, p) => { let k = 0; while (get(x + dx * (k + 1), y + dy * (k + 1)) === p) k++; return [k, get(x + dx * (k + 1), y + dy * (k + 1)) === 0]; };
  const score = (x, y, p) => dirs.reduce((s, [dx, dy]) => {
    const [a, oa] = run(x, y, dx, dy, p), [c, oc] = run(x, y, -dx, -dy, p), len = a + c + 1, open = oa + oc;
    return s + (len >= 5 ? 1e5 : open ? [0, 1, 12, 90, 1400][len] * (open === 2 ? 3 : 1) : 0);
  }, 0);
  for (let p = 1; moves.length < COLS * ROWS; p = 3 - p) {
    let best = [-1];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (!b[y][x]) {
      const centre = -Math.hypot(x - 7, (y - 3) * 1.2) * .5, jitter = ((x * 7 + y * 13 + moves.length * 5) % 11) * .35;
      const s = 200 + score(x, y, p) * (p === 1 ? 1.25 : 1) + score(x, y, 3 - p) * (p === 1 ? .9 : careless) + centre + jitter;
      if (s > best[0]) best = [s, x, y];
    }
    const [, x, y] = best; b[y][x] = p; moves.push([x, y, p]);
    for (const [dx, dy] of dirs) {
      const f = run(x, y, dx, dy, p)[0], k = run(x, y, -dx, -dy, p)[0];
      if (f + k >= 4) return { moves, line: [[x - dx * k, y - dy * k], [x + dx * f, y + dy * f]] };
    }
  }
  return { moves };
}
export default ({ paper, ink, red }) => {
  // The second player defends a little less each time until somebody wins.
  const { moves, line } = [.55, .4, .3, .2, .1, .05].map(play).find(g => g.line && g.moves.length > 14), G = 42, X = 27, Y = 12, px = ([x, y]) => [X + x * G, Y + y * G];
  const beat = .7, total = n(moves.length * beat + 5), pc = t => +(t / total * 100).toFixed(2);
  let css = `.g>*{animation-duration:${total}s;animation-iteration-count:infinite}`, stones = '';
  moves.forEach((m, i) => {
    const [cx, cy] = px(m), t = .5 + i * beat;
    css += `.s${i}{transform-origin:${cx}px ${cy}px;animation-name:s${i}}@keyframes s${i}{0%,${pc(t)}%{opacity:0;transform:scale(1.7)}${pc(t + .16)}%,97%{opacity:1;transform:none}100%{opacity:0;transform:none}}`;
    stones += `<circle class="s${i}" cx="${cx}" cy="${cy}" r="17" fill="${m[2] === 1 ? red : ink}"/>`;
  });
  const [a, b] = line.map(px), len = n(Math.hypot(b[0] - a[0], b[1] - a[1])), t = .5 + moves.length * beat;
  css += `.v{stroke-dasharray:${len};animation-name:v}@keyframes v{0%,${pc(t)}%{stroke-dashoffset:${len};opacity:0}${pc(t + .05)}%{opacity:1}${pc(t + .7)}%,97%{stroke-dashoffset:0;opacity:1}100%{opacity:0}}`;
  let grid = '';
  for (let x = 0; x < COLS; x++) grid += `M${X + x * G} 0V${Y + 6 * G}`;
  for (let y = 0; y < ROWS; y++) grid += `M0 ${Y + y * G}H600`;
  return plate({
    title: 'Arcade', line: 'Gomoku, a Rubik’s cube, Angry Cat and more.', ground: paper, fg: ink, css,
    art: `<path d="${grid}" stroke="${ink}" stroke-opacity=".45" stroke-width="1.6" fill="none"/><g class="g">${stones}<path class="v" d="M${a.join(' ')}L${b.join(' ')}" stroke="${paper}" stroke-width="5"/></g>`,
  });
};
