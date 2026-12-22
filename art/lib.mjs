import { readFileSync } from 'node:fs';

const cuts = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url)));

export const K = '#17130F', C = '#FCE5C1', RED = '#F2470F';
export const themes = {
  light: { paper: C, ink: K, red: RED },
  dark: { paper: '#1C1712', ink: '#F5DDB8', red: '#FF5722' },
};

export const n = v => +v.toFixed(1);
export const TAU = Math.PI * 2;
export const range = (count, f) => Array.from({ length: count }, (_, i) => f(i));

export function rng(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tight tracking closes up word spaces too, so they get some back.
const advance = (str, i, cut, track) => cuts[cut].glyphs[str[i]][0] + (cuts[cut].kern[str[i] + str[i + 1]] ?? 0) + (str[i] === ' ' ? -track * 1.5 : track);

export function measure(str, size, cut = 'text', track = 0) {
  let x = 0;
  for (let i = 0; i < str.length; i++) x += advance(str, i, cut, track);
  return x * size / 1000;
}

// Text as outlines: an SVG inside <img> cannot load a web font.
export function text(str, x, y, size, { cut = 'text', fill, track = 0, anchor = 'start', attrs = '' } = {}) {
  const { glyphs } = cuts[cut];
  const w = measure(str, size, cut, track);
  let pen = 0, out = '';
  for (let i = 0; i < str.length; i++) {
    const [, d] = glyphs[str[i]];
    if (d) out += `<path d="${d}"${pen ? ` transform="translate(${Math.round(pen)})"` : ''}/>`;
    pen += advance(str, i, cut, track);
  }
  const left = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
  return `<g fill="${fill}" transform="translate(${n(left)} ${n(y)}) scale(${size / 1000})" ${attrs}>${out}</g>`;
}

// Missed ink: small flecks of the ground colour over a printed area.
export function flecks(count, seed, place, fill, max = 1.5) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const [x, y] = place(r), s = .4 + r() ** 3 * max;
    d += `M${n(x)} ${n(y)}l${n(s)} ${n(-s * .7)} ${n(s * .8)} ${n(s)}z`;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}

// Every drawing is finished without its animation, so "reduce motion" just stops it.
export function svg(w, h, title, css, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${title}</title><style>${css}.still{display:none}@media (prefers-reduced-motion:reduce){*{animation:none!important}.moving{display:none}.still{display:inline}}</style>${body}</svg>\n`;
}

export const W = 600, H = 400, GUTTER = 14;

// One frame for all posters: art above, name and one line below.
export function plate({ title, line, ground, fg, css = '', art }) {
  return svg(W, H, `${title}. ${line}`, css,
    `<defs><clipPath id="f"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#f)"><rect width="${W}" height="${H}" fill="${ground}"/>${art}`
    + text(title, 28, 340, 56, { cut: 'display', fill: fg, track: -12 })
    + text(line, 30, 374, 22.5, { fill: fg }) + '</g>');
}
