#!/usr/bin/env node
// Read the active Illustrator document as an answer key, without changing it.
//
//   node read-ai-parts.mjs [--out answer.json]
//
// Lists every layer and every path, compound path and group in it: name,
// role guess (stroke, fill, shadow, colour), colour as hex, stroke weight,
// whether it is closed, its point count and its bounds in artboard units
// (y down, origin at the artboard's top left). Also counts strokes per weight
// and fills per colour. Use it on a file a designer corrected by hand, then
// compare with the trace (references/motifs/people.md §6).
//
// macOS with Illustrator running; the document stays as it was, saved or not.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf('--' + k);
  return i >= 0 ? args[i + 1] : d;
};
const out = opt('out', null);

const dir = mkdtempSync(join(tmpdir(), 'read-ai-parts-'));
const result = join(dir, 'parts.txt');
const jsx = join(dir, 'read.jsx');

writeFileSync(
  jsx,
  `
var doc = app.activeDocument, ab = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
function hx(n) { var s = Math.round(n).toString(16); return s.length < 2 ? '0' + s : s; }
function col(c) {
  if (!c) return null;
  var t = c.typename;
  if (t == 'NoColor') return null;
  if (t == 'RGBColor') return '#' + hx(c.red) + hx(c.green) + hx(c.blue);
  if (t == 'SpotColor') return col(c.spot.color);
  if (t == 'GrayColor') { var g = 255 - c.gray * 2.55; return '#' + hx(g) + hx(g) + hx(g); }
  if (t == 'CMYKColor') return 'cmyk(' + [c.cyan, c.magenta, c.yellow, c.black].join(',') + ')';
  return t;
}
function r(n) { return Math.round(n * 10) / 10; }
function bx(b) { return [r(b[0] - ab[0]), r(ab[1] - b[1]), r(b[2] - ab[0]), r(ab[1] - b[3])]; }
function esc(s) { return String(s).replace(/\\\\/g, '\\\\\\\\').replace(/"/g, '\\\\"'); }
var rows = [];
function walk(it, layer, group) {
  var t = it.typename, o = '{"layer":"' + esc(layer) + '","group":"' + esc(group) + '","type":"' + t + '","name":"' + esc(it.name) + '","bounds":[' + bx(it.geometricBounds).join(',') + '],"hidden":' + it.hidden + ',"opacity":' + it.opacity;
  var p = null;
  if (t == 'PathItem') p = it;
  if (t == 'CompoundPathItem' && it.pathItems.length) { p = it.pathItems[0]; o += ',"paths":' + it.pathItems.length; }
  if (p) {
    var f = p.filled ? col(p.fillColor) : null, s = p.stroked ? col(p.strokeColor) : null;
    o += ',"fill":' + (f ? '"' + f + '"' : 'null') + ',"stroke":' + (s ? '"' + s + '"' : 'null');
    if (s) o += ',"weight":' + r(p.strokeWidth);
    if (t == 'PathItem') o += ',"closed":' + p.closed + ',"points":' + p.pathPoints.length + ',"clipping":' + p.clipping;
  }
  rows.push(o + '}');
  if (t == 'GroupItem') for (var i = 0; i < it.pageItems.length; i++) walk(it.pageItems[i], layer, (group ? group + '/' : '') + (it.name || 'group'));
}
var layers = [];
for (var L = 0; L < doc.layers.length; L++) {
  var ly = doc.layers[L];
  layers.push('{"name":"' + esc(ly.name) + '","visible":' + ly.visible + ',"items":' + ly.pageItems.length + '}');
  for (var i = 0; i < ly.pageItems.length; i++) walk(ly.pageItems[i], ly.name, '');
}
var f = new File(${JSON.stringify(result)}); f.encoding = 'UTF-8'; f.open('w');
f.write('{"file":"' + esc(doc.fullName.fsName) + '","saved":' + doc.saved + ',"artboard":[' + r(ab[2] - ab[0]) + ',' + r(ab[1] - ab[3]) + '],"layers":[' + layers.join(',') + '],"items":[' + rows.join(',') + ']}');
f.close();
'ok';
`,
);

execFileSync('osascript', [
  '-e',
  `tell application id "com.adobe.illustrator" to do javascript (POSIX file ${JSON.stringify(
    jsx,
  )})`,
]);
const doc = JSON.parse(readFileSync(result, 'utf8'));

const ink = '#181c56';
for (const it of doc.items) {
  if (it.type === 'GroupItem') continue;
  if (it.stroke && !it.fill) it.role = 'stroke';
  else if (it.fill === ink && !it.stroke)
    it.role = /hair/i.test(it.name) ? 'hair' : 'shadow';
  else if (it.fill === '#ffffff') it.role = 'white';
  else if (it.fill) it.role = 'colour';
}
const count = f =>
  doc.items.reduce((m, it) => {
    const k = f(it);
    if (k != null) m[k] = (m[k] || 0) + 1;
    return m;
  }, {});
doc.summary = {
  strokesByWeight: count(it => (it.role === 'stroke' ? it.weight : null)),
  fillsByColour: count(it =>
    it.fill && it.role !== 'stroke' ? it.fill : null,
  ),
  unnamedFills: doc.items.filter(
    it => it.fill && it.role !== 'stroke' && !it.name,
  ).length,
  namedFills: doc.items.filter(it => it.fill && it.name).map(it => it.name),
};

const json = JSON.stringify(doc, null, 2);
if (out) writeFileSync(out, json + '\n');
console.log(
  JSON.stringify(
    {
      file: doc.file,
      saved: doc.saved,
      artboard: doc.artboard,
      ...doc.summary,
    },
    null,
    2,
  ),
);
