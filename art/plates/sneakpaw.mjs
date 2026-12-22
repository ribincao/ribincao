// The pupils are aimed at the pointer's real position in every keyframe.
import { plate, n, range, TAU, K, C } from '../lib.mjs';
export default ({ red }) => {
  const X = 404, desk = 276, S = 60, eyes = [X - 44, X + 44], ey = 166;
  const pointer = u => { const t = u * TAU; return [330 + 230 * Math.sin(t), 104 + 78 * Math.sin(2 * t + .5)]; };
  const frames = f => range(S + 1, i => `${+(i / S * 100).toFixed(2)}%{transform:translate(${f(i / S).map(v => n(v) + 'px').join(',')})}`).join('');
  const look = ex => u => { const [x, y] = pointer(u), dx = x - ex, dy = y - ey, l = Math.hypot(dx, dy), r = Math.min(1, l / 90); return [dx / l * 11 * r, dy / l * 8 * r]; };
  let css = `.p{animation:p 14s linear infinite}@keyframes p{${frames(pointer)}}`;
  eyes.forEach((e, i) => { css += `.y${i}{animation:y${i} 14s linear infinite}@keyframes y${i}{${frames(look(e))}}`; });
  css += `.t{animation:t .84s ease-in-out infinite}.t2{animation-delay:-.42s}@keyframes t{0%,55%,100%{transform:none}25%{transform:translateY(-20px)}}
.w{transform-origin:520px 268px;animation:w 4.4s ease-in-out infinite}@keyframes w{50%{transform:rotate(9deg)}}
.n{transform-origin:${X}px ${ey}px;animation:n 6.5s infinite}@keyframes n{0%,94%,100%{transform:none}97%{transform:scaleY(.06)}}`;
  const p0 = pointer(.1);
  const paw = (x, c) => `<g class="t ${c}"><path d="M${x - 27} 292V262Q${x - 27} 236 ${x} 236T${x + 27} 262V292Q${x} 304 ${x - 27} 292Z" fill="${K}"/><path d="M${x - 8} 286V276M${x + 8} 286V276" stroke="${red}" stroke-width="3" stroke-linecap="round"/></g>`;
  return plate({
    title: 'Sneakpaw', line: 'A desk cat that copies your mouse and keys.', ground: red, fg: K, css,
    art: `<g class="w"><path d="M500 268C580 268 594 214 566 190C552 180 536 190 544 203" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/></g>
<path d="M${X - 122} ${desk}C${X - 126} 214 ${X - 112} 170 ${X - 100} 140L${X - 104} 48Q${X - 102} 38 ${X - 92} 44L${X - 38} 86Q${X} 76 ${X + 38} 86L${X + 92} 44Q${X + 102} 38 ${X + 104} 48L${X + 100} 140C${X + 112} 170 ${X + 126} 214 ${X + 122} ${desk}Z" fill="${K}"/>
<path d="M${X - 90} 66L${X - 87} 110L${X - 56} 92ZM${X + 90} 66L${X + 87} 110L${X + 56} 92Z" fill="${red}"/>
<g class="n">${eyes.map((e, i) => { const [a, b] = look(e)(.1); return `<ellipse cx="${e}" cy="${ey}" rx="29" ry="25" fill="${C}"/><g class="y${i}" transform="translate(${n(a)} ${n(b)})"><ellipse cx="${e}" cy="${ey}" rx="12" ry="16" fill="${K}"/><circle cx="${e + 4}" cy="${ey - 7}" r="4" fill="${C}"/></g>`; }).join('')}</g>
<path d="M${X - 9} 203H${X + 9}L${X} 212Z" fill="${red}"/><path d="M${X} 212V219M${X} 219Q${X - 10} 230 ${X - 20} 221M${X} 219Q${X + 10} 230 ${X + 20} 221" fill="none" stroke="${red}" stroke-width="3" stroke-linecap="round"/>
<path d="M${X - 70} 206L${X - 142} 194M${X - 70} 216L${X - 142} 222M${X + 70} 206L${X + 142} 194M${X + 70} 216L${X + 142} 222" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M0 ${desk}H600" stroke="${K}" stroke-width="6"/>${paw(X - 62, '')}${paw(X + 62, 't2')}
<g class="p" transform="translate(${p0.map(n).join(' ')})"><path d="M0 0V37L9 29L15 43L22 40L16 26H28Z" fill="${C}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/></g>`,
  });
};
