// node art/build.mjs [output folder]   Node 20+, no dependencies.
import { mkdirSync, writeFileSync } from 'node:fs';
import { themes, W, H, GUTTER } from './lib.mjs';
import { shell } from './shell.mjs';

const out = process.argv[2] ?? 'dist', user = 'ribincao', date = new Date();
const plates = ['solar', 'curves', 'body', 'sneakpaw', 'calendar', 'game', 'strudel', 'xp'];

// The public profile page needs no token and shows exactly what visitors see.
async function contributions() {
  const res = await fetch(`https://github.com/users/${user}/contributions`);
  if (!res.ok) throw new Error(`contributions: HTTP ${res.status}`);
  const html = await res.text(), counts = new Map();
  for (const [, id, label] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on/g)) counts.set(id, label === 'No' ? 0 : +label.replace(/,/g, ''));
  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*data-date=[^>]*>/g)) {
    const day = cell.match(/data-date="([^"]+)"/)[1], id = cell.match(/\bid="([^"]+)"/)[1];
    if (!counts.has(id)) throw new Error(`contributions: no count for ${day}`);
    days.push({ date: day, count: counts.get(id) });
  }
  // Better to keep yesterday's drawing than to publish a broken one.
  if (days.length < 360 || !days.some(d => d.count)) throw new Error(`contributions: page changed, read ${days.length} days`);
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

// Posters sit edge to edge at 50% each, so the space between them is part of the drawing.
const gutter = (svg, right) => svg.replace(`viewBox="0 0 ${W} ${H}" width="${W}"`, `viewBox="${right ? -GUTTER / 2 : 0} 0 ${W + GUTTER / 2} ${H}" width="${W + GUTTER / 2}"`);

const [days, ...draw] = await Promise.all([contributions(), ...plates.map(p => import(`./plates/${p}.mjs`).then(m => m.default))]);
mkdirSync(out, { recursive: true });
for (const [theme, colours] of Object.entries(themes)) {
  writeFileSync(`${out}/shell-${theme}.svg`, shell(days, colours));
  plates.forEach((p, i) => writeFileSync(`${out}/${p}-${theme}.svg`, gutter(draw[i](colours, { date }), i % 2)));
}
console.log(`${days.length} days, ${days.reduce((a, d) => a + d.count, 0)} contributions, ${(plates.length + 1) * 2} drawings in ${out}/`);
