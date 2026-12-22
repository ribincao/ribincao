// The snail. Its shell is the last year: one rib per day, oldest at the centre.
import { svg, text, flecks, n, TAU, range } from './lib.mjs';

const X = 818, Y = 286, R = 222, KEEP = .625, TURNS = 3.3, LIP = .5; // LIP: angle of the opening, radians below horizontal
const radius = t => R * KEEP ** t;                                   // t = turns back from the lip
const at = (t, r) => { const a = LIP - t * TAU; return [X + r * Math.cos(a), Y + r * Math.sin(a)]; };
const pt = p => `${n(p[0])} ${n(p[1])}`;

export function shell(days, { paper, ink, red }) {
  const total = days.reduce((a, d) => a + d.count, 0), off = days.filter(d => !d.count).length;
  const top = Math.max(...days.map(d => d.count)), N = days.length;

  const outer = range(91, i => pt(at(i / 90, radius(i / 90))));
  const suture = range(260, i => { const t = 1 + i / 259 * (TURNS + .9); return pt(at(t, radius(t))); });

  const ribs = days.map(({ count }, i) => {
    if (!count) return '';
    const t = (N - 1 - i + .75) / N * TURNS, r1 = radius(t), r0 = r1 * KEEP, band = r1 - r0;
    const a = r0 + band * .12, b = a + band * .82 * (.1 + .9 * Math.sqrt(count / top));
    const w = r1 * TAU * TURNS / N * .56;
    return `<path d="M${pt(at(t, a))}L${pt(at(t, b))}" stroke-width="${n(w)}"${count === top ? ` stroke="${red}"` : ''} style="animation-delay:${n(.3 + 4.2 * (i / N) ** .8)}s"/>`;
  }).join('');

  const G = 540, DOTS = 30, STEP = .9, tail = 512;
  const dots = range(DOTS, i => {
    const f = (i + .5) / DOTS;
    return `<circle r="8" transform="translate(${n(tail - f * tail)} ${G - 7}) scale(${(1 - f * .88).toFixed(3)})" style="animation-delay:${n(-f * DOTS * STEP)}s"/>`;
  }).join('');

  const css = `
.r path{animation:r .5s both}@keyframes r{from{opacity:0}}
.d circle{animation:d ${DOTS * STEP}s linear infinite}@keyframes d{from{transform:translate(${tail}px,${G - 7}px)}to{transform:translate(0,${G - 7}px) scale(.12)}}
.b{transform-origin:${tail - 20}px ${G}px;animation:b 3.6s ease-in-out infinite}@keyframes b{50%{transform:scaleX(1.018)}}
.s{animation:s 3.6s ease-in-out .35s infinite}@keyframes s{50%{transform:translateX(7px) rotate(.5deg)}}.s{transform-origin:${X}px 500px}
.e1,.e2{animation:e 5.2s ease-in-out infinite}.e1{transform-origin:1078px 330px}.e2{transform-origin:1112px 332px;animation-duration:6.7s;animation-direction:reverse}
@keyframes e{0%,100%{transform:rotate(-3deg)}30%{transform:rotate(6deg)}55%{transform:rotate(1deg)}75%{transform:rotate(8deg)}}
.k{transform-origin:1112px 345px;animation:k 6s infinite}@keyframes k{0%,95%,100%{transform:none}97.5%{transform:scaleY(.1)}}`;

  const body = `M${tail - 26} ${G}C566 532 606 512 652 480C720 440 880 440 940 352L1008 336C1034 350 1050 338 1060 328C1074 314 1092 314 1110 318C1140 324 1154 350 1146 374C1139 394 1124 402 1117 426C1106 466 1092 540 1026 540Z`;

  const headline = ['Less is', 'more,', 'slow is', 'fast.'].map((s, i) => text(s, 36, 138 + i * 120, 124, { cut: 'display', fill: ink, track: -22 })).join('');
  const since = new Date(days[0].date + 'T00:00Z').toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  return svg(1200, 640, `Less is more, slow is fast. A snail whose shell has one rib for each day since ${since}: ${total.toLocaleString('en')} GitHub contributions and ${off} days off.`, css,
    `<rect width="1200" height="640" fill="${paper}"/>${headline}
<g class="d" fill="${ink}">${dots}</g>
<g class="b"><g stroke="${red}" stroke-width="11" stroke-linecap="round" fill="${red}"><g class="e1"><path d="M1078 330L1062 244"/><circle cx="1061" cy="236" r="10"/></g><g class="e2"><path d="M1112 332L1150 254"/><circle cx="1153" cy="247" r="10"/></g></g>
<path d="${body}" fill="${red}"/>
${flecks(150, 7, r => { const u = r(); return [590 + u * 460, 536 - r() * (16 + u * 60)]; }, paper, 2)}
<g class="k"><circle cx="1112" cy="345" r="6" fill="${paper}"/></g></g>
<g class="s"><path d="M${outer.join('L')}Z" fill="${ink}" stroke="${paper}" stroke-width="16" stroke-linejoin="round"/><path d="M${outer.join('L')}Z" fill="${ink}"/>
<path d="M${suture.join('L')}" fill="none" stroke="${paper}" stroke-width="3.5" stroke-linecap="round"/>
<g class="r" stroke="${paper}" stroke-linecap="butt">${ribs}</g></g>
${text(`One rib per day since ${since}: ${total.toLocaleString('en')} contributions. The ${off} gaps are days off.`, 38, 602, 29, { fill: ink })}`);
}
