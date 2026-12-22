// One-off: turns Archivo (SIL OFL 1.1) into outlines, so the drawings need no font at runtime.
//   npm i --no-save fontkit @fontsource-variable/archivo && node art/bake-glyphs.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(join(process.cwd(), 'x.js'));
const fontkit = require('fontkit');
const file = join(process.cwd(), 'node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2');
const chars = [...Array(95)].map((_, i) => String.fromCharCode(32 + i)).join('') + '’²';
const cuts = { display: { wght: 820, wdth: 78 }, text: { wght: 560, wdth: 96 } };
const out = {};
for (const [name, axes] of Object.entries(cuts)) {
  const font = fontkit.openSync(file).getVariation(axes);
  const k = 1000 / font.unitsPerEm, glyphs = {}, kern = {};
  const width = s => font.layout(s).positions.reduce((a, p) => a + p.xAdvance, 0);
  for (const c of chars) {
    const g = font.glyphForCodePoint(c.codePointAt(0));
    glyphs[c] = [Math.round(width(c) * k), g.path.scale(k, -k).commands.map(({ command, args }) =>
      ({ moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' })[command] + args.map(Math.round).join(' ')).join('')];
  }
  for (const a of chars) for (const b of chars) {
    const d = Math.round(width(a + b) * k) - glyphs[a][0] - glyphs[b][0];
    if (Math.abs(d) > 3) kern[a + b] = d;
  }
  out[name] = { glyphs, kern };
}
writeFileSync(new URL('./glyphs.json', import.meta.url), JSON.stringify(out));
