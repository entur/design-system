// parts-map — draws a traced person's parts over the draft, each outlined
// and numbered, as a PNG to name the parts from (by eye, or by Claude in the
// bridge). The names go back to illustrator-trace.mjs as --labels.
//
//   node parts-map.mjs <draft.png> <Name>-parts.json [--out map.png] [--size 1536]
//
// The numbers are the ids in <Name>-parts.json. macOS: renders with
// qlmanage, as trace-check.mjs does.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const [draftArg, partsArg] = args;
if (
  !draftArg ||
  !partsArg ||
  !fs.existsSync(draftArg) ||
  !fs.existsSync(partsArg)
) {
  console.error(
    'Usage: node parts-map.mjs <draft.png> <Name>-parts.json [--out map.png] [--size 1536]',
  );
  process.exit(1);
}
const size = Number(opt('size', 1536));
const out = path.resolve(
  opt('out', partsArg.replace(/-parts\.json$/, '') + '-parts-map.png'),
);
const map = JSON.parse(fs.readFileSync(partsArg, 'utf8'));
const [vx, vy, vw, vh] = map.viewBox || [0, 0, 360, 360];
const font = Math.max(4, vw / 75);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vx} ${vy} ${vw} ${vh}" width="${size}" height="${size}">`,
  `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#fff"/>`,
  `<image href="${esc(pathToFileURL(path.resolve(draftArg)))}" x="${vx}" y="${vy}" width="${vw}" height="${vh}"/>`,
];
for (const p of map.parts)
  svg.push(
    `<path d="${esc(p.d)}" fill="rgba(255,0,0,0.12)" stroke="#e00" stroke-width="${vw / 700}"/>`,
  );
for (const p of map.parts) {
  const [x, y] = p.point;
  svg.push(
    `<circle cx="${x}" cy="${y}" r="${font / 5}" fill="#0033ff"/>`,
    `<text x="${x + font / 4}" y="${y}" font-family="Arial" font-weight="bold" font-size="${font}" fill="#0033ff" stroke="#fff" stroke-width="${font / 8}" paint-order="stroke">${p.id}</text>`,
  );
}
svg.push('</svg>');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'parts-map-'));
try {
  const file = path.join(tmp, 'map.svg');
  fs.writeFileSync(file, svg.join('\n'));
  execFileSync('qlmanage', ['-t', '-s', String(size), '-o', tmp, file], {
    stdio: 'ignore',
  });
  fs.copyFileSync(`${file}.png`, out);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(out);
