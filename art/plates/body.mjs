import { plate, n, range } from '../lib.mjs';
export default ({ paper, ink, red }) => {
  const X = 400, half = [70, 104, 128, 142, 150, 152, 146, 126];
  // Each rib leaves the spine, swings out and down, and (for the upper seven) turns up again to the breastbone.
  const ribs = half.map((w, i) => {
    const y = 6 + i * 27, low = y + 40 + i * 2;
    const side = s => i < 6
      ? `<path d="M${X + s * 8} ${y}C${n(X + s * w * .7)} ${y - 16} ${n(X + s * w * 1.12)} ${y + 8} ${X + s * w} ${n(y + 30)}C${n(X + s * w * .9)} ${n(low + 8)} ${n(X + s * w * .5)} ${n(low + 2)} ${X + s * 12} ${n(low - 14 + i)}"/>`
      : `<path d="M${X + s * 8} ${y}C${n(X + s * w * .7)} ${y - 14} ${n(X + s * w * 1.12)} ${y + 8} ${X + s * w} ${y + 28}Q${n(X + s * w * .9)} ${y + 44} ${n(X + s * w * .62)} ${y + 40}"/>`;
    return side(1) + side(-1);
  }).join('');
  const spine = range(15, i => `<rect x="${X - 10}" y="${-8 + i * 19}" width="20" height="14" rx="4"/>`).join('');
  const heart = `M${X + 22} 178C${X - 34} 150 ${X - 32} 92 ${X + 4} 90C${X + 20} 88 ${X + 26} 98 ${X + 30} 104C${X + 40} 88 ${X + 74} 90 ${X + 76} 122C${X + 78} 152 ${X + 48} 178 ${X + 22} 178Z`;
  const css = `.b{transform-origin:${X}px 0;animation:b 5s ease-in-out infinite}@keyframes b{45%{transform:scale(1.045,1.012)}}
.h{transform-origin:${X + 24}px 130px;animation:h 1.05s ease-out infinite}@keyframes h{0%,45%,100%{transform:none}12%{transform:scale(1.11)}24%{transform:scale(1.01)}32%{transform:scale(1.06)}}`;
  return plate({
    title: 'Body Atlas', line: '2,234 anatomical structures you can click apart.', ground: paper, fg: ink, css,
    art: `<g fill="${ink}">${spine}</g><g class="h"><path d="${heart}" fill="${red}"/></g>
<g class="b"><g fill="none" stroke="${paper}" stroke-width="13" stroke-linecap="round">${ribs}</g><g fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round">${ribs}</g>
<path d="M${X - 15} 34Q${X} 26 ${X + 15} 34L${X + 9} 176Q${X} 214 ${X - 9} 176Z" fill="${ink}" stroke="${paper}" stroke-width="4"/></g>`,
  });
};
