// illustrator-trace — turns a PNG draft into Entur Linje vector strokes in
// Adobe Illustrator, driven from the command line through AppleScript
// `do javascript`. No plugin needed. macOS only.
//
//   node illustrator-trace.mjs <draft.png> [--out dir] [--name Name]
//     [--app "/Applications/Adobe Illustrator 2026/Adobe Illustrator.app"]
//     [--size 360] [--threshold 110] [--max-stroke 20] [--contour 1.5] [--detail 1.0]
//     [--contour-share 0.25] [--min-ink-width 4] [--roughen] [--fill-rough] [--ink-shift]
//     [--construction animals] [--carriers profiles.ai] [--backdrop] [--underlay]
//     [--no-features] [--no-simplify] [--object] [--vehicle] [--no-roughen]
//     [--clothes "x,y x,y"] [--open "x,y"] [--labels labels.json]
//
// Two traces of the same PNG on a `--size` pt artboard (360 puts a figure at
// library scale):
//   lines  black-and-white trace, strokes only, abutting: every line a live
//          stroke with round caps and joins, in ink. The thickest share
//          (`--contour-share`) gets the contour weight, the rest the detail
//          weight; by traced width, or by length when widths are all alike.
//   colour colour trace, abutting, smoothed: every area snapped to the exact
//          palette colour; wide ink areas kept (on animals the ink comes
//          from an opened-ink mask instead), thin line-like ink dropped,
//          enclosed white kept as paper, the white background removed;
//          colour (not ink) shifted 0.6 pt right and 0.3 pt down; fill
//          edges stay smooth, as in the reference drawings.
// With `--construction animals` (animals and objects) the artboard is 320 pt
// and the weights 2.1 / 1.7; `--carriers` gives every line a live width
// profile copied from the strokes named swell and point in that .ai (short
// lines get point), and `--backdrop` replaces the traced disc with the
// library's: a 4-anchor circle with Roughen 0.65 % on a Circle layer,
// measured in the draft's pixels. `--underlay` adds paper under each figure,
// like the library animals' underlays: without it, white areas the colour
// trace cannot tell from the background (a tail past the disc) stay unfilled.
// It comes in a second pass, cut back to the finished lines so its edge sits
// under them.
// With animals, a small dark eye or nose, too thin for the colour trace and
// too round for the line trace, is put back as an ink ellipse on a Features
// layer (`--no-features` turns it off); none is taken from the ground band.
// `--object` (an object in the animal construction) turns that off too, and
// keeps the disc's pale colour on the object only where it is a face of it
// (discParts): a strip between a line and its paper, or the inside of an
// empty ring on the disc, is the disc showing through.
// `--vehicle` (a bus, train, tram, boat or scooter, people construction)
// gives the dark and contrast files the library's vehicle roles: white areas
// become the `vehicle` body (Ebony 40 in dark mode), and the ink fills of the
// windows (vehicleWindows) the `window` role (Canary 30 in dark mode), with
// the paper glints inside them kept as paper. It turns on `--underlay`: the
// body's white joins the background through the open contour, so the colour
// trace drops it, and the underlay is the body.
// Animals are also simplified before the weights go on: specks dropped, a
// contour broken into pieces joined end to end, the ground replaced by one
// plain line on a Ground layer under the fills, and short fur marks thinned
// where they lie along a contour or crowd each other (`--no-simplify` turns
// it off).
// The draft already carries the hand tremor, so Roughen is only added with
// `--roughen`. Saved as <Name>.ai and <Name>.svg, plus -darkmode and
// -contrast SVGs by palette mapping (every white becomes paper; the Circle
// layer gets the backdrop colours).
//
// ExtendScript is ES3 (no Array.map), and `name` and `cut` are read-only
// globals in Illustrator: assigning to them fails silently. Never name a
// function cut, copy or paste either: the call reaches Illustrator's own
// Edit commands and acts on the selection.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import zlib from 'node:zlib';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args.splice(i, 2)[1] : fallback;
};
const flag = name => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? (args.splice(i, 1), true) : false;
};

const app = opt(
  'app',
  '/Applications/Adobe Illustrator 2026/Adobe Illustrator.app',
);
const outDir = path.resolve(opt('out', '.'));
const animals = opt('construction', 'people') === 'animals';
const threshold = Number(opt('threshold', 110));
const maxStroke = Number(opt('max-stroke', 20));
const contour = Number(opt('contour', animals ? 2.1 : 1.5));
const detail = Number(opt('detail', animals ? 1.7 : 1.0));
const carriers = opt('carriers', '');
const backdrop = flag('backdrop');
const object = flag('object');
const vehicle = flag('vehicle');
// A vehicle's white body joins the background through its open contour, so
// the colour trace drops it: the underlay is its body.
const underlay = flag('underlay') || vehicle;
const features = animals && !object && !flag('no-features');
const simplify = animals && !flag('no-simplify');
// Roughen 0.2 % on the strokes: on by default for an animal, whose
// designer roughened the traced polar bear's outline like its ground line,
// and for a person, whose designer wants the same quiet tremor on the
// Linje line (Mann sjåfør, Dec 2026); off for objects and vehicles.
// `--roughen` turns it on, `--no-roughen` off. Fills are never roughened.
const roughen =
  flag('roughen') ||
  (((animals && !object && !vehicle) ||
    (!animals && !vehicle && !flag('underlay'))) &&
    !flag('no-roughen'));
// People: points on the artboard, in the SVG's units ("x,y x,y"), that say
// what a part is, which the pixels cannot: --clothes joins the parts under
// its points into one fill named Clothes, for the clothing colour; --open
// leaves the closed pocket under each point unfilled, air between an arm and
// the body (personParts). Without --clothes the trace guesses the clothes
// (roleGuess); --clothes "" means none. <Name>-parts.json lists the parts
// with their roles and a point in each, to correct the guess with.
const points = s =>
  s
    .split(/[\s;]+/)
    .filter(Boolean)
    .map(p => p.split(',').map(Number));
const clothesOpt = opt('clothes', null);
const clothesAt = clothesOpt === null ? null : points(clothesOpt);
const openOpt = opt('open', null);
const openAt = openOpt === null ? null : points(openOpt);
// --labels file.json: what each part of a person is and which piece it
// belongs to, [{ point: [x, y], role, name }] in the SVG's units. role is
// skin, clothes, object or open; name is the piece (Head, Hand left, Hair,
// Shirt, Trousers, Shoe, Seat, Steering wheel). Adjacent parts with the same
// name join into one fill, so every piece is its own fill: a fill named
// "Clothes <name>" takes Fill/Cloth in Figma, "Skin <name>" Fill/Skin, an
// object keeps its name. A part no label points at keeps the guess.
const labelsOpt = opt('labels', null);
const labelsAt = labelsOpt
  ? JSON.parse(fs.readFileSync(labelsOpt, 'utf8')).filter(
      l =>
        Array.isArray(l.point) &&
        ['skin', 'clothes', 'object', 'open'].includes(l.role),
    )
  : null;
const [pngArg] = args;
if (!pngArg || !fs.existsSync(pngArg)) {
  console.error(
    'Usage: node illustrator-trace.mjs <draft.png> [--out dir] [--name Name] [options]',
  );
  process.exit(1);
}
const png = path.resolve(pngArg);
const name = opt('name', path.basename(png, path.extname(png)));
fs.mkdirSync(outDir, { recursive: true });

// Standard-mode palette, and how each colour maps per mode (palette.md).
const PALETTE = {
  ink: ['#181C56', '#5E5F6C', '#626493'],
  paper: ['#FFFFFF', '#F2F2F5', '#FFFFFF'],
  line2: ['#9EA0BD', '#999AA7', '#9EA0BD'],
  tint: ['#EAEAF1', '#B3B4BD', '#BCBDD2'],
  lavender: ['#AEB7E2', '#AEB7E2', '#AEB7E2'],
  peach: ['#FFBF9E', '#FFBF9E', '#FFBF9E'],
  coral: ['#FF5959', '#FF9494', '#FF5959'],
};

const params = {
  png: png,
  ai: path.join(outDir, `${name}.ai`),
  svg: path.join(outDir, `${name}.svg`),
  threshold,
  maxStroke,
  contour,
  detail,
  roughen,
  minInkWidth: Number(opt('min-ink-width', 4)),
  size: Number(opt('size', animals ? 320 : 360)),
  carriers: carriers ? path.resolve(carriers) : '',
  pointLength: 12,
  backdrop,
  simplify,
  object,
  // Paper pieces smaller than this share of the canvas are dropped as
  // specks; on an object a small round figure is real (a ticket's dots, whose
  // white slivers pass one has already taken for the underlay to cover).
  minUnderlay: object ? 0.0002 : 0.004,
  mask: '',
  contourShare: Number(opt('contour-share', 0.25)),
  shift: [0.6, -0.3],
  fillRough: flag('fill-rough'),
  inkShift: flag('ink-shift'),
  palette: Object.fromEntries(
    Object.entries(PALETTE).map(([k, [hex]]) => [k, hexToRgb(hex)]),
  ),
};

// Read the draft once: the disc, the ground line and the silhouette come from
// its pixels, which see them more reliably than the traced shapes do.
const img = readPng(png);
if (img.alpha) params.png = flattened(img);
const disc = findDisc(img);
const groundBand = animals ? findGround(img) : null;
// The ground line, unless the long line is a perch (findGround).
const ground = animals && groundBand && !groundBand.perch ? groundBand : null;
// With an underlay the paper comes in pass two, after the lines exist.
params.linesPng = underlay
  ? path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), 'illustrator-trace-lines-')),
      'lines.png',
    )
  : '';
// The finished strokes' geometry, for strokeEdge in the underlay.
params.strokesJson = underlay
  ? path.join(path.dirname(params.linesPng), 'strokes.json')
  : '';
params.linesScale = (100 * img.w) / params.size;
const toX = v => (v * params.size) / img.w;
const toY = v => (v * params.size) / img.h;
params.disc = disc
  ? { cx: toX(disc.cx), cy: toY(disc.cy), r: toX(disc.r) }
  : null;
// White marks on the disc (snowflakes, dots), drawn as paper on the circle.
// An object's white on the disc is figure already (draftSubject).
params.discMarks = backdrop && disc && !object ? discMarks(img, disc) : [];
// On an object, which of the disc's pale areas are faces of it (discParts).
const parts = object && disc ? discParts(img, disc) : null;
params.faces = parts ? parts.faces : null;
// On an object, the draft's shading inside its figures (objectShades): paper
// under it and a tint shape of its own in pass two.
const shades = object && underlay ? objectShades(img, disc) : null;
// On a vehicle, where its windows are (vehicleWindows).
params.windows = vehicle ? vehicleWindows(img) : null;
// The draft's figures (draftSubject), for what stands below the ground line,
// the toes and the weights.
const drafted =
  animals && !object && !vehicle ? draftSubject(img, disc, ground, 5) : null;
params.ground = ground
  ? {
      top: toY(ground.top),
      y: toY((ground.top + ground.bottom + 1) / 2),
      x0: toX(ground.x0),
      x1: toX(ground.x1 + 1),
      segs: groundSegments(ground, img.w).map(([a, b]) => [toX(a), toX(b + 1)]),
      below: belowGround(img, ground, drafted).map(([a, b, c, d]) => [
        toX(a),
        toY(b),
        toX(c + 1),
        toY(d + 1),
      ]),
    }
  : null;
// People: the ground line goes behind the figure too, on a layer under the
// fills (pass one). Animals get the plain line instead (simplify).
// The toes standing on it, from the draft's pixels (findToes).
params.toes =
  ground && simplify && drafted
    ? findToes(img, ground, drafted).map(t =>
        t.map(([x, y]) => [toX(x), toY(y)]),
      )
    : [];
params.fine = 1.1;
// Background cells around the figures, for telling an outer contour from a
// line inside the silhouette (pass one's weights).
params.outside = drafted ? outsideCells(img, drafted, ground) : null;

params.features = features ? darkFeatures(img, params.size, groundBand) : [];
// Animals and people take their ink masses from the opened-ink mask, not
// from the colour trace's mean-width rule (inkMasses): the colour trace
// keeps the lines that touch a mass as part of it, a band under every
// stroke. A vehicle keeps the colour trace's ink, which names its windows.
const person = !animals && !vehicle && !underlay;
// People: the draft's colour areas (colourMasks), for the parts and the
// colour pieces below, and so a mass does not take in a lavender sleeve.
const colour = person ? colourMasks(img, params.palette) : null;
const masses =
  animals || person ? inkMasses(img, ground, person, colour) : null;
params.roughenAbsolute = person;
params.inkFromMask = animals || person;
params.inkMask = masses ? masses.file : '';
params.inkMasses = masses ? masses.count : 0;
// People: a shape per closed part, white or tint, in place of the colour
// trace's paper (personParts), and colour only where the draft has a colour
// area (colourAreas).
const toPx = ([x, y]) => [(x * img.w) / params.size, (y * img.h) / params.size];
const personGround = person ? findGround(img) : null;
params.personGround =
  personGround && !personGround.perch
    ? {
        top: toY(personGround.top),
        y: toY((personGround.top + personGround.bottom + 1) / 2),
        x0: toX(personGround.x0),
        x1: toX(personGround.x1 + 1),
      }
    : null;
const figureParts = person
  ? personParts(img, personGround, masses && masses.keep, colour, {
      clothes: clothesAt && clothesAt.map(toPx),
      open: openAt && openAt.map(toPx),
      labels:
        labelsAt &&
        labelsAt.map(l => ({ ...l, at: toPx(l.point) })),
    })
  : null;
// <Name>-parts.json: the parts before the clothes join, in the SVG's units,
// for a tool that shows the guess and lets the designer correct it (each
// part's point goes back as --clothes or --open).
if (figureParts) {
  const sx = params.size / img.w;
  const sy = params.size / img.h;
  const r2 = v => Math.round(v * 100) / 100;
  const d = loops =>
    loops
      .map(f => {
        const pts = [];
        for (let i = 0; i < f.length; i += 2)
          pts.push(`${r2(f[i] * sx)} ${r2(f[i + 1] * sy)}`);
        return `M${pts.join('L')}Z`;
      })
      .join('');
  fs.writeFileSync(
    path.join(outDir, `${name}-parts.json`),
    JSON.stringify(
      {
        viewBox: [0, 0, params.size, params.size],
        parts: figureParts.partsFile.map((p, i) => ({
          id: i,
          d: d(p.loops),
          point: [r2((p.point[0] + 0.5) * sx), r2((p.point[1] + 0.5) * sy)],
          role: p.role,
          guessed: p.guessed,
          ...(p.name ? { name: p.name } : {}),
        })),
      },
      null,
      1,
    ) + '\n',
  );
}
params.parts = figureParts ? figureParts.shapes : [];
params.partsPx = [img.w, img.h];
params.partsLog = figureParts
  ? `parts ${figureParts.whites} white, ${figureParts.tints} tint` +
    (figureParts.split ? `, ${figureParts.split} split at a gap` : '') +
    (figureParts.opened ? `, ${figureParts.opened} left open` : '') +
    (figureParts.merged ? `, ${figureParts.merged} pockets joined` : '') +
    (figureParts.clothes
      ? `, clothes ${figureParts.guessed ? 'guessed ' : ''}from ${
          figureParts.clothes
        } parts in ${figureParts.garments}`
      : '') +
    (figureParts.legs ? `, ${figureParts.legs} desk legs joined` : '') +
    (figureParts.airGuessed
      ? `, ${figureParts.airGuessed} air under the desk guessed`
      : '') +
    (figureParts.hidden ? `, ${figureParts.hidden} under ink dropped` : '') +
    (figureParts.strands ? `, ${figureParts.strands} strands` : '') +
    (figureParts.under ? `, ${figureParts.under} under a desk left open` : '')
  : '';
// People: a lavender or blue-grey area inside a part is the part's (the
// part is Tint), and one on an ink mass (a sheen on a chair) goes: a
// designer leaves the chair solid ink. A colour piece left over turns Tint
// (coolToTint), as a person carries no lavender.
if (person && colour && masses) {
  const near = dilate(
    masses.keep,
    img.w,
    img.h,
    Math.max(2, Math.round(0.006 * img.w)),
  );
  for (const name of ['lavender', 'mid'])
    if (colour[name])
      for (let k = 0; k < img.w * img.h; k++)
        if (near[k] || (figureParts && figureParts.id[k] > 0))
          colour[name][k] = 0;
}
params.coolToTint = person;
// People: where the ink masses lie, a little wider, as a cell map for the
// strokes on them.
params.massCells =
  person && masses
    ? (() => {
        const n = 256;
        const wide = dilate(
          masses.keep,
          img.w,
          img.h,
          Math.max(2, Math.round(0.006 * img.w)),
        );
        const hits = new Uint32Array(n * n);
        const all = new Uint32Array(n * n);
        for (let k = 0; k < img.w * img.h; k++) {
          const x = k % img.w;
          const y = (k - x) / img.w;
          const c =
            Math.floor((y * n) / img.h) * n + Math.floor((x * n) / img.w);
          all[c]++;
          if (wide[k]) hits[c]++;
        }
        let cells = '';
        for (let c = 0; c < n * n; c++)
          cells += all[c] && hits[c] >= 0.5 * all[c] ? '1' : '0';
        return { n, cells };
      })()
    : null;
params.colourAreas = person
  ? colourAreas(img, params.palette, colour, figureParts && figureParts.id)
  : null;

const jsx = `
var P = ${JSON.stringify(params)};
function q(s) { return '"' + String(s).replace(/\\\\/g, '\\\\\\\\').replace(/"/g, '\\\\"') + '"'; }
function rgb(c) { var r = new RGBColor(); r.red = c[0]; r.green = c[1]; r.blue = c[2]; return r; }
function nearest(col) {
  var best = null, bd = 1e9;
  for (var k in P.palette) {
    var p = P.palette[k];
    var d = Math.pow(col.red - p[0], 2) + Math.pow(col.green - p[1], 2) + Math.pow(col.blue - p[2], 2);
    if (d < bd) { bd = d; best = k; }
  }
  return best;
}
function paths(item, out) {
  if (item.typename === 'PathItem') out.push(item);
  else if (item.typename === 'CompoundPathItem') { for (var i = 0; i < item.pathItems.length; i++) out.push(item.pathItems[i]); }
  else if (item.typename === 'GroupItem') { for (var j = 0; j < item.pageItems.length; j++) paths(item.pageItems[j], out); }
  return out;
}
// Illustrator now and then rejects tracing options set right after a
// placement or after opening a file (Error 1200, MRAP), for longer with big
// documents open: try again after a redraw and a pause, up to 20 s.
function retry(fn) {
  for (var t = 0; t < 20; t++) {
    try { return fn(); } catch (e) { if (t === 19) throw e; app.redraw(); $.sleep(1000); }
  }
}
function placeAndTrace(doc, layer) {
  var r = doc.artboards[0].artboardRect;
  var placed = layer.placedItems.add();
  placed.file = new File(P.png);
  placed.width = r[2] - r[0];
  placed.height = r[1] - r[3];
  placed.position = [r[0], r[1]];
  return placed.trace();
}
// The pass runs in a function: if Illustrator fails it (MRAP), its document
// is closed unsaved instead of left open as an Untitled document, and the
// script can run the pass again (runJsx).
var log = [], __doc = null;
function __pass() {
var doc = app.documents.add(DocumentColorSpace.RGB, P.size, P.size);
__doc = doc;
var colourLayer = doc.layers[0]; colourLayer.name = 'Fill';
var lineLayer = doc.layers.add(); lineLayer.name = 'Outline';

// Colour trace, underneath.
var ct = placeAndTrace(doc, colourLayer);
var co = retry(function () { var o = ct.tracing.tracingOptions; o.tracingMode = TracingModeType.TRACINGMODECOLOR; return o; });
try { co.tracingColorTypeValue = TracingColorType.TRACINGLIMITEDCOLOR; } catch (e) {}
try { co.maxColors = 8; } catch (e) {}
try { co.colorFidelity = 20; } catch (e) {}
// Keep white: enclosed white areas are paper fills (they turn light grey in
// dark mode); only the white background touching the artboard edge is removed.
co.fills = true; co.strokes = false; co.ignoreWhite = false;
try { co.tracingMethod = TracingMethodType.TRACINGMETHODABUTTING; } catch (e) {}
co.pathFidelity = 30; co.cornerFidelity = 50; co.noiseFidelity = 70;
app.redraw();
var cg = ct.tracing.expandTracing();
var cp = paths(cg, []), kept = 0, dropped = 0, inkAreas = 0;
var ab = doc.artboards[0].artboardRect;
function touchesEdge(item) {
  var b = item.geometricBounds;
  return b[0] <= ab[0] + 1 || b[1] >= ab[1] - 1 || b[2] >= ab[2] - 1 || b[3] <= ab[3] + 1;
}
// Slivers (animals with an underlay): the draft leaves a thin white gap
// between a line and its fill or the background, and the colour trace keeps
// it as paper — a white double line or rim in dark mode. The underlay covers
// the figure, so line-thin paper goes, and so do tiny line-thin tint pieces.
// Thin is a mean width (2·area/perimeter, a compound path measured whole,
// holes included) under 1.5 pt; decided for every path before any goes.
var s320 = P.size / 320, slivers = 0, sliver = [];
function meanWidth(p) {
  var whole = p.parent.typename === 'CompoundPathItem' ? p.parent.pathItems : [p], a = 0, l = 0;
  for (var q = 0; q < whole.length; q++) { a += whole[q].area; l += whole[q].length; }
  return { width: l > 0 ? (2 * Math.abs(a)) / l : 0, area: Math.abs(a) };
}
for (var i0 = 0; i0 < cp.length; i0++) {
  var c0 = cp[i0];
  if (!(P.inkFromMask && P.linesPng && c0.filled)) continue;
  var k0 = nearest(c0.fillColor), m0 = meanWidth(c0);
  if (!(m0.width < 1.5 * s320 && (k0 === 'paper' || (k0 === 'tint' && m0.area < 20 * s320 * s320)))) continue;
  // A compound path goes whole and once: removing its subpaths one by one
  // leaves an empty, invalid compound behind.
  var w0 = c0.parent.typename === 'CompoundPathItem' ? c0.parent : c0, seen0 = false;
  for (var i1 = 0; i1 < sliver.length; i1++) if (sliver[i1] === w0) seen0 = true;
  if (!seen0) sliver.push(w0);
}
for (var i2 = 0; i2 < sliver.length; i2++) { try { sliver[i2].remove(); dropped++; slivers++; } catch (e5) {} }
if (slivers) cp = paths(cg, []);
// Vehicles (P.windows): the share of an area's points that fall on a window
// in the draft. A window's ink fill is named Window and a paper glint inside
// one Glint, so the mode mapping gives them their roles.
function onWindows(item) { return onCells(item, P.windows, '1'); }
// The share of an item's area on the cells of a cell map that hold a given
// mark, judged by 8 × 8 points over each of its paths' boxes; an item too
// thin for 4 points inside is judged by its anchors.
function onCells(item, M, mark) {
  var subs = item.typename === 'CompoundPathItem' ? item.pathItems : [item], inside = 0, hits = 0, anchors = 0, n = 0;
  var cell = function (a) {
    var gx = Math.floor(((a[0] - ab[0]) / (ab[2] - ab[0])) * M.n), gy = Math.floor(((ab[1] - a[1]) / (ab[1] - ab[3])) * M.n);
    return gx >= 0 && gy >= 0 && gx < M.n && gy < M.n && M.cells.charAt(gy * M.n + gx) === mark;
  };
  for (var s1 = 0; s1 < subs.length; s1++) {
    var one = subs[s1], b = one.geometricBounds, poly = [], m = one.pathPoints.length;
    n += m;
    for (var a0 = 0; a0 < m; a0++) { poly.push(one.pathPoints[a0].anchor); if (cell(poly[a0])) anchors++; }
    for (var sy = 0; sy < 8; sy++)
      for (var sx = 0; sx < 8; sx++) {
        var pt = [b[0] + ((sx + 0.5) / 8) * (b[2] - b[0]), b[1] - ((sy + 0.5) / 8) * (b[1] - b[3])], hit = false;
        for (var e = 0, f = poly.length - 1; e < poly.length; f = e++)
          if ((poly[e][1] > pt[1]) !== (poly[f][1] > pt[1]) && pt[0] < ((poly[f][0] - poly[e][0]) * (pt[1] - poly[e][1])) / (poly[f][1] - poly[e][1]) + poly[e][0]) hit = !hit;
        if (!hit) continue;
        inside++;
        if (cell(pt)) hits++;
      }
  }
  return inside >= 4 ? hits / inside : n ? anchors / n : 0;
}
// People (P.colourAreas): the parts are drawn in place of the colour
// trace's paper and the ink masses in place of its ink, so both go, and a
// colour piece stays only when most of it lies on a colour area of its own
// role in the draft; the rest is the mid tone of a line's rim (the blue
// along hands and cuffs). A compound goes whole and once: taking its
// subpaths one by one leaves an empty, invalid compound behind.
var offColour = 0;
if (P.colourAreas) {
  var gone = [], judged = [];
  for (var i5 = 0; i5 < cp.length; i5++) {
    var c5 = cp[i5];
    if (!c5.filled) continue;
    var k5 = nearest(c5.fillColor);
    var w5 = c5.parent.typename === 'CompoundPathItem' ? c5.parent : c5, seen5 = false;
    for (var i6 = 0; i6 < judged.length; i6++) if (judged[i6] === w5) seen5 = true;
    if (seen5) continue;
    judged.push(w5);
    var mark5 = '';
    for (var r5 = 0; r5 < P.colourAreas.roles.length; r5++) if (P.colourAreas.roles[r5] === k5) mark5 = String(r5);
    if (k5 === 'paper' || k5 === 'ink') gone.push(w5);
    else if (onCells(w5, P.colourAreas, mark5) < 0.5) { gone.push(w5); offColour++; }
  }
  for (var i7 = 0; i7 < gone.length; i7++) { try { gone[i7].remove(); dropped++; } catch (e7) {} }
  if (gone.length) cp = paths(cg, []);
}
function nameWhole(item, label) { (item.parent.typename === 'CompoundPathItem' ? item.parent : item).name = label; }
var windowFills = 0, glints = 0;
for (var i = cp.length - 1; i >= 0; i--) {
  var it = cp[i];
  if (!it.filled) { continue; }
  var k = nearest(it.fillColor);
  if (k === 'paper' && !touchesEdge(it)) {
    it.fillColor = rgb(P.palette.paper); it.stroked = false; kept++;
    if (P.windows && onWindows(it) >= 0.5) { nameWhole(it, 'Glint'); glints++; }
    continue;
  }
  // Ink areas: keep the wide ones (uniform, hair, shoes) as fills; drop the
  // thin, line-like ones, which the stroke trace draws. Mean width ≈ 2·area/perimeter.
  var wide = k === 'ink' && it.length > 0 && (2 * Math.abs(it.area)) / it.length > P.minInkWidth;
  if (k === 'paper' || (k === 'ink' && (!wide || P.inkFromMask))) { it.remove(); dropped++; continue; }
  if (k === 'ink') inkAreas++;
  if (P.coolToTint && (k === 'lavender' || k === 'mid')) k = 'tint';
  it.fillColor = rgb(P.palette[k]); it.stroked = false; kept++;
  if (P.windows && k === 'ink' && onWindows(it) >= 0.5) { nameWhole(it, 'Window'); windowFills++; }
  // Print misregistration: colour shifts off its line; ink areas stay put.
  if (k !== 'ink') it.translate(P.shift[0], P.shift[1]);
}
log.push('colour areas kept ' + kept + ' (ink ' + inkAreas + '), dropped ' + dropped + (slivers ? ' (slivers ' + slivers + ')' : '') + (offColour ? ' (off colour ' + offColour + ')' : '') + (P.windows ? ', windows ' + windowFills + ', glints ' + glints : ''));

// Line trace, on top: strokes only. Lines touch the wide ink areas, so a
// fills trace would merge them into one filled region; the wide areas come
// from the colour trace instead.
var lt = placeAndTrace(doc, lineLayer);
var lo = retry(function () { var o = lt.tracing.tracingOptions; o.tracingMode = TracingModeType.TRACINGMODEBLACKANDWHITE; return o; });
lo.threshold = P.threshold;
lo.fills = false; lo.strokes = true; lo.maxStrokeWeight = P.maxStroke;
lo.ignoreWhite = true;
try { lo.tracingMethod = TracingMethodType.TRACINGMETHODABUTTING; } catch (e) {}
lo.pathFidelity = 55; lo.cornerFidelity = 60; lo.noiseFidelity = 30;
app.redraw();
var lg = lt.tracing.expandTracing();
var lp = paths(lg, []), strokes = 0, fills = 0;

// Simplify (animals): library animals are minimal, and drafts come back with
// more line than they have. Drop specks, join a contour broken into pieces
// end to end, and thin short fur marks: a mark lying along a contour, or one
// crowding another, goes. Marks near an eye or a nose stay (a mouth, an ear).
// Toes, grass and ground (the band just above the lowest line) stay too;
// ground dashes join into one to three long pieces at detail weight, as the
// library draws ground. Grass is left to the review: to the trace a blade
// and a toe look alike.
// Helpers for the simplify step (global: ExtendScript and function
// declarations inside blocks do not mix well).
function dist(a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); }
function readPts(pi) { var a = []; for (var i = 0; i < pi.pathPoints.length; i++) { var pp = pi.pathPoints[i]; a.push({ a: pp.anchor, l: pp.leftDirection, r: pp.rightDirection, t: pp.pointType }); } return a; }
function reversed(a) { var b = []; for (var i = a.length - 1; i >= 0; i--) b.push({ a: a[i].a, l: a[i].r, r: a[i].l, t: a[i].t }); return b; }
function writePts(pi, a) { var an = []; for (var i = 0; i < a.length; i++) an.push(a[i].a); pi.setEntirePath(an); for (var j = 0; j < a.length; j++) { var pp = pi.pathPoints[j]; pp.leftDirection = a[j].l; pp.rightDirection = a[j].r; pp.pointType = a[j].t; } }
// Unit direction leaving a path at its first (end 0) or last (end 1) anchor.
function outDir(a, end) {
  var n = a.length - 1, p = end ? a[n].a : a[0].a, h = end ? a[n].l : a[0].r;
  if (dist(p, h) < 0.3) h = end ? a[n - 1].a : a[1].a;
  var L = dist(p, h) || 1; return [(p[0] - h[0]) / L, (p[1] - h[1]) / L];
}
function bez(p0, p1, p2, p3, t) { var u = 1 - t; return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; }
function samples(a) { var s = [a[0].a]; for (var i = 0; i < a.length - 1; i++) for (var k = 1; k <= 6; k++) s.push(bez(a[i].a, a[i].r, a[i + 1].l, a[i + 1].a, k / 6)); return s; }
function toLine(q, s) {
  var best = 1e9;
  for (var i = 0; i < s.length - 1; i++) {
    var dx = s[i + 1][0] - s[i][0], dy = s[i + 1][1] - s[i][1], L2 = dx * dx + dy * dy;
    var t = L2 ? Math.max(0, Math.min(1, ((q[0] - s[i][0]) * dx + (q[1] - s[i][1]) * dy) / L2)) : 0;
    best = Math.min(best, dist(q, [s[i][0] + t * dx, s[i][1] + t * dy]));
  }
  return best;
}
function lerp2(p, q, t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
function splitAt(p0, p1, p2, p3, t) { var a = lerp2(p0, p1, t), b = lerp2(p1, p2, t), c = lerp2(p2, p3, t), d = lerp2(a, b, t), e = lerp2(b, c, t), f = lerp2(d, e, t); return { left: [p0, a, d, f], right: [f, e, c, p3] }; }
// Toes standing on the ground line trace as part of a ground piece: a tick
// that turns into the line (six on the polar bear's paws). Before the piece
// goes, each tick rising off the line is cut out at the point it leaves the
// line and kept as a stroke of its own.
function cutToes(item, pts, lineY, sc) {
  var rise = 1.5 * sc, near = 0.2 * sc, n = pts.length, i = 0, made = 0;
  while (i < n) {
    if (pts[i].a[1] <= lineY + rise) { i++; continue; }
    var i0 = i;
    while (i < n && pts[i].a[1] > lineY + rise) i++;
    var i1 = i - 1, mid = [], out = [];
    for (var m = i0; m <= i1; m++) mid.push({ a: pts[m].a, l: pts[m].l, r: pts[m].r, t: pts[m].t });
    if (i0 > 0) {
      var A = pts[i0 - 1], B = pts[i0], t0 = 0;
      for (var k0 = 24; k0 >= 0; k0--) if (bez(A.a, A.r, B.l, B.a, k0 / 24)[1] <= lineY + near) { t0 = k0 / 24; break; }
      var rs = splitAt(A.a, A.r, B.l, B.a, t0).right;
      out.push({ a: rs[0], l: rs[0], r: rs[1], t: PointType.CORNER });
      mid[0].l = rs[2];
    }
    out = out.concat(mid);
    if (i1 < n - 1) {
      var C = pts[i1], D = pts[i1 + 1], t1 = 1;
      for (var k1 = 0; k1 <= 24; k1++) if (bez(C.a, C.r, D.l, D.a, k1 / 24)[1] <= lineY + near) { t1 = k1 / 24; break; }
      var ls = splitAt(C.a, C.r, D.l, D.a, t1).left;
      out[out.length - 1].r = ls[1];
      out.push({ a: ls[3], l: ls[2], r: ls[3], t: PointType.CORNER });
    }
    // A tick, not a mound or a stone: narrow, and about toe height.
    var lx = 1e9, hx = -1e9, top = -1e9;
    for (var o = 0; o < out.length; o++) { lx = Math.min(lx, out[o].a[0]); hx = Math.max(hx, out[o].a[0]); top = Math.max(top, out[o].a[1]); }
    if (out.length < 2 || hx - lx > 8 * sc || top - lineY > 12 * sc) continue;
    var dup = item.duplicate(); writePts(dup, out); dup.name = 'Toe'; made++;
  }
  return made;
}
// A toe: a short upright mark standing on the ground line (the polar bear's
// are 2–4 pt), kept whole and drawn without a width profile, which would
// shrink it to a floating dot.
function isToe(it, lineY, sc) {
  if (lineY === null) return false;
  var b = it.geometricBounds;
  return Number(it.length) < 8 * sc && Math.abs(b[3] - lineY) <= 1.5 * sc && b[1] - b[3] >= 1.2 * sc && b[1] - b[3] <= 6 * sc && b[2] - b[0] <= 4 * sc;
}
if (P.simplify) {
  var sc = P.size / 320, specks = 0, joined = 0, ground = 0, thinned = 0, toes = 0;
  var gLine = P.ground ? ab[1] - P.ground.y : null;
  var items = [];
  for (var s0 = 0; s0 < lp.length; s0++) {
    var sp = lp[s0];
    if (!sp.stroked) continue;
    if (isToe(sp, gLine, sc)) { sp.name = 'Toe'; toes++; }
    // An object's specks up to 4 pt go too: a designer removed three of
    // 3.1–3.7 pt from a traced snowman.
    else if (Number(sp.length) < (P.object ? 4 : 3) * sc) { sp.remove(); specks++; continue; }
    items.push({ it: sp, pts: readPts(sp) });
  }
  // Ground marks: flat lines in the band at the ground line (found in the
  // draft's pixels, else the lowest line) — dashes and short grass. They join
  // only each other, into pieces up to half the width.
  var floor = 1e9;
  for (var g0 = 0; g0 < items.length; g0++) floor = Math.min(floor, items[g0].it.geometricBounds[3]);
  var above = 6;
  if (P.ground) { floor = ab[1] - P.ground.top - 2 * sc; above = 8; }
  for (var g1 = 0; g1 < items.length; g1++) { var gb0 = items[g1].it.geometricBounds; items[g1].ground = gb0[1] < floor + above * sc && gb0[3] > floor - 10 * sc; }
  // Join: an end within 4 pt of another end, the line running on within 45°.
  var cosMax = Math.cos(Math.PI / 4), gapMax = 4 * sc;
  for (var guard = 0; guard < 300; guard++) {
    var best = null;
    for (var i1 = 0; i1 < items.length; i1++) {
      if (items[i1].it.closed) continue;
      for (var i2 = i1 + 1; i2 < items.length; i2++) {
        if (items[i2].it.closed || items[i1].ground !== items[i2].ground) continue;
        if (items[i1].ground) {
          var gb1 = items[i1].it.geometricBounds, gb2 = items[i2].it.geometricBounds;
          if (Math.max(gb1[2], gb2[2]) - Math.min(gb1[0], gb2[0]) > 0.5 * P.size) continue;
        }
        for (var e1 = 0; e1 < 2; e1++) for (var e2 = 0; e2 < 2; e2++) {
          var A = items[i1].pts, B = items[i2].pts;
          var pa = e1 ? A[A.length - 1].a : A[0].a, pb = e2 ? B[B.length - 1].a : B[0].a, gap = dist(pa, pb);
          if (gap > gapMax || (best && gap >= best.gap)) continue;
          var da = outDir(A, e1), db = outDir(B, e2);
          if (-(da[0] * db[0] + da[1] * db[1]) < cosMax) continue;
          if (gap > 1 && ((pb[0] - pa[0]) * da[0] + (pb[1] - pa[1]) * da[1]) / gap < 0.3) continue;
          best = { gap: gap, i1: i1, i2: i2, e1: e1, e2: e2 };
        }
      }
    }
    if (!best) break;
    var ia = items[best.i1], ib = items[best.i2];
    var head = best.e1 ? ia.pts : reversed(ia.pts), tail = best.e2 ? reversed(ib.pts) : ib.pts;
    if (best.gap < 0.5) { head[head.length - 1].r = tail[0].r; tail = tail.slice(1); }
    var merged = head.concat(tail);
    writePts(ia.it, merged); ia.pts = merged;
    ib.it.remove(); items.splice(best.i2, 1); joined++;
    if (ia.ground) ground++;
  }
  // Thin fur marks. An object has no fur: its short marks (a scarf's fringe)
  // are drawing, and stay.
  var lens = [], groundY = 1e9;
  for (var t0 = 0; t0 < items.length; t0++) { lens.push(Number(items[t0].it.length)); groundY = Math.min(groundY, items[t0].it.geometricBounds[3]); }
  // Toes sit on the ground line, which need not be the lowest line: snow
  // mounds drawn below it took the polar bear's toes for fur.
  if (P.ground) groundY = ab[1] - P.ground.y;
  var longCut = quantile(lens, 0.75), contours = [], eyes = [];
  for (var t1 = 0; t1 < items.length; t1++) if (lens[t1] >= longCut) contours.push({ it: items[t1].it, s: samples(items[t1].pts) });
  for (var t2 = 0; t2 < P.features.length; t2++) eyes.push([ab[0] + P.features[t2].cx, ab[1] - P.features[t2].cy]);
  items.sort(function (x, y) { return Number(y.it.length) - Number(x.it.length); });
  var marks = [];
  for (var t3 = 0; t3 < items.length && !P.object; t3++) {
    var ti = items[t3].it, tb = ti.geometricBounds, tl = Number(ti.length);
    if (tl >= 20 * sc || tb[3] < groundY + 16 * sc) continue;
    var mid = [(tb[0] + tb[2]) / 2, (tb[1] + tb[3]) / 2], guarded = false;
    for (var t4 = 0; t4 < eyes.length; t4++) if (dist(mid, eyes[t4]) < 20 * sc) guarded = true;
    if (guarded) continue;
    var tp = items[t3].pts, f0 = 1e9, f1 = 1e9;
    for (var t5 = 0; t5 < contours.length; t5++) {
      if (contours[t5].it === ti) continue;
      f0 = Math.min(f0, toLine(tp[0].a, contours[t5].s)); f1 = Math.min(f1, toLine(tp[tp.length - 1].a, contours[t5].s));
    }
    var crowded = false;
    for (var t6 = 0; t6 < marks.length; t6++) if (dist(mid, marks[t6]) < 20 * sc) crowded = true;
    if ((f0 < 4 * sc && f1 < 4 * sc) || crowded) { ti.remove(); items[t3].gone = true; thinned++; } else marks.push(mid);
  }
  // No mouth: a short mark just under the nose (the largest feature) goes,
  // as the designer took the polar bear's out. The eye and nose say enough.
  var mouths = 0, nose = null;
  for (var n0 = 0; n0 < P.features.length; n0++) if (!nose || P.features[n0].rx * P.features[n0].ry > nose.rx * nose.ry) nose = P.features[n0];
  if (nose && !P.object) {
    var nx = ab[0] + nose.cx, ny = ab[1] - nose.cy;
    for (var n1 = 0; n1 < items.length; n1++) {
      if (items[n1].gone) continue;
      var nb = items[n1].it.geometricBounds, nm = [(nb[0] + nb[2]) / 2, (nb[1] + nb[3]) / 2];
      if (Number(items[n1].it.length) < 10 * sc && Math.abs(nm[0] - nx) <= 8 * sc && ny - nm[1] >= 4 * sc && ny - nm[1] <= 14 * sc) { items[n1].it.remove(); items[n1].gone = true; mouths++; }
    }
  }
  // One plain ground line, as under the library animals: the traced dashes
  // and short grass marks go, and one line at detail weight with the line
  // Roughen takes their place, on a Ground layer under the fills, so the
  // figures hide it where they stand. A short mark touching a line above it
  // (a leg) is a foot and stays. Taller grass is left to the review.
  var plain = 0, belowN = 0;
  if (P.ground) {
    var others = [], gx0 = ab[0] + P.ground.x0 - 4 * sc, gx1 = ab[0] + P.ground.x1 + 4 * sc, gyl = ab[1] - P.ground.y;
    for (var p0 = 0; p0 < items.length; p0++) if (!items[p0].ground && !items[p0].gone) others.push(samples(items[p0].pts));
    for (var p1 = 0; p1 < items.length; p1++) {
      var pg = items[p1];
      if (!pg.ground || pg.gone || pg.it.name === 'Toe') continue;
      // Only marks along the line go: a dash past its end (under a snow
      // mound) is drawing.
      var pgb = pg.it.geometricBounds, gIn = Math.min(pgb[2], gx1) - Math.max(pgb[0], gx0);
      if (gIn < 0.5 * (pgb[2] - pgb[0])) continue;
      // A foot lying flat on the line is the line itself, which now shows
      // under the paws; a raised one stays.
      var foot = false, pe = [pg.pts[0].a, pg.pts[pg.pts.length - 1].a], flatOn = true, ps = samples(pg.pts);
      for (var p4 = 0; p4 < ps.length; p4++) if (Math.abs(ps[p4][1] - gyl) > 2.5 * sc) flatOn = false;
      if (Number(pg.it.length) < 12 * sc && !flatOn) for (var p2 = 0; p2 < others.length && !foot; p2++) for (var p3 = 0; p3 < 2; p3++) if (toLine(pe[p3], others[p2]) < 2.5 * sc) foot = true;
      if (!foot) { toes += cutToes(pg.it, pg.pts, gyl, sc); pg.it.remove(); pg.gone = true; plain++; }
    }
    // Above the fills, as the designer placed it on the polar bear, so it
    // shows across the paws; it is drawn only where the draft draws it
    // (groundSegments), so a tail lying across it still breaks it.
    var groundLayer = doc.layers.add(); groundLayer.name = 'Ground';
    groundLayer.move(fillLayerOf(doc), ElementPlacement.PLACEBEFORE);
    var gy = ab[1] - P.ground.y, gsegs = P.ground.segs.length ? P.ground.segs : [[P.ground.x0, P.ground.x1]];
    for (var gs0 = 0; gs0 < gsegs.length; gs0++) {
      var gl = groundLayer.pathItems.add();
      gl.setEntirePath([[ab[0] + gsegs[gs0][0], gy], [ab[0] + gsegs[gs0][1], gy]]);
      gl.filled = false; gl.stroked = true; gl.strokeColor = rgb(P.palette.ink); gl.strokeWidth = P.detail;
      gl.strokeCap = StrokeCap.ROUNDENDCAP; gl.strokeJoin = StrokeJoin.ROUNDENDJOIN;
      try { gl.applyEffect('<LiveEffect name="Adobe Roughen"><Dict data="R size 0.2 R asiz 0.2 R absoluteness 0 R dtal 63 R roundness 1 "/></LiveEffect>'); } catch (e) {}
    }
    // Nothing below the ground line: snow mounds, stones and dashes drawn
    // under it go, lines and colour alike (the designer took three mounds
    // and a dash out from under the polar bear). Only what stands free
    // there in the draft (belowGround): a tail lying across the line stays.
    var belowN = 0, gUnder = gyl - 0.5 * sc, bl = paths(lg, []).concat(paths(cg, []));
    for (var bw0 = 0; bw0 < bl.length; bw0++) {
      try {
        var bi = bl[bw0];
        if (!(bi.stroked || bi.filled) || bi.geometricBounds[1] >= gUnder) continue;
        var bgb = bi.geometricBounds, bcx = (bgb[0] + bgb[2]) / 2 - ab[0], bcy = ab[1] - (bgb[1] + bgb[3]) / 2, free = false;
        for (var bb = 0; bb < P.ground.below.length && !free; bb++) { var BX = P.ground.below[bb]; if (bcx > BX[0] - 2 * sc && bcx < BX[2] + 2 * sc && bcy > BX[1] - 2 * sc && bcy < BX[3] + 2 * sc) free = true; }
        if (!free) continue;
        (bi.parent.typename === 'CompoundPathItem' ? bi.parent : bi).remove(); belowN++;
      } catch (eb) {}
    }
    for (var bw1 = 0; bw1 < items.length; bw1++) { try { items[bw1].it.typename; } catch (eb2) { items[bw1].gone = true; } }
    // The toes from the draft's pixels (findToes) replace the traced ones:
    // thin ticks of three points, as the designer drew them.
    if (P.toes.length) {
      // New art goes to the active document: another one brought to the
      // front during a long trace fails it with "Target layer cannot be
      // modified".
      app.activeDocument = doc;
      var tl0 = paths(lg, []);
      for (var tq = 0; tq < tl0.length; tq++) {
        var tqi = tl0[tq];
        try { if (!tqi.stroked || Number(tqi.length) > 10 * sc) continue; } catch (et) { continue; }
        var tqb = tqi.geometricBounds, hitToe = tqi.name === 'Toe';
        for (var tr = 0; tr < P.toes.length && !hitToe; tr++) {
          var tt = P.toes[tr], tcx = ab[0] + tt[0][0], tty = ab[1] - tt[2][1], tby = ab[1] - tt[0][1];
          if (tqb[0] < tcx + 2 * sc && tqb[2] > tcx - 2 * sc && tqb[3] < tty + 1.5 * sc && tqb[1] > tby - 1.5 * sc) hitToe = true;
        }
        if (hitToe) tqi.remove();
      }
      for (var tw = 0; tw < items.length; tw++) { try { items[tw].it.typename; } catch (et2) { items[tw].gone = true; } }
      for (var tn = 0; tn < P.toes.length; tn++) {
        var ta = [], tk = P.toes[tn];
        for (var tm = 0; tm < 3; tm++) ta.push([ab[0] + tk[tm][0], ab[1] - tk[tm][1]]);
        var toe = lg.pathItems.add(); toe.setEntirePath(ta); toe.name = 'Toe';
        var hx = (ta[2][0] - ta[0][0]) / 6, hy = (ta[2][1] - ta[0][1]) / 6;
        toe.pathPoints[1].leftDirection = [ta[1][0] - hx, ta[1][1] - hy];
        toe.pathPoints[1].rightDirection = [ta[1][0] + hx, ta[1][1] + hy];
        toe.pathPoints[1].pointType = PointType.SMOOTH;
        toe.filled = false; toe.stroked = true;
      }
      toes = P.toes.length;
    }
  }
  // Ground marks left (feet, or all of them without a found ground line) at
  // detail weight: the ground is never the heaviest line in the drawing.
  var groundLines = [];
  for (var g8 = 0; g8 < items.length; g8++) if (items[g8].ground && !items[g8].gone) groundLines.push(items[g8].it);
  lp = paths(lg, []);
  log.push('simplified: specks ' + specks + ', joined ' + (joined - ground) + ' (ground ' + ground + '), fur marks thinned ' + thinned + (mouths ? ', mouth removed' : '') + (P.ground ? ', ground marks replaced by one line ' + plain + (toes ? ', toes kept ' + toes : '') + (belowN ? ', below the ground removed ' + belowN : '') : ''));
}
// People: a stroke lying on an ink mass goes (the edge of a chair, a line
// through the hair): a designer draws the chair, the hair, a keyboard and a
// mouse as solid ink with no outline. And one ground line, whole, behind
// everything: the traced one breaks where a wheel or a shoe stands on it.
if (P.massCells) {
  var onMass = 0;
  for (var m0 = lp.length - 1; m0 >= 0; m0--) {
    var mp = lp[m0];
    if (!mp.stroked || mp.filled) continue;
    var ms = samples(readPts(mp)), mh = 0;
    if (mp.closed) ms = ms.concat(samples(readPts(mp).slice(-1).concat(readPts(mp).slice(0, 1))));
    for (var m1 = 0; m1 < ms.length; m1++) {
      var mx = Math.floor(((ms[m1][0] - ab[0]) / (ab[2] - ab[0])) * P.massCells.n), my = Math.floor(((ab[1] - ms[m1][1]) / (ab[1] - ab[3])) * P.massCells.n);
      if (mx >= 0 && my >= 0 && mx < P.massCells.n && my < P.massCells.n && P.massCells.cells.charAt(my * P.massCells.n + mx) === '1') mh++;
    }
    if (ms.length && mh >= 0.8 * ms.length) { mp.remove(); onMass++; }
  }
  lp = paths(lg, []);
  var plainGround = false;
  if (P.personGround) {
    var gsc = P.size / 320, gfloor = ab[1] - P.personGround.top - 2 * gsc, gone0 = 0;
    for (var g10 = lp.length - 1; g10 >= 0; g10--) {
      var gp = lp[g10];
      if (!gp.stroked) continue;
      var gb = gp.geometricBounds;
      if (gb[1] < gfloor + 8 * gsc && gb[3] > gfloor - 10 * gsc && gb[1] - gb[3] < 4 * gsc) { gp.remove(); gone0++; }
    }
    var pgLayer = doc.layers.add(); pgLayer.name = 'Ground';
    pgLayer.move(fillLayerOf(doc), ElementPlacement.PLACEAFTER);
    var pgl = pgLayer.pathItems.add(), pgy = ab[1] - P.personGround.y;
    pgl.setEntirePath([[ab[0] + P.personGround.x0, pgy], [ab[0] + P.personGround.x1, pgy]]);
    pgl.filled = false; pgl.stroked = true; pgl.strokeColor = rgb(P.palette.ink); pgl.strokeWidth = P.detail;
    pgl.strokeCap = StrokeCap.ROUNDENDCAP; pgl.strokeJoin = StrokeJoin.ROUNDENDJOIN;
    try { pgl.applyEffect('<LiveEffect name="Adobe Roughen"><Dict data="R size 0.2 R asiz 0.2 R absoluteness 0 R dtal 63 R roundness 1 "/></LiveEffect>'); } catch (e) {}
    plainGround = gone0;
  }
  lp = paths(lg, []);
  log.push('strokes on ink masses dropped ' + onMass + (P.personGround ? ', ground pieces replaced by one line ' + plainGround : ''));
}
// Contour or detail: by relative traced width when the draft has a weight
// hierarchy, otherwise by length (long outer contours). Note: \`cut\` and \`name\`
// are read-only globals in Illustrator's ExtendScript, so neither is used here.
var widths = [], lengths = [];
for (var w0 = 0; w0 < lp.length; w0++) if (lp[w0].stroked && lp[w0].name !== 'Toe') { widths.push(Number(lp[w0].strokeWidth)); lengths.push(Number(lp[w0].length)); }
function quantile(arr, q) { var a = arr.slice(0); a.sort(function (x, y) { return x - y; }); return a.length ? a[Math.min(a.length - 1, Math.floor(a.length * q))] : 0; }
var byWidth = quantile(widths, 0.9) >= 1.3 * quantile(widths, 0.1);
var contourCut = byWidth ? quantile(widths, 1 - P.contourShare) : quantile(lengths, 1 - P.contourShare);
var ink = rgb(P.palette.ink);
// A line inside the silhouette (figure on both sides of it, P.outside) is
// detail weight however long it is: the designer thinned the polar bear's
// inner hind-leg line from contour to detail.
function nearOutside(a) {
  var O = P.outside, gx = Math.floor(((a[0] - ab[0]) / (ab[2] - ab[0])) * O.n), gy = Math.floor(((ab[1] - a[1]) / (ab[1] - ab[3])) * O.n), r = 3;
  for (var oy = gy - r; oy <= gy + r; oy++) for (var ox = gx - r; ox <= gx + r; ox++) if (ox >= 0 && oy >= 0 && ox < O.n && oy < O.n && O.cells.charAt(oy * O.n + ox) === '1') return true;
  return false;
}
var innerThinned = 0;
for (var j = 0; j < lp.length; j++) {
  var p = lp[j];
  if (p.stroked && p.name === 'Toe') {
    p.strokeColor = ink; p.strokeWidth = P.fine; p.strokeCap = StrokeCap.ROUNDENDCAP; p.strokeJoin = StrokeJoin.ROUNDENDJOIN; p.filled = false; strokes++;
  } else if (p.stroked) {
    var w = p.strokeWidth, wt = (byWidth ? w : Number(p.length)) >= contourCut ? P.contour : P.detail;
    if (wt === P.contour && P.outside) {
      var os = samples(readPts(p)), oon = 0;
      for (var o0 = 0; o0 < os.length; o0++) if (nearOutside(os[o0])) oon++;
      if (oon < 0.5 * os.length) { wt = P.detail; innerThinned++; }
    }
    p.strokeColor = ink;
    p.strokeWidth = wt;
    p.strokeCap = StrokeCap.ROUNDENDCAP;
    p.strokeJoin = StrokeJoin.ROUNDENDJOIN;
    p.filled = false;
    strokes++;
  } else if (p.filled) {
    p.fillColor = ink; fills++;
  }
}
if (P.simplify) for (var g9 = 0; g9 < groundLines.length; g9++) { try { groundLines[g9].strokeWidth = P.detail; } catch (eg2) {} }
log.push('line strokes ' + strokes + ' (contours by ' + (byWidth ? 'width' : 'length') + ', cut ' + Math.round(contourCut * 100) / 100 + (innerThinned ? ', ' + innerThinned + ' inside the silhouette at detail' : '') + '), ink fills ' + fills);

// Width profiles (animals): copy a carrier stroke onto each traced line's
// anchors. Illustrator's scripting cannot create a width profile, but a
// copied stroke keeps its own. Short lines (fur, whiskers) get point.
var profiled = 0;
if (P.carriers) {
  var carDoc = app.open(new File(P.carriers)), car = {};
  for (var c0 = 0; c0 < carDoc.pathItems.length; c0++) car[carDoc.pathItems[c0].name] = carDoc.pathItems[c0];
  app.activeDocument = doc;
  var lines = paths(lg, []);
  for (var c1 = 0; c1 < lines.length; c1++) {
    var ln = lines[c1];
    if (!ln.stroked || ln.name === 'Toe') continue;
    var src = car[Number(ln.length) < P.pointLength ? 'point' : 'swell'] || car.swell;
    if (!src) continue;
    var dup = src.duplicate(lineLayer, ElementPlacement.PLACEATBEGINNING), anchors = [];
    dup.move(ln, ElementPlacement.PLACEBEFORE);
    for (var c2 = 0; c2 < ln.pathPoints.length; c2++) anchors.push(ln.pathPoints[c2].anchor);
    dup.setEntirePath(anchors);
    for (var c3 = 0; c3 < ln.pathPoints.length; c3++) { var pa = ln.pathPoints[c3], pb = dup.pathPoints[c3]; pb.leftDirection = pa.leftDirection; pb.rightDirection = pa.rightDirection; pb.pointType = pa.pointType; }
    dup.closed = ln.closed; dup.filled = false; dup.stroked = true; dup.strokeColor = ln.strokeColor; dup.strokeWidth = ln.strokeWidth;
    dup.strokeCap = StrokeCap.ROUNDENDCAP; dup.strokeJoin = StrokeJoin.ROUNDENDJOIN;
    ln.remove(); profiled++;
  }
  carDoc.close(SaveOptions.DONOTSAVECHANGES);
  app.activeDocument = doc;
}
log.push('width profiles ' + profiled);

// Backdrop (animals): the library disc is a plain 4-anchor circle whose ragged
// edge comes from Roughen 0.65 %; a traced disc is a lumpy many-anchor shape.
// The circle comes from the draft's pixels (findDisc); the traced disc's area
// says little, since the subject can cover a third of it or more. A draft
// without a disc gets none: the library has animals both ways.
if (P.backdrop) {
  var art = (ab[2] - ab[0]) * (ab[1] - ab[3]);
  var disc = null, discArea = 0, cf = paths(cg, []);
  for (var b0 = 0; b0 < cf.length; b0++) { var bi = cf[b0]; if (bi.filled && nearest(bi.fillColor) === 'tint' && Math.abs(bi.area) > discArea) { disc = bi; discArea = Math.abs(bi.area); } }
  var r0 = 0, dcx = 0, dcy = 0;
  if (P.disc) { r0 = P.disc.r; dcx = ab[0] + P.disc.cx; dcy = ab[1] - P.disc.cy; }
  if (r0) {
    var circleLayer = doc.layers.add(); circleLayer.name = 'Circle'; circleLayer.move(doc, ElementPlacement.PLACEATEND);
    var ring = circleLayer.pathItems.ellipse(dcy + r0, dcx - r0, 2 * r0, 2 * r0);
    ring.stroked = false; ring.filled = true; ring.fillColor = rgb(P.palette.tint);
    try { ring.applyEffect('<LiveEffect name="Adobe Roughen"><Dict data="R size 0.65 R asiz 0.65 R absoluteness 0 R dtal 61 R roundness 1 "/></LiveEffect>'); } catch (e) {}
    // Marks the draft drew on the disc (discMarks: snowflakes, dots), on a
    // layer of their own above the circle, so the plain version without the
    // circle keeps them. Peach: on the designer's polar bear the snow is the
    // one highlight colour.
    if (P.discMarks.length) {
      app.activeDocument = doc;
      var marksLayer = doc.layers.add(); marksLayer.name = 'Marks';
      marksLayer.move(circleLayer, ElementPlacement.PLACEBEFORE);
      var marksGroup = marksLayer.groupItems.add(); marksGroup.name = 'Disc marks';
      for (var dm0 = 0; dm0 < P.discMarks.length; dm0++) {
        var dmk = P.discMarks[dm0], dmade = [];
        if (dmk.loops.length === 1) { var done = marksGroup.pathItems.add(); setLoop(done, dmk.loops[0]); dmade.push(done); }
        else { var dcp = marksGroup.compoundPathItems.add(); for (var dm1 = 0; dm1 < dmk.loops.length; dm1++) { var dsub = dcp.pathItems.add(); setLoop(dsub, dmk.loops[dm1]); dmade.push(dsub); } }
        for (var dm2 = 0; dm2 < dmade.length; dm2++) { dmade[dm2].filled = true; dmade[dm2].stroked = false; dmade[dm2].fillColor = rgb(P.palette.peach); }
      }
      log.push('disc marks ' + P.discMarks.length);
    }
    if (disc && discArea > 0.25 * Math.PI * r0 * r0) {
      var tdb = disc.geometricBounds;
      if (dist([(tdb[0] + tdb[2]) / 2, (tdb[1] + tdb[3]) / 2], [dcx, dcy]) < r0) (disc.parent.typename === 'CompoundPathItem' ? disc.parent : disc).remove();
    }
    // A pale disc often traces as a white interior inside a grey ragged rim:
    // drop the white area that spans the disc and the rim fragments. Collect
    // first and remove each once: a compound path goes whole, and its other
    // subpaths are dead references after that.
    var cleared = 0, rest = paths(cg, []), doomed = [];
    for (var b1 = 0; b1 < rest.length; b1++) {
      var ri = rest[b1];
      try { if (!ri.filled) continue; } catch (e3) { continue; }
      var rk = nearest(ri.fillColor), rb = ri.geometricBounds;
      var spans = rb[2] - rb[0] >= 1.6 * r0 && rb[1] - rb[3] >= 1.6 * r0;
      var rd = Math.sqrt(Math.pow((rb[0] + rb[2]) / 2 - dcx, 2) + Math.pow((rb[1] + rb[3]) / 2 - dcy, 2));
      var rim = rk === 'tint' && rd > 0.88 * r0 && rd < 1.12 * r0 && Math.abs(ri.area) < 0.02 * Math.PI * r0 * r0;
      // A large piece of the traced disc cut off by a line (below the doves'
      // wire): inside the disc's box, reaching its rim. It is the disc's own
      // colour in standard mode, but a lighter patch in dark mode.
      var reach = Math.max(Math.abs(rb[0] - dcx), Math.abs(rb[2] - dcx), Math.abs(rb[1] - dcy), Math.abs(rb[3] - dcy));
      var inBox = rb[0] >= dcx - 1.05 * r0 && rb[2] <= dcx + 1.05 * r0 && rb[3] >= dcy - 1.05 * r0 && rb[1] <= dcy + 1.05 * r0;
      var piece = rk === 'tint' && inBox && reach >= 0.9 * r0 && Math.abs(ri.area) >= 0.08 * Math.PI * r0 * r0;
      if (!((rk === 'paper' && spans) || rim || piece)) continue;
      var whole = ri.parent.typename === 'CompoundPathItem' ? ri.parent : ri, seen = false;
      for (var b2 = 0; b2 < doomed.length; b2++) if (doomed[b2] === whole) seen = true;
      if (!seen) doomed.push(whole);
    }
    for (var b3 = 0; b3 < doomed.length; b3++) { try { doomed[b3].remove(); cleared++; } catch (e4) {} }
    log.push('backdrop replaced, radius ' + Math.round(r0) + ', traced disc parts cleared ' + cleared);
    // An object (P.faces, discParts): a tint fill inside the circle stays
    // only on a face of the object; elsewhere it is the disc showing through
    // (a strip between a line and its paper, the inside of an empty ring),
    // an opaque grey in dark mode. Judged by points over its area, as the
    // white pieces in pass two; a thin strip by its anchors.
    if (P.faces) {
      var FC = P.faces, tintPaths = paths(cg, []), offFace = [];
      var onFace = function (a) {
        var gx = Math.floor(((a[0] - ab[0]) / (ab[2] - ab[0])) * FC.n), gy = Math.floor(((ab[1] - a[1]) / (ab[1] - ab[3])) * FC.n);
        return gx >= 0 && gy >= 0 && gx < FC.n && gy < FC.n && FC.cells.charAt(gy * FC.n + gx) === '1';
      };
      for (var t0 = 0; t0 < tintPaths.length; t0++) {
        var tp = tintPaths[t0];
        try { if (!tp.filled || nearest(tp.fillColor) !== 'tint') continue; } catch (e8) { continue; }
        var tb = tp.geometricBounds;
        if (dist([(tb[0] + tb[2]) / 2, (tb[1] + tb[3]) / 2], [dcx, dcy]) > r0) continue;
        var tpoly = [], tn = tp.pathPoints.length, tin = 0, ton = 0, tanch = 0;
        for (var t1 = 0; t1 < tn; t1++) { tpoly.push(tp.pathPoints[t1].anchor); if (onFace(tpoly[t1])) tanch++; }
        for (var ty = 0; ty < 8; ty++)
          for (var tx = 0; tx < 8; tx++) {
            var tpt = [tb[0] + ((tx + 0.5) / 8) * (tb[2] - tb[0]), tb[1] - ((ty + 0.5) / 8) * (tb[1] - tb[3])], thit = false;
            for (var te = 0, tf = tpoly.length - 1; te < tpoly.length; tf = te++)
              if ((tpoly[te][1] > tpt[1]) !== (tpoly[tf][1] > tpt[1]) && tpt[0] < ((tpoly[tf][0] - tpoly[te][0]) * (tpt[1] - tpoly[te][1])) / (tpoly[tf][1] - tpoly[te][1]) + tpoly[te][0]) thit = !thit;
            if (!thit) continue;
            tin++;
            if (onFace(tpt)) ton++;
          }
        if (tin >= 4 ? ton >= 0.5 * tin : tn && tanch >= 0.5 * tn) continue;
        var twhole = tp.parent.typename === 'CompoundPathItem' ? tp.parent : tp, tseen = false;
        for (var t2 = 0; t2 < offFace.length; t2++) if (offFace[t2] === twhole) tseen = true;
        if (!tseen) offFace.push(twhole);
      }
      var throughGone = 0;
      for (var t3 = 0; t3 < offFace.length; t3++) { try { offFace[t3].remove(); throughGone++; } catch (e9) {} }
      log.push('object: faces ' + FC.count + ', disc showing through cleared ' + throughGone);
    }
  } else log.push('backdrop: no disc in the draft, none drawn');
}

// Ink masses (animals and people): wing and tail tips, a nose, a dark patch,
// a person's hair or a dark chair, traced from the opened-ink mask, on top
// of the other fills.
if (P.inkMask) {
  var ip = fillLayerOf(doc).placedItems.add();
  ip.file = new File(P.inkMask);
  ip.width = ab[2] - ab[0]; ip.height = ab[1] - ab[3]; ip.position = [ab[0], ab[1]];
  var itr = ip.trace(), io = retry(function () { var o = itr.tracing.tracingOptions; o.tracingMode = TracingModeType.TRACINGMODEBLACKANDWHITE; return o; });
  io.threshold = 128;
  io.fills = true; io.strokes = false; io.ignoreWhite = true;
  io.pathFidelity = 40; io.cornerFidelity = 50; io.noiseFidelity = 20;
  app.redraw();
  var ig = itr.tracing.expandTracing();
  ig.move(fillLayerOf(doc), ElementPlacement.PLACEATBEGINNING);
  ig.name = 'Ink';
  var ips = paths(ig, []);
  for (var ik = 0; ik < ips.length; ik++) { ips[ik].filled = true; ips[ik].stroked = false; ips[ik].fillColor = rgb(P.palette.ink); }
  log.push('ink masses ' + P.inkMasses);
}
// People: the parts (personParts), white and tint, a shape each in one
// group under the other fills, drawn from their outlines (partOutline) with
// smooth points: each point's handles run parallel to its neighbours, a
// sixth of the way to them (Catmull-Rom).
function setLoop(item, flat) {
  var sx = (ab[2] - ab[0]) / P.partsPx[0], sy = (ab[1] - ab[3]) / P.partsPx[1], a = [], n = flat.length / 2;
  for (var i = 0; i < n; i++) a.push([ab[0] + flat[2 * i] * sx, ab[1] - flat[2 * i + 1] * sy]);
  item.setEntirePath(a);
  item.closed = true;
  for (var j = 0; j < n; j++) {
    var prev = a[(j - 1 + n) % n], next = a[(j + 1) % n], pp = item.pathPoints[j];
    var ix = a[j][0] - prev[0], iy = a[j][1] - prev[1], ox = next[0] - a[j][0], oy = next[1] - a[j][1];
    var li = Math.sqrt(ix * ix + iy * iy), lo = Math.sqrt(ox * ox + oy * oy);
    // A turn of more than 60° (the foot of a desk leg, a desk top's corner)
    // is a corner point: smooth handles there overshoot into a spike.
    if (!li || !lo || (ix * ox + iy * oy) / (li * lo) < 0.5) {
      pp.rightDirection = a[j]; pp.leftDirection = a[j]; pp.pointType = PointType.CORNER;
      continue;
    }
    // Handles along the neighbours' chord, each at most a third of its own
    // segment, so a short segment beside a long one does not loop.
    var tx = (next[0] - prev[0]) / 6, ty = (next[1] - prev[1]) / 6, tl = Math.sqrt(tx * tx + ty * ty) || 1;
    var rr = Math.min(1, lo / 3 / tl), rl = Math.min(1, li / 3 / tl);
    pp.rightDirection = [a[j][0] + tx * rr, a[j][1] + ty * rr];
    pp.leftDirection = [a[j][0] - tx * rl, a[j][1] - ty * rl];
    pp.pointType = PointType.SMOOTH;
  }
}
if (P.parts.length) {
  var partsGroup = fillLayerOf(doc).groupItems.add();
  partsGroup.move(fillLayerOf(doc), ElementPlacement.PLACEATEND);
  partsGroup.name = 'Parts';
  for (var pi0 = 0; pi0 < P.parts.length; pi0++) {
    var part = P.parts[pi0], colour = rgb(part.tint ? P.palette.tint : P.palette.paper), made = [];
    if (part.loops.length === 1) { var one = partsGroup.pathItems.add(); setLoop(one, part.loops[0]); made.push(one); if (part.name) one.name = part.name; }
    else {
      var cpi = partsGroup.compoundPathItems.add();
      if (part.name) cpi.name = part.name;
      for (var lp0 = 0; lp0 < part.loops.length; lp0++) { var sub = cpi.pathItems.add(); setLoop(sub, part.loops[lp0]); made.push(sub); }
    }
    for (var mk = 0; mk < made.length; mk++) { made[mk].filled = true; made[mk].stroked = false; made[mk].fillColor = colour; }
  }
  log.push(P.partsLog + ' (' + partsGroup.pageItems.length + ' shapes)');
}
function fillLayerOf(d) { for (var fl = 0; fl < d.layers.length; fl++) if (d.layers[fl].name === 'Fill') return d.layers[fl]; return d.layers[0]; }

// Fill finish. Reference drawings keep fill edges smooth and most fills
// exactly under their line; the hand-made look comes from a few fills sitting
// 0.5–0.7 pt off it, which the colour shift above gives. --fill-rough (a faint
// absolute Roughen on fills) and --ink-shift (offset the ink clothing too)
// are opt-in; neither is in the reference drawings.
var fillFx = '<LiveEffect name="Adobe Roughen"><Dict data="R size 0.4 R asiz 0.4 R absoluteness 1 R dtal 20 R roundness 1 "/></LiveEffect>';
var gb = lg.geometricBounds, headLine = gb[1] - 0.2 * (gb[1] - gb[3]);
var fp = paths(cg, []), finished = 0, inkShifted = 0;
for (var f = 0; f < fp.length; f++) {
  var fi = fp[f];
  if (!fi.filled) continue;
  var fk = nearest(fi.fillColor);
  if (fk === 'paper') continue;
  if (P.inkShift && fk === 'ink' && fi.geometricBounds[1] < headLine) { fi.translate(P.shift[0], P.shift[1]); inkShifted++; }
  if (P.fillRough) { try { fi.applyEffect(fillFx); finished++; } catch (e) {} }
}
log.push('fills roughened ' + finished + ', ink clothing shifted ' + inkShifted);

// Eyes and noses (animals), found in the draft by darkFeatures: on top, in ink.
if (P.features.length) {
  var featureLayer = doc.layers.add(); featureLayer.name = 'Features';
  for (var fe = 0; fe < P.features.length; fe++) {
    var ft = P.features[fe];
    var dot = featureLayer.pathItems.ellipse(ab[1] - (ft.cy - ft.ry), ab[0] + (ft.cx - ft.rx), 2 * ft.rx, 2 * ft.ry);
    dot.stroked = false; dot.filled = true; dot.fillColor = rgb(P.palette.ink);
  }
}
log.push('features ' + P.features.length);

// Roughen, as in the library's .ai sources.
var roughened = 0;
if (P.roughen) {
  // A person's lines take an absolute tremor, the same on a short face
  // line as on the long seat contour; a relative 0.2 % made the long lines
  // wobble and left the short ones smooth (Mann sjåfør).
  var fx = P.roughenAbsolute
    ? '<LiveEffect name="Adobe Roughen"><Dict data="R size 0.3 R asiz 0.3 R absoluteness 1 R dtal 40 R roundness 1 "/></LiveEffect>'
    : '<LiveEffect name="Adobe Roughen"><Dict data="R size 0.2 R asiz 0.2 R absoluteness 0 R dtal 63 R roundness 1 "/></LiveEffect>';
  // Strokes only: on large traced fills a relative Roughen turns the edge hairy.
  var all = paths(lg, []);
  for (var m = 0; m < all.length; m++) {
    if (!all[m].stroked) continue;
    try { all[m].applyEffect(fx); roughened++; } catch (e) {}
  }
}
log.push('roughened ' + roughened);

var saveOpts = new IllustratorSaveOptions();
doc.saveAs(new File(P.ai), saveOpts);
if (P.strokesJson) {
  // The strokes' centre lines (Outline, Ground) and the closed shapes
  // (Features, the Ink group), for the paper's edge in Node (strokeEdge).
  var sj = [];
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var addPath = function (p, kind) {
    if (p.hidden || p.pathPoints.length < 2) return;
    var a = [];
    for (var k = 0; k < p.pathPoints.length; k++) { var pq = p.pathPoints[k]; a.push('[' + [r2(pq.anchor[0]), r2(pq.anchor[1]), r2(pq.leftDirection[0]), r2(pq.leftDirection[1]), r2(pq.rightDirection[0]), r2(pq.rightDirection[1])].join(',') + ']'); }
    sj.push('{"kind":"' + kind + '","closed":' + (p.closed ? 'true' : 'false') + ',"sw":' + (p.stroked ? r2(p.strokeWidth) : 0) + ',"pts":[' + a.join(',') + ']}');
  };
  var walkPaths = function (it, kind) {
    if (it.hidden) return;
    if (it.typename === 'GroupItem') { for (var j = 0; j < it.pageItems.length; j++) walkPaths(it.pageItems[j], kind); }
    else if (it.typename === 'CompoundPathItem') { for (var j2 = 0; j2 < it.pathItems.length; j2++) addPath(it.pathItems[j2], kind); }
    else if (it.typename === 'PathItem') addPath(it, kind);
  };
  for (var sl = 0; sl < doc.layers.length; sl++) {
    var sly = doc.layers[sl];
    var kindOf = sly.name === 'Outline' ? 'line' : sly.name === 'Ground' ? 'ground' : sly.name === 'Features' ? 'feature' : '';
    for (var sm = 0; sm < sly.pageItems.length; sm++) {
      var sit = sly.pageItems[sm];
      if (kindOf) walkPaths(sit, kindOf);
      else if (sly.name === 'Fill' && sit.name === 'Ink') walkPaths(sit, 'feature');
    }
  }
  var sf = new File(P.strokesJson); sf.encoding = 'UTF-8'; sf.open('w');
  sf.write('{"ab":[' + doc.artboards[0].artboardRect.join(',') + '],"items":[' + sj.join(',') + ']}'); sf.close();
}
if (P.linesPng) {
  // The finished lines alone (Outline, Ground, Features and the Ink group),
  // for the underlay in pass two: everything else is hidden, and the file is
  // closed without saving afterwards.
  for (var hl = 0; hl < doc.layers.length; hl++) {
    var ly = doc.layers[hl];
    if (ly.name === 'Circle') ly.visible = false;
    if (ly.name === 'Fill')
      for (var hi = 0; hi < ly.pageItems.length; hi++) {
        var hit = ly.pageItems[hi];
        if (hit.name === 'Ink') continue;
        // A vehicle's windows close its outline in the drawing, so its ink
        // fills stay in the lines too; only the colour areas go.
        if (P.windows && hit === cg) {
          var cps = paths(cg, []);
          for (var hj = 0; hj < cps.length; hj++) {
            try { if (cps[hj].filled && nearest(cps[hj].fillColor) === 'ink') continue; } catch (eh) {}
            (cps[hj].parent.typename === 'CompoundPathItem' ? cps[hj].parent : cps[hj]).hidden = true;
          }
          continue;
        }
        hit.hidden = true;
      }
  }
  var po = new ExportOptionsPNG24();
  po.horizontalScale = po.verticalScale = P.linesScale;
  po.artBoardClipping = true; po.antiAliasing = true; po.transparency = false;
  doc.exportFile(new File(P.linesPng), ExportType.PNG24, po);
  log.push('saved ' + P.ai + ', lines rendered for the underlay');
} else {
  var svgOpts = new ExportOptionsSVG();
  svgOpts.embedRasterImages = false;
  svgOpts.coordinatePrecision = 2;
  try { svgOpts.cssProperties = SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES; } catch (e) {}
  try { svgOpts.fontType = SVGFontType.OUTLINEFONT; } catch (e) {}
  doc.exportFile(new File(P.svg), ExportType.SVG, svgOpts);
  log.push('saved ' + P.ai + ' and ' + P.svg);
}
doc.close(SaveOptions.DONOTSAVECHANGES);
__doc = null;
return log.join(' | ');
}
var __result;
try { __result = __pass(); } catch (e) { try { if (__doc) __doc.close(SaveOptions.DONOTSAVECHANGES); } catch (e2) {} throw new Error(e.message + " (line " + e.line + ")"); }
__result;
`;

// Pass two (animals with an underlay): paper under each figure, from the
// draft's silhouette cut back to the finished lines (underlaySubject), so it
// ends under the middle of every line — also where simplify removed a fur
// mark the draft's outline still has.
const jsx2 = P => `
var P = ${JSON.stringify(P)};
function rgb(c) { var r = new RGBColor(); r.red = c[0]; r.green = c[1]; r.blue = c[2]; return r; }
function paths(item, out) {
  if (item.typename === 'PathItem') out.push(item);
  else if (item.typename === 'CompoundPathItem') { for (var i = 0; i < item.pathItems.length; i++) out.push(item.pathItems[i]); }
  else if (item.typename === 'GroupItem') { for (var j = 0; j < item.pageItems.length; j++) paths(item.pageItems[j], out); }
  return out;
}
function fillLayerOf(d) { for (var fl = 0; fl < d.layers.length; fl++) if (d.layers[fl].name === 'Fill') return d.layers[fl]; return d.layers[0]; }
function retry(fn) {
  for (var t = 0; t < 20; t++) {
    try { return fn(); } catch (e) { if (t === 19) throw e; app.redraw(); $.sleep(1000); }
  }
}
var log = [], __doc = null;
function __pass() {
var doc = app.open(new File(P.ai)), ab = doc.artboards[0].artboardRect;
__doc = doc;
app.redraw();
// White pieces from the colour trace that lie outside every figure: most of
// their anchors fall outside the figure map (figureCells). Inside a figure
// white stays (the underlay covers it anyway, and holes stay holes).
if (P.figures) {
  var F = P.figures, whites = [], outsideWhite = [], onPaperWhite = [], fillItems = fillLayerOf(doc).pageItems;
  // paths() walks groups and compounds, not a layer: start from its items.
  for (var w9 = 0; w9 < fillItems.length; w9++) paths(fillItems[w9], whites);
  var inFigure = function (a) {
    var gx = Math.floor(((a[0] - ab[0]) / (ab[2] - ab[0])) * F.n), gy = Math.floor(((ab[1] - a[1]) / (ab[1] - ab[3])) * F.n);
    return gx >= 0 && gy >= 0 && gx < F.n && gy < F.n && F.cells.charAt(gy * F.n + gx) === '1';
  };
  for (var w0 = 0; w0 < whites.length; w0++) {
    var wp = whites[w0];
    try { if (!wp.filled || wp.fillColor.typename !== 'RGBColor' || wp.fillColor.red < 250 || wp.fillColor.green < 250 || wp.fillColor.blue < 250) continue; } catch (e6) { continue; }
    // Sample the shape's area, not its corners: a white triangle between a
    // disc's edge, a sign and its post has corners on the figures but lies
    // outside them. Points on a grid over its bounds, kept when inside its
    // anchor polygon, tested against the figure map.
    var poly = [], n0 = wp.pathPoints.length;
    for (var w1 = 0; w1 < n0; w1++) poly.push(wp.pathPoints[w1].anchor);
    var gb = wp.geometricBounds, inside = 0, out = 0;
    for (var sy = 0; sy < 8; sy++)
      for (var sx = 0; sx < 8; sx++) {
        var pt = [gb[0] + ((sx + 0.5) / 8) * (gb[2] - gb[0]), gb[1] - ((sy + 0.5) / 8) * (gb[1] - gb[3])];
        var hit = false;
        for (var e = 0, f = poly.length - 1; e < poly.length; f = e++)
          if ((poly[e][1] > pt[1]) !== (poly[f][1] > pt[1]) && pt[0] < ((poly[f][0] - poly[e][0]) * (pt[1] - poly[e][1])) / (poly[f][1] - poly[e][1]) + poly[e][0]) hit = !hit;
        if (!hit) continue;
        inside++;
        if (!inFigure(pt)) out++;
      }
    // A thin strip catches few grid points: judge it by its anchors.
    var anchorsOut = 0;
    for (var w3 = 0; w3 < n0; w3++) if (!inFigure(poly[w3])) anchorsOut++;
    if (inside >= 4 ? out >= 0.6 * inside : n0 && anchorsOut >= 0.7 * n0) { outsideWhite.push(wp); continue; }
    // An object or an animal keeps one white surface per figure, its paper:
    // a white piece of the colour trace lying on the paper is a second white
    // on top (with holes where the buttons are), so it goes, as a designer
    // removed them from a traced snowman and the polar bear's silhouette
    // copy. A glint in a window stays.
    if (!P.paperCells) continue;
    var wname = String(wp.name) + ' ' + (wp.parent.typename === 'CompoundPathItem' ? String(wp.parent.name) : '');
    if (/Glint/.test(wname)) continue;
    var onPaper = 0, PC = P.paperCells;
    var paperAt = function (a) {
      var gx = Math.floor(((a[0] - ab[0]) / (ab[2] - ab[0])) * PC.n), gy = Math.floor(((ab[1] - a[1]) / (ab[1] - ab[3])) * PC.n);
      return gx >= 0 && gy >= 0 && gx < PC.n && gy < PC.n && PC.cells.charAt(gy * PC.n + gx) === '1';
    };
    for (var sy2 = 0; sy2 < 8; sy2++)
      for (var sx2 = 0; sx2 < 8; sx2++) {
        var pt2 = [gb[0] + ((sx2 + 0.5) / 8) * (gb[2] - gb[0]), gb[1] - ((sy2 + 0.5) / 8) * (gb[1] - gb[3])];
        var hit2 = false;
        for (var e2 = 0, f2 = poly.length - 1; e2 < poly.length; f2 = e2++)
          if ((poly[e2][1] > pt2[1]) !== (poly[f2][1] > pt2[1]) && pt2[0] < ((poly[f2][0] - poly[e2][0]) * (pt2[1] - poly[e2][1])) / (poly[f2][1] - poly[e2][1]) + poly[e2][0]) hit2 = !hit2;
        if (hit2 && paperAt(pt2)) onPaper++;
      }
    var anchorsOn = 0;
    for (var w4 = 0; w4 < n0; w4++) if (paperAt(poly[w4])) anchorsOn++;
    if (inside >= 4 ? onPaper >= 0.8 * inside : n0 && anchorsOn >= 0.8 * n0) {
      var wwhole = wp.parent.typename === 'CompoundPathItem' ? wp.parent : wp, wseen = false;
      for (var w5 = 0; w5 < onPaperWhite.length; w5++) if (onPaperWhite[w5] === wwhole) wseen = true;
      if (!wseen) onPaperWhite.push(wwhole);
    }
  }
  var whiteGone = 0;
  for (var w2 = 0; w2 < outsideWhite.length; w2++) { try { outsideWhite[w2].remove(); whiteGone++; } catch (e7) {} }
  log.push('white outside the figures removed ' + whiteGone);
  var whiteOnPaper = 0;
  for (var w6 = 0; w6 < onPaperWhite.length; w6++) { try { onPaperWhite[w6].remove(); whiteOnPaper++; } catch (e9) {} }
  if (P.paperCells) log.push('second white on the paper removed ' + whiteOnPaper);
}
// An object's shading (P.shadeMask, objectShades): tint shapes traced from the
// draft's shading, under the colour fills and over the underlay, named Shade.
// The colour trace merged it with the disc, and the backdrop step took it out.
if (P.shadeMask) {
  var sp = fillLayerOf(doc).placedItems.add();
  sp.file = new File(P.shadeMask);
  sp.width = ab[2] - ab[0]; sp.height = ab[1] - ab[3]; sp.position = [ab[0], ab[1]];
  var st0 = sp.trace(), so = retry(function () { var o = st0.tracing.tracingOptions; o.tracingMode = TracingModeType.TRACINGMODEBLACKANDWHITE; return o; });
  so.threshold = 128;
  so.fills = true; so.strokes = false; so.ignoreWhite = true;
  so.pathFidelity = 20; so.cornerFidelity = 30; so.noiseFidelity = 80;
  app.redraw();
  var sg = st0.tracing.expandTracing(), shadeCount = 0;
  var stops = sg.typename === 'GroupItem' ? sg.pageItems : [sg], sshapes = [];
  for (var s0 = 0; s0 < stops.length; s0++) sshapes.push(stops[s0]);
  for (var s1 = 0; s1 < sshapes.length; s1++) {
    var shade = sshapes[s1].duplicate(fillLayerOf(doc), ElementPlacement.PLACEATEND), sps = paths(shade, []);
    shade.name = 'Shade';
    for (var s2 = 0; s2 < sps.length; s2++) { sps[s2].filled = true; sps[s2].stroked = false; sps[s2].fillColor = rgb(P.palette.tint); }
    shadeCount++;
  }
  sg.remove();
  log.push('shading ' + shadeCount);
}
// Paper underlay under the subject, traced from the mask: one shape per
// figure (a hen and a chick standing apart each get theirs), with the holes
// the mask has (between legs) kept open.
if (P.mask) {
  var mp = fillLayerOf(doc).placedItems.add();
  mp.file = new File(P.mask);
  mp.width = ab[2] - ab[0]; mp.height = ab[1] - ab[3]; mp.position = [ab[0], ab[1]];
  var mt = mp.trace(), mo = retry(function () { var o = mt.tracing.tracingOptions; o.tracingMode = TracingModeType.TRACINGMODEBLACKANDWHITE; return o; });
  mo.threshold = 128;
  mo.fills = true; mo.strokes = false; mo.ignoreWhite = true;
  // An animal's paper is one smooth shape: the designer cut the polar bear's
  // from 44 points to 33. An object keeps the closer fit its corners need.
  mo.pathFidelity = P.object ? 20 : 12; mo.cornerFidelity = 30; mo.noiseFidelity = 80;
  app.redraw();
  var mg = mt.tracing.expandTracing(), underlays = 0, underArea = 0, artArea = (ab[2] - ab[0]) * (ab[1] - ab[3]);
  var tops = mg.typename === 'GroupItem' ? mg.pageItems : [mg], shapes = [];
  for (var u = 0; u < tops.length; u++) shapes.push(tops[u]);
  for (var u1 = 0; u1 < shapes.length; u1++) {
    var mparts = paths(shapes[u1], []), ma = 0;
    for (var u2 = 0; u2 < mparts.length; u2++) ma = Math.max(ma, Math.abs(mparts[u2].area));
    if (ma < P.minUnderlay * artArea) continue;
    var under = shapes[u1].duplicate(fillLayerOf(doc), ElementPlacement.PLACEATEND), ups = paths(under, []);
    under.name = 'Underlay';
    for (var u3 = 0; u3 < ups.length; u3++) { ups[u3].filled = true; ups[u3].stroked = false; ups[u3].fillColor = rgb(P.palette.paper); }
    underlays++; underArea += ma;
  }
  mg.remove();
  log.push('underlay ' + underlays + ' shape' + (underlays === 1 ? '' : 's') + ', ' + Math.round(underArea) + ' pt2');
}
doc.save();
var svgOpts = new ExportOptionsSVG();
svgOpts.embedRasterImages = false;
svgOpts.coordinatePrecision = 2;
try { svgOpts.cssProperties = SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES; } catch (e) {}
try { svgOpts.fontType = SVGFontType.OUTLINEFONT; } catch (e) {}
doc.exportFile(new File(P.svg), ExportType.SVG, svgOpts);
log.push('saved ' + P.ai + ' and ' + P.svg);
doc.close(SaveOptions.DONOTSAVECHANGES);
__doc = null;
return log.join(' | ');
}
var __result;
try { __result = __pass(); } catch (e) { try { if (__doc) __doc.close(SaveOptions.DONOTSAVECHANGES); } catch (e2) {} throw new Error(e.message + " (line " + e.line + ")"); }
__result;
`;

function runJsx(code) {
  const file = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), 'illustrator-trace-')),
    'trace.jsx',
  );
  fs.writeFileSync(file, code);
  const script = `with timeout of 1800 seconds
  tell application ${JSON.stringify(
    app,
  )} to do javascript (read POSIX file ${JSON.stringify(file)} as «class utf8»)
end timeout`;
  // Illustrator now and then fails a trace step with MRAP or TNAC, reports
  // an object it just made as invalid, or a layer as locked that is not
  // ("Target layer cannot be modified"), for no reason in the drawing (the same
  // script runs through the next time); the pass has closed its document,
  // so run it again, up to three times in all.
  for (let attempt = 1; ; attempt++) {
    try {
      return execFileSync('osascript', ['-e', script], {
        encoding: 'utf8',
        timeout: 1860000,
      }).trim();
    } catch (e) {
      const why = String(e.stderr || e.message);
      if (
        attempt >= 3 ||
        !/MRAP|Object is invalid|TNAC|Target layer cannot be modified/.test(why)
      )
        throw e;
      console.error(
        `Illustrator failed (${
          /MRAP/.test(why) ? 'MRAP' : 'invalid object'
        }), attempt ${attempt} of 3: again`,
      );
      // A pause first: right after a failure Illustrator often fails the
      // next attempt's first trace too.
      execFileSync('sleep', [String(5 * attempt)]);
    }
  }
}
let result = runJsx(jsx);
if (params.linesPng) {
  const strokes = fs.existsSync(params.strokesJson)
    ? JSON.parse(fs.readFileSync(params.strokesJson, 'utf8'))
    : null;
  const subject = underlaySubject(
    img,
    disc,
    ground,
    readPng(params.linesPng),
    strokes,
    parts ? parts.holes : null,
    vehicle,
    shades,
    object,
  );
  params.mask = savePng(img.w, img.h, k => subject[k], 'underlay.png');
  params.shadeMask = shades
    ? savePng(img.w, img.h, k => shades[k], 'shades.png')
    : '';
  if (shades) result += ` | object shading areas ${shades.count}`;
  if (subject.edge)
    result += ` | paper edge: ${subject.edge.chords} chords, ${subject.edge.removed} px off, ${subject.edge.added} px on`;
  params.figures = figureCells(img, subject.interior);
  // An animal's too: the colour trace's white silhouette on top of the
  // underlay is a second white the designer took off the polar bear.
  params.paperCells =
    object || (animals && !vehicle) ? paperCells(img, subject) : null;
  result += ' | ' + runJsx(jsx2(params));
}
console.log(result);

// Dark and contrast versions by exact palette mapping. The Circle layer is
// the backdrop: it shares tint's colour in standard mode, but in the library
// the disc is Ebony 20 at 30 % opacity in dark mode and Blue 90 in contrast
// mode, while small tint fills turn Ebony 30 and Blue 40.
const svg = fs.readFileSync(params.svg, 'utf8');
const MODES = [
  ['darkmode', 1],
  ['contrast', 2],
];
function modeSvg(base, mode, idx) {
  let out = markBackdrop(base);
  if (vehicle) out = markVehicle(out);
  for (const [, values] of Object.entries(PALETTE)) {
    const from = values[0];
    out = out.replace(new RegExp(from, 'gi'), `__${values[idx].slice(1)}__`);
  }
  return out
    .replace(/__([0-9A-F]{6})__/g, '#$1')
    .replace(/__BACKDROP__/g, backdropFill(mode))
    .replace(/__VEHICLE__/g, mode === 'darkmode' ? '#999AA7' : '#FFFFFF')
    .replace(/__WINDOW__/g, mode === 'darkmode' ? '#FFEEB3' : '#626493');
}
for (const [mode, idx] of MODES) {
  const file = path.join(outDir, `${name}-${mode}.svg`);
  fs.writeFileSync(file, modeSvg(svg, mode, idx));
  console.log(file);
}
// An animal on a disc also comes as the library's two versions (Musk.svg and
// Musk-background.svg), as the designer split the polar bear: -background
// has the circle and no tint shading on the body (the inner ear's goes too),
// -plain has no circle and keeps the shading. The marks drawn on the disc
// (a snowflake, dots) are in both. <Name>.svg keeps everything, for the check
// against the draft.
const circleAt = groupRange(svg, 'Circle');
if (animals && !object && circleAt) {
  const [c0, c1] = circleAt;
  const noTint = part =>
    part.replace(
      /<(?:path|polygon|polyline|rect|circle|ellipse)\b[^>]*fill="#EAEAF1"[^>]*\/>/gi,
      '',
    );
  const versions = {
    background:
      noTint(svg.slice(0, c0)) + svg.slice(c0, c1) + noTint(svg.slice(c1)),
    plain: svg.slice(0, c0) + svg.slice(c1),
  };
  for (const [kind, base] of Object.entries(versions)) {
    const file = path.join(outDir, `${name}-${kind}.svg`);
    fs.writeFileSync(file, base);
    console.log(file);
    for (const [mode, idx] of MODES) {
      const modeFile = path.join(outDir, `${name}-${kind}-${mode}.svg`);
      fs.writeFileSync(modeFile, modeSvg(base, mode, idx));
      console.log(modeFile);
    }
  }
}

// Where a top-level group with this id starts and ends in an exported SVG.
function groupRange(text, id) {
  const start = text.indexOf(`<g id="${id}"`);
  if (start < 0) return null;
  const tags = /<g[\s>]|<\/g>/g;
  tags.lastIndex = start;
  let depth = 0;
  for (let m; (m = tags.exec(text)); ) {
    depth += m[0] === '</g>' ? -1 : 1;
    if (!depth) return [start, m.index + 4];
  }
  return null;
}

// The fill of the backdrop disc per mode (palette.md, role backdrop).
function backdropFill(mode) {
  return mode === 'darkmode'
    ? 'fill="#CCCDD4" fill-opacity="0.3"'
    : 'fill="#393D79"';
}

// On a vehicle (--vehicle), marks the white fills, the underlay among them,
// as the vehicle body and the ink fills named Window as windows, so the mode
// mapping gives them the library's vehicle roles (palette.md: vehicle,
// window). The glints stay paper.
function markVehicle(svg) {
  return svg.replace(/<(?:path|rect|polygon|circle|ellipse)\b[^>]*>/g, tag => {
    const id = (tag.match(/\bid="([^"]*)"/) || [])[1] || '';
    if (/^Window/.test(id))
      return tag.replace(/fill="#181C56"/i, 'fill="__WINDOW__"');
    if (/^Glint/.test(id)) return tag;
    return tag.replace(/fill="#FFFFFF"/i, 'fill="__VEHICLE__"');
  });
}

// Marks the tint fills inside the exported Circle layer, so the mode mapping
// gives them the backdrop colour instead of tint's.
function markBackdrop(svg) {
  const start = svg.indexOf('<g id="Circle"');
  if (start < 0) return svg;
  const tags = /<g[\s>]|<\/g>/g;
  tags.lastIndex = start;
  let depth = 0;
  for (let m; (m = tags.exec(svg)); ) {
    depth += m[0] === '</g>' ? -1 : 1;
    if (depth) continue;
    const end = m.index + 4;
    return (
      svg.slice(0, start) +
      svg.slice(start, end).replace(/fill="#EAEAF1"/gi, '__BACKDROP__') +
      svg.slice(end)
    );
  }
  return svg;
}

// Luminance and a blue-ish flag per pixel. Pure JS: decodes 8-bit RGB(A) PNGs.
function readPng(file) {
  const buf = fs.readFileSync(file);
  let pos = 8;
  let w = 0;
  let h = 0;
  let type = 2;
  const idat = [];
  while (pos < buf.length) {
    const n = buf.readUInt32BE(pos);
    const kind = buf.toString('latin1', pos + 4, pos + 8);
    const body = buf.subarray(pos + 8, pos + 8 + n);
    if (kind === 'IHDR') {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
      type = body[9];
    } else if (kind === 'IDAT') idat.push(body);
    pos += 12 + n;
  }
  const bpp = type === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const lum = new Uint8Array(w * h);
  const blueish = new Uint8Array(w * h);
  const rgb = new Uint8Array(w * h * 3);
  let prev = new Uint8Array(stride);
  for (let y = 0, i = 0; y < h; y++) {
    const f = raw[i++];
    const line = new Uint8Array(raw.subarray(i, i + stride));
    i += stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? line[x - bpp] : 0;
      const b = prev[x];
      const c = x >= bpp ? prev[x - bpp] : 0;
      if (f === 1) line[x] = (line[x] + a) & 255;
      else if (f === 2) line[x] = (line[x] + b) & 255;
      else if (f === 3) line[x] = (line[x] + ((a + b) >> 1)) & 255;
      else if (f === 4) {
        const pa = Math.abs(b - c);
        const pb = Math.abs(a - c);
        const pc = Math.abs(a + b - 2 * c);
        line[x] =
          (line[x] + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 255;
      }
    }
    for (let x = 0; x < w; x++) {
      // Transparent pixels count as white: flattened onto paper (see below).
      const a = bpp === 4 ? line[x * bpp + 3] / 255 : 1;
      const [r, g, bl] = [0, 1, 2].map(c =>
        Math.round(line[x * bpp + c] * a + 255 * (1 - a)),
      );
      lum[y * w + x] = (r * 3 + g * 6 + bl) / 10;
      blueish[y * w + x] = bl >= r && bl >= g ? 1 : 0;
      rgb.set([r, g, bl], (y * w + x) * 3);
    }
    prev = line;
  }
  return { w, h, lum, blueish, rgb, alpha: type === 6 };
}

// A draft with an alpha channel, written again as plain RGB on white:
// Illustrator's Image Trace reads clear pixels as black, so a transparent
// library PNG traced as one dark square.
function flattened({ w, h, rgb }) {
  const rows = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++)
    Buffer.from(rgb.buffer, y * w * 3, w * 3).copy(rows, y * (w * 3 + 1) + 1);
  return writePng(w, h, rows, 'draft.png');
}

// Eyes and noses in the draft, as ellipses in artboard points (y down): dots
// that stand free, and thick spots that remain once the lines are eroded away
// (a nose drawn at the end of a line). Lines, fur marks and ground dashes are
// too thin or too long to pass.
function darkFeatures(img, size, ground) {
  const { w, h, lum } = img;
  const dark = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) dark[k] = lum[k] < 100 ? 1 : 0;
  const box = c => [c.x1 - c.x0 + 1, c.y1 - c.y0 + 1];
  const small = c => Math.max(...box(c)) <= 0.045 * w;
  const round = c => Math.max(...box(c)) / Math.min(...box(c)) <= 2.2;
  // A smaller animal in a group has a proportionally smaller eye: a dot down
  // to (0.0045·w)² still counts when it is round, solid and stands free, with
  // no other ink within a few pixels — specks on lines and in hatching do not.
  const free = c => {
    const pad = Math.max(2, Math.round(0.003 * w));
    for (let y = Math.max(0, c.y0 - pad); y <= Math.min(h - 1, c.y1 + pad); y++)
      for (
        let x = Math.max(0, c.x0 - pad);
        x <= Math.min(w - 1, c.x1 + pad);
        x++
      ) {
        const inside = x >= c.x0 && x <= c.x1 && y >= c.y0 && y <= c.y1;
        if (!inside && dark[y * w + x]) return false;
      }
    return true;
  };
  const fill = c => c.n / (box(c)[0] * box(c)[1]);
  const dots = components(dark, w, h).filter(
    c =>
      small(c) &&
      round(c) &&
      ((c.n >= (0.006 * w) ** 2 && fill(c) >= 0.45) ||
        (c.n >= (0.0045 * w) ** 2 &&
          Math.max(...box(c)) / Math.min(...box(c)) <= 1.5 &&
          fill(c) >= 0.6 &&
          free(c))),
  );
  const r = Math.max(2, Math.round(0.0045 * w));
  const spots = components(erode(dark, w, h, r), w, h)
    .filter(c => c.n >= 9)
    .map(c => ({ x0: c.x0 - r, x1: c.x1 + r, y0: c.y0 - r, y1: c.y1 + r }))
    .filter(
      c =>
        small(c) &&
        round(c) &&
        !dots.some(
          d => d.x0 <= c.x1 && c.x0 <= d.x1 && d.y0 <= c.y1 && c.y0 <= d.y1,
        ),
    );
  // Grass clumps on the ground line look like eyes too, also where they sit
  // under the subject's own silhouette, so no spot in the band just above the
  // line counts: an eye or a nose is never that close to the ground.
  const kept = [...dots, ...spots].filter(c => {
    const cy = (c.y0 + c.y1) / 2;
    return !ground || cy < ground.top - 0.03 * h || cy > ground.bottom + 2;
  });
  const [sx, sy] = [size / w, size / h];
  return kept.map(c => ({
    cx: ((c.x0 + c.x1 + 1) / 2) * sx,
    cy: ((c.y0 + c.y1 + 1) / 2) * sy,
    rx: ((c.x1 - c.x0 + 1) / 2) * sx,
    ry: ((c.y1 - c.y0 + 1) / 2) * sy,
  }));
}

function components(mask, w, h) {
  const seen = new Uint8Array(w * h);
  const out = [];
  for (let k = 0; k < w * h; k++) {
    if (!mask[k] || seen[k]) continue;
    const c = { n: 0, x0: w, x1: 0, y0: h, y1: 0 };
    const stack = [k];
    seen[k] = 1;
    while (stack.length) {
      const p = stack.pop();
      const x = p % w;
      const y = (p - x) / w;
      c.n++;
      c.x0 = Math.min(c.x0, x);
      c.x1 = Math.max(c.x1, x);
      c.y0 = Math.min(c.y0, y);
      c.y1 = Math.max(c.y1, y);
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && mask[q] && !seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
    }
    out.push(c);
  }
  return out;
}

// Keeps a pixel when the whole square of radius r around it is dark.
function erode(mask, w, h, r) {
  const span = 2 * r + 1;
  const across = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0, run = 0; x < w; x++) {
      run = mask[y * w + x] ? run + 1 : 0;
      if (run >= span) across[y * w + x - r] = 1;
    }
  const out = new Uint8Array(w * h);
  for (let x = 0; x < w; x++)
    for (let y = 0, run = 0; y < h; y++) {
      run = across[y * w + x] ? run + 1 : 0;
      if (run >= span) out[(y - r) * w + x] = 1;
    }
  return out;
}

// Silhouette of the subject in the draft, black on white, for --underlay. The
// line gaps are closed by growing the dark line pixels; the outside is then
// flooded from the image edge. Inside the backdrop disc only disc-coloured
// pixels let the flood through, so white areas behind a gap in a contour
// stay inside.
function draftSubject(
  img,
  disc,
  ground,
  grow = 5,
  sides = false,
  object = false,
  shades = null,
) {
  const { w, h, lum } = img;
  // Grow a mask by r pixels (square kernel, two passes).
  const growBy = (m, r) => {
    const t = new Uint8Array(w * h);
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++)
      for (let x = 0, run = -1; x < w; x++) {
        for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++)
          if (m[y * w + k]) {
            run = 1;
            break;
          } else run = 0;
        t[y * w + x] = run;
      }
    for (let x = 0; x < w; x++)
      for (let y = 0; y < h; y++) {
        let v = 0;
        for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++)
          if (t[k * w + x]) {
            v = 1;
            break;
          }
        out[y * w + x] = v;
      }
    return out;
  };
  const ink = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) ink[k] = lum[k] < 120 ? 1 : 0;
  // Everything reachable from the image edge without crossing a wall.
  const flood = walls => {
    const reached = new Uint8Array(w * h);
    const stack = [];
    for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
    while (stack.length) {
      const k = stack.pop();
      // An object's shading (objectShades) closes its figure where the
      // outline is open: a snowman's ball whose bottom lies past the disc,
      // where white would let the flood in.
      if (reached[k] || walls[k] || (shades && shades[k])) continue;
      const x = k % w;
      const y = (k - x) / w;
      // On an object only the disc's own pale lets it through there: a
      // scarf, a hat band or a peach detail lying on the disc is figure,
      // with paper under it.
      if (
        disc &&
        (x - disc.cx) ** 2 + (y - disc.cy) ** 2 < (disc.r - 6) ** 2 &&
        (lum[k] > 238 || (object && !(lum[k] >= 212 && img.blueish[k])))
      )
        continue;
      reached[k] = 1;
      if (x > 0) stack.push(k - 1);
      if (x < w - 1) stack.push(k + 1);
      if (y > 0) stack.push(k - w);
      if (y < h - 1) stack.push(k + w);
    }
    return reached;
  };
  // Walls close gaps up to about 10 px at 1024. Closing wider (16 px) would
  // give a seagull's far wing its paper, but bridges paper between figures
  // standing close (a hen and a chick, two doves), which is worse.
  const wall = growBy(ink, grow);
  if (sides) closeSides(wall, ink, w, h);
  const outside = flood(wall);
  // Shrink back so the underlay sits just inside the lines, then drop thin
  // spurs (a ground dash touching a paw) by shrinking and regrowing the
  // inside: they would show as pale slivers in dark mode.
  // The inside of the figures without their line walls, for removing white
  // pieces that lie outside every figure (pass two).
  const interior = outside.map((v, k) => (!v && !wall[k] ? 1 : 0));
  const shrunk = growBy(outside, Math.max(1, grow - 1));
  const core = growBy(shrunk, grow + 3).map(v => 1 - v);
  const outer = growBy(core, grow + 3).map(v => 1 - v); // 1 = background
  // Pull the edge in under the middle of the line. The trace gives lines a
  // width profile that thins toward the ends; paper reaching the line's outer
  // edge would show past those ends as a white rim in dark mode.
  const pull = Math.max(1, Math.round(0.003 * w));
  const inner = erode(
    outer.map(v => 1 - v),
    w,
    h,
    pull,
  );
  for (let k = 0; k < w * h; k++) outer[k] = inner[k] ? 0 : 1;
  if (ground) {
    // Paper stops at the top of the ground line: below it, it would show as a
    // pale strip under the feet in dark mode. Except inside a closed figure
    // that crosses the line (an egg sitting in the grass): what stays
    // enclosed once the ground line itself is taken out of the walls. A
    // contour crossing the line keeps its pixels in the band — there is ink
    // just above and below it — so only the line goes.
    const lineless = ink.slice();
    const reach = 3;
    const inkNear = (y, x) => {
      if (y < 0 || y >= h) return false;
      for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx;
        if (xx >= 0 && xx < w && ink[y * w + xx]) return true;
      }
      return false;
    };
    for (let y = ground.top; y <= ground.bottom; y++)
      for (let x = 0; x < w; x++)
        if (
          ink[y * w + x] &&
          !(inkNear(ground.top - reach, x) && inkNear(ground.bottom + reach, x))
        )
          lineless[y * w + x] = 0;
    const open = flood(growBy(lineless, grow));
    for (let k = ground.top * w; k < w * h; k++)
      if (outer[k] || open[k]) outer[k] = 1;
    // In the band just above the line keep only what hangs down from the
    // subject; pockets closed off between grass blades and the line are not
    // part of it. Widened a little, so feet and paw edges keep their paper.
    const bandTop = Math.max(0, ground.top - Math.round(0.04 * h));
    const hang = new Uint8Array(w * h);
    for (let x = 0; x < w; x++)
      for (let y = bandTop; y < ground.top && !outer[y * w + x]; y++)
        hang[y * w + x] = 1;
    const near = growBy(hang, grow);
    for (let y = bandTop; y < ground.top; y++)
      for (let x = 0; x < w; x++) if (!near[y * w + x]) outer[y * w + x] = 1;
  }
  const subject = outer.map(v => 1 - v);
  subject.interior = interior;
  return subject;
}

// Grows a mask by r pixels (square), correct at the image edges.
function dilate(mask, w, h, r) {
  const t = new Uint8Array(w * h);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0, last = -Infinity; x < w; x++) {
      if (mask[y * w + x]) last = x;
      t[y * w + x] = x - last <= r ? 1 : 0;
    }
    for (let x = w - 1, last = Infinity; x >= 0; x--) {
      if (mask[y * w + x]) last = x;
      if (last - x <= r) t[y * w + x] = 1;
    }
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0, last = -Infinity; y < h; y++) {
      if (t[y * w + x]) last = y;
      out[y * w + x] = y - last <= r ? 1 : 0;
    }
    for (let y = h - 1, last = Infinity; y >= 0; y--) {
      if (t[y * w + x]) last = y;
      if (last - y <= r) out[y * w + x] = 1;
    }
  }
  return out;
}

// A vehicle drawn in side view is often left open at one end: the last car
// of a train runs off with its lines and no end line, as in the library's
// train, whose body is grey right up to where its lines start. Walls at the
// left and right edge of the ink, from its top to its bottom, close those
// ends; the sky above the roof and the space below the body stay open at the
// top and bottom.
function closeSides(wall, ink, w, h) {
  let x0 = w;
  let x1 = -1;
  let y0 = h;
  let y1 = -1;
  for (let k = 0; k < w * h; k++)
    if (ink[k]) {
      const x = k % w;
      const y = (k - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  if (x1 < 0) return;
  for (let y = y0; y <= y1; y++)
    for (const x of [x0, x0 + 1, x1 - 1, x1]) wall[y * w + x] = 1;
  // A side view's long lines break around the wheels and doors (a bus's
  // skirt stops short of each wheel), wider than the closing: along a row,
  // a gap of up to 6 % of the width between two pieces of ink is wall too.
  // The space under the body and between roof units runs across rows or is
  // wider, so it stays open.
  const gap = Math.round(0.06 * w);
  for (let y = y0; y <= y1; y++) {
    let last = -1;
    for (let x = x0; x <= x1; x++) {
      if (!ink[y * w + x]) continue;
      if (last >= 0 && x - last > 1 && x - last <= gap)
        for (let g = last + 1; g < x; g++) wall[y * w + g] = 1;
      last = x;
    }
  }
}

// The underlay: the draft's silhouette (draftSubject) cut back to the
// finished lines, rendered in pass one. Inside the lines means: not reached
// from the edge once gaps up to 2 % of the width are closed, and the edge
// then pulled in to about the middle of the line. The draft decides what is
// figure (open contours, the space between two birds); the lines decide
// where its edge is, so paper no longer shows past a fur mark simplify
// removed, or past a line end that thins.
function underlaySubject(
  img,
  disc,
  ground,
  lines,
  strokes,
  holes,
  vehicle = false,
  shades = null,
  object = false,
) {
  const { w, h } = img;
  // A vehicle's contour is open in wider gaps than an animal's (a bus's
  // front and back), and a train's last car runs off its open end: close
  // gaps up to 2 % of the width and wall off the vehicle's sides (closeSides).
  const draft = vehicle
    ? draftSubject(img, disc, ground, Math.round(0.01 * w), true)
    : draftSubject(img, disc, ground, 5, false, object, shades);
  const ink = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const lx = Math.min(lines.w - 1, Math.floor((x * lines.w) / w));
      const ly = Math.min(lines.h - 1, Math.floor((y * lines.h) / h));
      ink[y * w + x] = lines.lum[ly * lines.w + lx] < 128 ? 1 : 0;
    }
  const gap = Math.max(2, Math.round(0.02 * w));
  const wall = dilate(ink, w, h, gap);
  if (vehicle) closeSides(wall, ink, w, h);
  if (shades) for (let k = 0; k < w * h; k++) if (shades[k]) wall[k] = 1;
  // On an object, inside the disc only the disc's own pale is background,
  // as in draftSubject: white and colour are figure. An outline left open
  // wider than the closing (a snowman's head below the hat brim, a nose)
  // does not let the flood take the head.
  const figureWhite = k => {
    if (!object || !disc) return false;
    if (img.lum[k] >= 212 && img.lum[k] <= 238 && img.blueish[k]) return false;
    const x = k % w;
    const y = (k - x) / w;
    return (x - disc.cx) ** 2 + (y - disc.cy) ** 2 < (disc.r - 6) ** 2;
  };
  const outside = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const k = stack.pop();
    if (outside[k] || wall[k] || figureWhite(k)) continue;
    outside[k] = 1;
    const x = k % w;
    if (x > 0) stack.push(k - 1);
    if (x < w - 1) stack.push(k + 1);
    if (k >= w) stack.push(k - w);
    if (k < w * h - w) stack.push(k + w);
  }
  const pull = Math.max(1, Math.round(0.003 * w));
  // Back to the line's edge, then on into the line only: through a thin
  // stretch of a line it would cut the paper on its other side, a dark
  // sliver along the inside of a contour.
  // The way back stays inside the closing walls, so where the flood
  // stopped at figure white it takes nothing off the figure.
  const atLine = dilate(outside, w, h, gap);
  const intoLine = dilate(outside, w, h, gap + pull);
  const beyond = atLine.map((v, k) =>
    outside[k] || (v && wall[k]) || (intoLine[k] && ink[k]) ? 1 : 0,
  );
  const subject = draft.map((v, k) => (v && !beyond[k] ? 1 : 0));
  // Inside the disc white counts as figure (draftSubject), but outside it a
  // fluffy outline's gaps let the background in, so the draft's paper can
  // stop exactly at the disc's edge (a white Samoyed: paper on the upper
  // body, none below the circle). Continue it there: from paper on the disc's
  // rim into what the finished lines enclose and is not paper yet. Only a
  // piece that touches such a cut grows, so a pocket between two figures
  // the lines happen to close stays open; below the ground line nothing grows.
  let continued = 0;
  if (disc) {
    const rim = disc.r - 6;
    // Inside the lines closed a little tighter than above: wide closing also
    // fills hollows just outside a contour (beside a dove's tail).
    const tight = Math.max(2, Math.round(0.016 * w));
    const tightWall = dilate(ink, w, h, tight);
    const tightOut = new Uint8Array(w * h);
    const fill = [];
    for (let x = 0; x < w; x++) fill.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) fill.push(y * w, y * w + w - 1);
    while (fill.length) {
      const k = fill.pop();
      if (tightOut[k] || tightWall[k]) continue;
      tightOut[k] = 1;
      const x = k % w;
      if (x > 0) fill.push(k - 1);
      if (x < w - 1) fill.push(k + 1);
      if (k >= w) fill.push(k - w);
      if (k < w * h - w) fill.push(k + w);
    }
    const tightBeyond = dilate(tightOut, w, h, tight + pull);
    // Never across a finished line: growth spreads only through the gaps a
    // fluffy outline leaves, so it stops at a dove's drawn contour.
    const open = k => !tightBeyond[k] && !subject[k] && !ink[k];
    const grown = new Uint8Array(w * h);
    const queue = [];
    const y0 = Math.max(1, Math.floor(disc.cy - rim - 3));
    const y1 = Math.min(h - 2, Math.ceil(disc.cy + rim + 3));
    for (let y = y0; y <= y1; y++)
      for (let x = 1; x < w - 1; x++) {
        const k = y * w + x;
        if (!subject[k]) continue;
        // The paper's edge sits a little inside the rim: the draft's mask is
        // shrunk and pulled under the lines after the flood.
        const d = Math.hypot(x - disc.cx, y - disc.cy);
        if (d < rim - 0.015 * w || d > rim + 3) continue;
        for (const q of [k - 1, k + 1, k - w, k + w]) {
          const qx = q % w;
          const qy = (q - qx) / w;
          if (Math.hypot(qx - disc.cx, qy - disc.cy) < d) continue;
          if (open(q) && !grown[q]) {
            grown[q] = 1;
            queue.push(q);
          }
        }
      }
    // Grow each piece from its own seeds, and keep it only when the cut it
    // continues is long — a body cut by the circle (the Samoyed's) runs for a
    // good stretch of the rim; a white pocket that happens to reach inside
    // the disc touches it for a few pixels.
    const stop = ground ? ground.top * w : w * h;
    const piece = new Int32Array(w * h);
    const seedsOf = [0];
    let id = 0;
    for (const seed of queue) {
      if (piece[seed]) {
        seedsOf[piece[seed]]++;
        continue;
      }
      id++;
      seedsOf.push(1);
      piece[seed] = id;
      const stack = [seed];
      while (stack.length) {
        const k = stack.pop();
        const x = k % w;
        for (const q of [
          x > 0 ? k - 1 : -1,
          x < w - 1 ? k + 1 : -1,
          k - w,
          k + w,
        ])
          if (q >= 0 && q < stop && !piece[q] && open(q)) {
            piece[q] = id;
            stack.push(q);
          }
      }
    }
    const longCut = 0.05 * w;
    for (let k = 0; k < w * h; k++)
      if (piece[k] && seedsOf[piece[k]] >= longCut) {
        grown[k] = 1;
        subject[k] = 1;
        continued++;
      } else grown[k] = 0;
    subject.grown = grown;
    subject.cuts = seedsOf.slice(1);
  }
  subject.continued = continued;
  // The paper's edge along the strokes (rule 21), before the footprint and
  // the smoothing.
  if (strokes) subject.edge = strokeEdge(subject, ink, strokes, ground, w, h);
  // The ground line runs behind the body (animals and people stand in front
  // of it): where the body stands on the line, its paper covers the line's
  // thickness, down to just past its bottom edge — not below, which would
  // show as a pale strip under the feet. The plain ground line is on a layer
  // under the fills, so it disappears behind the body there.
  if (ground) {
    // The drawn ground line is detail weight with a little tremor, thicker
    // than a thin line in the draft: cover about 0.6 % of the width either
    // side of its centre. A body counts as standing on it when its paper
    // comes that close above it.
    const centre = (ground.top + ground.bottom + 1) / 2;
    const reach = Math.max(3, Math.round(0.006 * w));
    const from = Math.max(0, Math.floor(centre - reach));
    const foot = Math.min(h - 1, Math.ceil(centre + reach));
    for (let x = 0; x < w; x++) {
      // Where the draft shows the line (under a paw, between the legs) the
      // paper stops at it, so the line under the fills shows; it hides only
      // where the draft hides it (a tail lying across it).
      if (ground.at && ground.at[x] >= 0) {
        const lineTop = Math.max(0, Math.round(ground.at[x]) - 1);
        for (let y = lineTop; y <= foot; y++) subject[y * w + x] = 0;
        continue;
      }
      let stands = false;
      for (let y = Math.max(0, from - reach); y < from; y++)
        if (subject[y * w + x]) stands = true;
      if (!stands) continue;
      for (let y = from; y <= foot; y++) subject[y * w + x] = 1;
    }
  }
  // An object's shading (objectShades) has the whole figure's paper under it,
  // and under the line beside it, but never past the line.
  if (shades) {
    const under = dilate(shades, w, h, Math.max(2, Math.round(0.004 * w)));
    for (let k = 0; k < w * h; k++)
      if (shades[k] || (under[k] && ink[k])) subject[k] = 1;
  }
  // An object's white fills the whole figure: a small pocket closed in by
  // its paper and lines (a thin white wedge under a hat brim, which the
  // spur removal took) gets paper too. Its holes are cut after this.
  if (object) {
    const solid = subject.map((v, k) => (v || ink[k] ? 1 : 0));
    const open = new Uint8Array(w * h);
    const fill = [];
    for (let x = 0; x < w; x++) fill.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) fill.push(y * w, y * w + w - 1);
    while (fill.length) {
      const k = fill.pop();
      if (open[k] || solid[k]) continue;
      open[k] = 1;
      const x = k % w;
      if (x > 0) fill.push(k - 1);
      if (x < w - 1) fill.push(k + 1);
      if (k >= w) fill.push(k - w);
      if (k < w * h - w) fill.push(k + w);
    }
    const seen = new Uint8Array(w * h);
    for (let k0 = 0; k0 < w * h; k0++) {
      if (solid[k0] || open[k0] || seen[k0]) continue;
      const part = [k0];
      seen[k0] = 1;
      for (let i = 0; i < part.length; i++) {
        const p = part[i];
        const x = p % w;
        for (const q of [
          x > 0 ? p - 1 : -1,
          x < w - 1 ? p + 1 : -1,
          p - w,
          p + w,
        ])
          if (q >= 0 && q < w * h && !solid[q] && !open[q] && !seen[q]) {
            seen[q] = 1;
            part.push(q);
          }
      }
      if (part.length <= (0.04 * w) ** 2) for (const k of part) subject[k] = 1;
    }
  }
  // An object's holes (discParts): no paper inside an empty ring on the disc,
  // nor under its line, so the disc shows there in every mode.
  if (holes) {
    const cut = dilate(holes, w, h, Math.max(2, Math.round(0.012 * w)));
    for (let k = 0; k < w * h; k++) if (cut[k]) subject[k] = 0;
  }
  // Smooth the edge: the square grow and shrink steps leave stairs on a
  // diagonal or ragged edge (a fluffy chest against the disc), which show in
  // both modes. A box blur of about 4 px at 1024, thresholded at half,
  // rounds them off without moving the edge.
  const r = Math.max(2, Math.round(0.004 * w));
  const across = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    let sum = 0;
    for (let x = -r; x < w; x++) {
      if (x + r < w) sum += subject[y * w + x + r];
      if (x - r - 1 >= 0) sum -= subject[y * w + x - r - 1];
      if (x >= 0) across[y * w + x] = sum;
    }
  }
  const side = (2 * r + 1) ** 2;
  const keepGrown = subject.grown;
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let y = -r; y < h; y++) {
      if (y + r < h) sum += across[(y + r) * w + x];
      if (y - r - 1 >= 0) sum -= across[(y - r - 1) * w + x];
      if (y >= 0) subject[y * w + x] = sum * 2 >= side ? 1 : 0;
    }
  }
  if (keepGrown) subject.grown = keepGrown;
  // Inside a figure in both the draft and the finished lines: a cloud that
  // closes against a wing in the draft but stays open in the lines is not.
  subject.interior = draft.interior.map((v, k) =>
    (v && !outside[k]) || (subject[k] && !draft[k] && !beyond[k]) ? 1 : 0,
  );
  return subject;
}

// The paper's edge follows the strokes (rule 21), the way a designer cuts it
// by hand: along each contour stroke, and across a gap between two strokes
// in a straight line. Walking round the paper's outline, each contour stroke
// hands over to the next one: from its free end the edge goes on in the
// stroke's own direction until it meets the next stroke (a back line carries
// on behind the tail, so the notch between them stays background), else
// from end to end, else between the nearest points. Paper past these chords
// goes and a dent short of them fills, but only near the edge: nothing
// changes deeper than 1.5 % of the width, no chord runs to the ground line,
// and the ground band keeps its footprint. Against a designer's own cut of
// a Samoyed this takes the visible difference down by about 40 %.
function strokeEdge(subject, ink, strokes, ground, w, h) {
  const [ax0, ay0, ax1, ay1] = strokes.ab;
  const sx = w / (ax1 - ax0);
  const sy = h / (ay0 - ay1);
  const at = (x, y) => {
    const xx = Math.round(x);
    const yy = Math.round(y);
    return xx >= 0 && yy >= 0 && xx < w && yy < h ? yy * w + xx : -1;
  };
  const bez = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    const f = i =>
      u * u * u * p0[i] +
      3 * u * u * t * p1[i] +
      3 * u * t * t * p2[i] +
      t * t * t * p3[i];
    return [f(0), f(1)];
  };
  // Centre-line points per path, and which path each stroke pixel is.
  const lines = [];
  const sid = new Int32Array(w * h).fill(-1);
  for (const s of strokes.items) {
    const a = s.pts;
    const segs = s.closed ? a.length : a.length - 1;
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const p = a[i];
      const q = a[(i + 1) % a.length];
      const n = Math.max(
        8,
        Math.ceil((Math.hypot(q[0] - p[0], q[1] - p[1]) * sx) / 2),
      );
      for (let k = i ? 1 : 0; k <= n; k++) {
        const [x, y] = bez(
          [p[0], p[1]],
          [p[4], p[5]],
          [q[2], q[3]],
          [q[0], q[1]],
          k / n,
        );
        pts.push([(x - ax0) * sx, (ay0 - y) * sy]);
      }
    }
    if (!pts.length) continue;
    const id =
      lines.push({
        pts,
        free: !s.closed && s.kind === 'line',
        ground: s.kind === 'ground',
      }) - 1;
    const rad = Math.max(1, Math.round(((s.sw || 1) * sx) / 2));
    for (const [x, y] of pts)
      for (let dy = -rad; dy <= rad; dy++)
        for (let dx = -rad; dx <= rad; dx++) {
          if (dx * dx + dy * dy > rad * rad) continue;
          const k = at(x + dx, y + dy);
          if (k >= 0) sid[k] = id;
        }
  }
  if (!lines.length) return { chords: 0, removed: 0, added: 0 };
  // The nearest path to each pixel near the strokes.
  const R = Math.max(2, Math.round(0.012 * w));
  const nid = sid.slice();
  const dist = new Int32Array(w * h).fill(R + 1);
  let front = [];
  for (let k = 0; k < w * h; k++)
    if (sid[k] >= 0) {
      dist[k] = 0;
      front.push(k);
    }
  for (let d = 1; d <= R && front.length; d++) {
    const next = [];
    for (const k of front) {
      const x = k % w;
      for (const n of [
        x > 0 ? k - 1 : -1,
        x < w - 1 ? k + 1 : -1,
        k - w,
        k + w,
      ])
        if (n >= 0 && n < w * h && dist[n] > d) {
          dist[n] = d;
          nid[n] = nid[k];
          next.push(n);
        }
    }
    front = next;
  }
  // The outer outline of each piece of paper, in order (Moore tracing).
  const D = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1],
  ];
  const outline = start => {
    const loop = [start];
    let c = start;
    let b = start - 1;
    let first = -1;
    for (let step = 0; step < 4 * w * h; step++) {
      const cx = c % w;
      const cy = (c - cx) / w;
      const db = D.findIndex(
        ([dx, dy]) => dx === (b % w) - cx && dy === Math.floor(b / w) - cy,
      );
      let next = -1;
      let nb = b;
      for (let i = 1; i <= 8; i++) {
        const d = (db + i) % 8;
        const x = cx + D[d][0];
        const y = cy + D[d][1];
        if (x >= 0 && y >= 0 && x < w && y < h && subject[y * w + x]) {
          next = y * w + x;
          const pd = (db + i - 1) % 8;
          nb = (cy + D[pd][1]) * w + cx + D[pd][0];
          break;
        }
      }
      if (next < 0 || (c === start && next === first)) break;
      if (first < 0) first = next;
      b = nb;
      c = next;
      loop.push(c);
    }
    loop.pop();
    return loop;
  };
  // Pieces of a mask as pixel lists; the first is the top-left pixel.
  const pieces = mask => {
    const seen = new Uint8Array(w * h);
    const all = [];
    for (let k0 = 0; k0 < w * h; k0++) {
      if (!mask[k0] || seen[k0]) continue;
      const part = [k0];
      seen[k0] = 1;
      for (let i = 0; i < part.length; i++) {
        const p = part[i];
        const x = p % w;
        for (const q of [
          x > 0 ? p - 1 : -1,
          x < w - 1 ? p + 1 : -1,
          p - w,
          p + w,
        ])
          if (q >= 0 && q < w * h && mask[q] && !seen[q]) {
            seen[q] = 1;
            part.push(q);
          }
      }
      all.push(part);
    }
    return all;
  };
  const loops = pieces(subject)
    .filter(part => part.length > 0.002 * w * h)
    .map(part => outline(part[0]));
  // Chords between consecutive contour strokes.
  const E = 0.035 * w;
  const reach = 0.06 * w;
  const cone = Math.cos((35 * Math.PI) / 180);
  const freeEnd = (id, p) => {
    const L = lines[id];
    if (!L.free) return null;
    const n = L.pts.length;
    const d0 = Math.hypot(L.pts[0][0] - p[0], L.pts[0][1] - p[1]);
    const d1 = Math.hypot(L.pts[n - 1][0] - p[0], L.pts[n - 1][1] - p[1]);
    if (Math.min(d0, d1) > E) return null;
    const last = d1 < d0;
    const e = last ? L.pts[n - 1] : L.pts[0];
    // Its direction over the last 1.2 % of the width.
    const step = last ? -1 : 1;
    let j = last ? n - 1 : 0;
    for (
      let acc = 0;
      j + step >= 0 && j + step < n && acc < 0.012 * w;
      j += step
    )
      acc += Math.hypot(
        L.pts[j + step][0] - L.pts[j][0],
        L.pts[j + step][1] - L.pts[j][1],
      );
    const t = [e[0] - L.pts[j][0], e[1] - L.pts[j][1]];
    const tl = Math.hypot(t[0], t[1]) || 1;
    return { e, t: [t[0] / tl, t[1] / tl] };
  };
  const ahead = (f, id) => {
    let best = null;
    let bd = reach;
    for (const q of lines[id].pts) {
      const v = [q[0] - f.e[0], q[1] - f.e[1]];
      const d = Math.hypot(v[0], v[1]);
      if (d < 1 || d > bd || (v[0] * f.t[0] + v[1] * f.t[1]) / d < cone)
        continue;
      bd = d;
      best = q;
    }
    return best;
  };
  const nearestOn = (id, p) => {
    let best = lines[id].pts[0];
    let bd = Infinity;
    for (const q of lines[id].pts) {
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (d < bd) {
        bd = d;
        best = q;
      }
    }
    return best;
  };
  const xy = k => [k % w, Math.floor(k / w)];
  const walls = ink.slice();
  let chords = 0;
  for (const loop of loops) {
    const n = loop.length;
    const runs = [];
    for (let i = 0; i < n; i++) {
      const id = dist[loop[i]] <= R ? nid[loop[i]] : -1;
      const r = runs[runs.length - 1];
      if (r && r.id === id) r.end = i;
      else runs.push({ id, start: i, end: i });
    }
    const wrap = list => {
      if (list.length > 1 && list[0].id === list[list.length - 1].id)
        list[0].start = list.pop().start - n;
      return list;
    };
    const kept = [];
    for (const r of wrap(runs)) {
      if (r.id < 0 || r.end - r.start + 1 < 0.006 * w) continue;
      const m = kept[kept.length - 1];
      if (m && m.id === r.id) m.end = r.end;
      else kept.push({ ...r });
    }
    wrap(kept);
    for (let i = 0; i < kept.length; i++) {
      const A = kept[i];
      const B = kept[(i + 1) % kept.length];
      // No chord to or from the ground line: the gap between two feet
      // stays background, and the footprint decides the line itself.
      if (A.id === B.id || lines[A.id].ground || lines[B.id].ground) continue;
      const exit = xy(loop[((A.end % n) + n) % n]);
      const entry = xy(loop[((B.start % n) + n) % n]);
      const fa = freeEnd(A.id, exit);
      const fb = freeEnd(B.id, entry);
      let pa;
      let pb;
      let c;
      if (fa && (c = ahead(fa, B.id))) [pa, pb] = [fa.e, c];
      else if (fb && (c = ahead(fb, A.id))) [pa, pb] = [c, fb.e];
      else if (fa && fb) [pa, pb] = [fa.e, fb.e];
      else {
        pa = fa ? fa.e : nearestOn(A.id, exit);
        pb = fb ? fb.e : nearestOn(B.id, pa);
      }
      const len = Math.ceil(Math.hypot(pb[0] - pa[0], pb[1] - pa[1]));
      if (len <= 2) continue;
      chords++;
      for (let t = 0; t <= len; t++) {
        const k = at(
          pa[0] + ((pb[0] - pa[0]) * t) / len,
          pa[1] + ((pb[1] - pa[1]) * t) / len,
        );
        if (k < 0) continue;
        for (const q of [k, k - 1, k + 1, k - w, k + w])
          if (q >= 0 && q < w * h) walls[q] = 1;
      }
    }
  }
  // Outside the strokes and chords, the edge pulled to the middle of a line.
  const wall = dilate(walls, w, h, 1);
  const out = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const k = stack.pop();
    if (out[k] || wall[k]) continue;
    out[k] = 1;
    const x = k % w;
    if (x > 0) stack.push(k - 1);
    if (x < w - 1) stack.push(k + 1);
    if (k >= w) stack.push(k - w);
    if (k < w * h - w) stack.push(k + w);
  }
  // Into the line only, to its middle: not through a thin stretch of it.
  const grown = dilate(out, w, h, 1 + Math.max(1, Math.round(0.003 * w)));
  const outside = grown.map((v, k) => (out[k] || (v && wall[k]) ? 1 : 0));
  const depth = Math.max(2, Math.round(0.015 * w));
  const deep = erode(subject, w, h, depth);
  const near = dilate(subject, w, h, depth);
  const centre = ground ? (ground.top + ground.bottom + 1) / 2 : -Infinity;
  const band = Math.round(0.012 * w);
  const free = k => Math.abs(Math.floor(k / w) - centre) > band;
  const before = subject.slice();
  let removed = 0;
  let added = 0;
  for (const part of pieces(before.map((v, k) => (v && outside[k] ? 1 : 0)))) {
    if (part.some(k => deep[k])) continue;
    for (const k of part)
      if (free(k)) {
        subject[k] = 0;
        removed++;
      }
  }
  for (const part of pieces(
    before.map((v, k) => (!v && !outside[k] ? 1 : 0)),
  )) {
    if (!part.every(k => near[k])) continue;
    for (const k of part)
      if (free(k)) {
        subject[k] = 1;
        added++;
      }
  }
  return { chords, removed, added };
}

// A coarse map of where figures are: their insides without the line walls,
// grown back over the lines. White outside it is never wanted — a sliver
// along an open line (a cloud), a crescent beside a figure.
function figureCells(img, interior, n = 256) {
  const { w, h } = img;
  const near = dilate(interior, w, h, Math.max(2, Math.round(0.008 * w)));
  let cells = '';
  for (let gy = 0; gy < n; gy++)
    for (let gx = 0; gx < n; gx++) {
      let on = 0;
      for (
        let y = Math.floor((gy * h) / n);
        y < Math.floor(((gy + 1) * h) / n) && !on;
        y++
      )
        for (
          let x = Math.floor((gx * w) / n);
          x < Math.floor(((gx + 1) * w) / n);
          x++
        )
          if (near[y * w + x]) {
            on = 1;
            break;
          }
      cells += on ? '1' : '0';
    }
  return { n, cells };
}

// The paper as a cell map: a cell is on when at least half its pixels are
// paper. Pass two takes an object's colour-trace white off where the paper
// lies under it.
function paperCells(img, subject, n = 256) {
  const { w, h } = img;
  // Only the pieces pass two keeps as underlay (minUnderlay), and white over
  // a dropped one must stay.
  const kept = new Uint8Array(w * h);
  const seen = new Uint8Array(w * h);
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!subject[k0] || seen[k0]) continue;
    const part = [k0];
    seen[k0] = 1;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && subject[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    if (part.length >= params.minUnderlay * w * h)
      for (const k of part) kept[k] = 1;
  }
  let cells = '';
  for (let gy = 0; gy < n; gy++)
    for (let gx = 0; gx < n; gx++) {
      let on = 0;
      let all = 0;
      for (
        let y = Math.floor((gy * h) / n);
        y < Math.floor(((gy + 1) * h) / n);
        y++
      )
        for (
          let x = Math.floor((gx * w) / n);
          x < Math.floor(((gx + 1) * w) / n);
          x++
        ) {
          all++;
          if (kept[y * w + x]) on++;
        }
      cells += all && on * 2 >= all ? '1' : '0';
    }
  return { n, cells };
}

// Writes a black-on-white 8-bit RGB PNG to a temporary folder: black where
// black(k) holds. Illustrator's black-and-white trace turns it into fills.
function savePng(w, h, black, name) {
  const rows = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    rows[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const v = black(y * w + x) ? 0 : 255;
      rows.fill(v, y * (w * 3 + 1) + 1 + x * 3, y * (w * 3 + 1) + 4 + x * 3);
    }
  }
  return writePng(w, h, rows, name);
}

// An 8-bit RGB PNG from filtered rows (filter byte 0), in a temporary folder.
function writePng(w, h, rows, name) {
  const chunk = (kind, body) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(body.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([Buffer.from(kind), body])));
    return Buffer.concat([len, Buffer.from(kind), body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const out = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), 'illustrator-trace-mask-')),
    name,
  );
  fs.writeFileSync(
    out,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', ihdr),
      chunk('IDAT', zlib.deflateSync(rows)),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  );
  return out;
}

// Solid ink masses (animals and people): wing and tail tips, hooves, a dark
// patch, hair. The colour trace keeps an ink area only when its mean width
// is large, and white streaks between feathers pull that under, so a
// feathered tip goes; on a person it keeps the lines that touch the hair as
// part of it, a band under every stroke. Here the ink is opened instead — what survives an erosion of about 4 px
// at 1024, grown back and cut with the ink again so the gaps stay white —
// and pieces of at least 400 px at 1024 are kept. Lines are too thin to
// survive, and so do pieces lying wholly in the band of the ground line (a
// thick dash), which the ground step replaces. Returns the mask's file and
// how many masses it holds, or null.
function inkMasses({ w, h, lum }, ground, person = false, colour = null) {
  const ink = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) ink[k] = lum[k] < 110 ? 1 : 0;
  const r = Math.max(2, Math.round(0.004 * w));
  const core = erode(ink, w, h, r);
  const near = erode(
    core.map(v => 1 - v),
    w,
    h,
    r + 2,
  ).map(v => 1 - v);
  const mass = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) mass[k] = near[k] && ink[k] ? 1 : 0;
  const keep = new Uint8Array(w * h);
  const seen = new Uint8Array(w * h);
  // People keep smaller masses: a suitcase wheel's solid core is about
  // 300 px at 1024 once its rim is opened away.
  const min = ((person ? 150 : 400) / (1024 * 1024)) * w * h;
  let count = 0;
  for (let k = 0; k < w * h; k++) {
    if (!mass[k] || seen[k]) continue;
    const part = [k];
    seen[k] = 1;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && mass[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    if (part.length < min) continue;
    // A person's line drawn just thick enough to survive the opening (a desk
    // leg 9 px wide at 1024) leaves a core one pixel across and came back as
    // a dark block at the leg's top; pens and a suitcase's wheels keep a
    // core of (0.006 w)² or more.
    if (person) {
      let solid = 0;
      for (const p of part) if (core[p]) solid++;
      if (solid < Math.pow(0.006 * w, 2)) continue;
    }
    if (ground) {
      let y0 = h;
      let y1 = 0;
      for (const p of part) {
        const y = Math.floor(p / w);
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
      const pad = 0.012 * h;
      if (y0 >= ground.top - pad && y1 <= ground.bottom + pad) continue;
    }
    count++;
    for (const p of part) keep[p] = 1;
  }
  if (count && person) solidMasses(keep, w, h, lum, colour);
  return count
    ? { file: savePng(w, h, k => keep[k], 'ink.png'), count, keep }
    : null;
}

// People: hair and a dark chair or coat are one solid shape in the library.
// The draft nicks their edges and leaves light strands in them, which trace
// as notches and odd bits (a designer asked for smoother hair with nothing
// stray over the shoulder). A closing of 0.002 w fills the nicks, and a
// light hole inside a mass that is thin (mean width under 0.008 w) or small
// (under (0.012 w)²) is filled; a wider hole, a pocket or a button, stays,
// and so does anything near-white (luminance 235 or more): the gap between
// a headset band and the hair, the white middle of an earpiece.
// A highlight strip in a mass (luminance 110–200, as down a chair's edge)
// is taken in too, up to 0.008 w from the mass: the line beside it is darker
// and stops it, a part's paper is lighter, and a colour area (a lavender
// sleeve against the hair) is left to its colour.
function solidMasses(keep, w, h, lum, colour = null) {
  const r = Math.max(1, Math.round(0.002 * w));
  const closed = erode(dilate(keep, w, h, r), w, h, r);
  // Near-white stays: it is a gap the draft draws on purpose (between a
  // headset band and the hair), not a nick.
  for (let k = 0; k < w * h; k++)
    keep[k] = keep[k] || (closed[k] && lum[k] < 235) ? 1 : 0;
  const coloured = new Uint8Array(w * h);
  if (colour)
    for (const m of Object.values(colour))
      for (let k = 0; k < w * h; k++) if (m[k]) coloured[k] = 1;
  let front = [];
  for (let k = 0; k < w * h; k++) if (keep[k]) front.push(k);
  for (let d = 0; d < Math.round(0.008 * w) && front.length; d++) {
    const grown = [];
    for (const p of front) {
      const x = p % w;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (
          q >= 0 &&
          q < w * h &&
          !keep[q] &&
          !coloured[q] &&
          lum[q] >= 110 &&
          lum[q] < 200
        ) {
          keep[q] = 1;
          grown.push(q);
        }
    }
    front = grown;
  }
  // Then 2 px into anything darker than paper, so a mass meets the outline
  // beside it under that outline's stroke: too short to bring back a band
  // along a line that meets the mass.
  for (let d = 0; d < 2; d++) {
    const grow = [];
    for (let k = 0; k < w * h; k++) {
      if (keep[k] || coloured[k] || lum[k] >= 200) continue;
      const x = k % w;
      if (
        (x > 0 && keep[k - 1]) ||
        (x < w - 1 && keep[k + 1]) ||
        (k >= w && keep[k - w]) ||
        (k < w * h - w && keep[k + w])
      )
        grow.push(k);
    }
    for (const k of grow) keep[k] = 1;
  }
  // A white gap left between two masses (a headset band and the hair), at
  // most 4 px across, is widened by 1 px on each side, so Image Trace does
  // not close it. A mass's edge against open white (the hair against the
  // background) stays where it is.
  const carve = [];
  for (let k = 0; k < w * h; k++) {
    if (!keep[k]) continue;
    const x = k % w;
    const y = (k - x) / w;
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const qx = x + dx;
      const qy = y + dy;
      if (qx < 0 || qy < 0 || qx >= w || qy >= h) continue;
      const q = qy * w + qx;
      if (keep[q] || lum[q] < 235) continue;
      let across = false;
      for (let t = 2; t <= 5 && !across; t++) {
        const tx = x + t * dx;
        const ty = y + t * dy;
        if (tx < 0 || ty < 0 || tx >= w || ty >= h) break;
        if (keep[ty * w + tx]) across = true;
      }
      if (across) {
        carve.push(k);
        break;
      }
    }
  }
  for (const k of carve) keep[k] = 0;
  const seen = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) {
    if (keep[k] || seen[k]) continue;
    const part = [k];
    seen[k] = 1;
    let edge = false;
    let rim = 0;
    let white = 0;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      const y = (p - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true;
      if (lum[p] >= 235) white++;
      let onRim = false;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        y > 0 ? p - w : -1,
        y < h - 1 ? p + w : -1,
      ]) {
        if (q < 0) continue;
        if (keep[q]) onRim = true;
        else if (!seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
      }
      if (onRim) rim++;
    }
    // A white hole is drawn (the white middle of an earpiece); a light
    // strand of shading is not.
    if (edge || white >= 0.5 * part.length) continue;
    const thin = (2 * part.length) / Math.max(1, rim) < 0.008 * w;
    if (thin || part.length < Math.pow(0.012 * w, 2))
      for (const p of part) keep[p] = 1;
  }
}

// People: one shape per closed part of the figure, as the library draws a
// person: face and neck, each hand, the shirt, the cup, the book, the desk
// top, not one white under everything (a designer asked for this). A part
// is a pale area of the draft (luminance at least 200, nearly grey, so the
// light blue-grey shading on a hand counts as the hand), with any colour
// area in it, closed by its lines. It is filled white, or Tint when most of it is #EAEAF1-ish (a book,
// a pale cover). The outside and the space under a desk or bench (a wide,
// flat area on the ground line, closed only by legs and the ground) stay
// unfilled: the library leaves the space under a bench open. Every part,
// and the outside, grows into the lines around it at once, so neighbours
// meet in the middle of a line, under its stroke. A pocket under
// (0.024 w)² (between two fingers, inside a lock of hair) then joins the
// part it shares most line with, so a hand is one shape; a pocket with no
// part beside it stays a part of its own unless it is a speck. Returns the
// parts' masks with whether each is tint, the label of every pixel (0 none,
// -1 outside, else a part) and the counts.
function personParts(
  img,
  groundBand,
  masses = null,
  colour = null,
  marks = { clothes: [], open: [] },
) {
  const { w, h, lum, rgb } = img;
  const N = w * h;
  // A designer draws a part with few points (a desk with its legs in 15, a
  // pair of trousers in 16, a face in 26): the outline keeps the corners
  // more than 0.25 % of the width off a straight run, about half the points
  // of 1 px. The smooth points round it, and the error stays inside half a
  // line's width.
  const smooth = Math.max(1, 0.0025 * w);
  const pale = new Uint8Array(N);
  const area = new Uint8Array(N);
  for (let k = 0; k < N; k++) {
    const r = rgb[3 * k];
    const g = rgb[3 * k + 1];
    const b = rgb[3 * k + 2];
    pale[k] =
      lum[k] >= 200 && Math.max(r, g, b) - Math.min(r, g, b) <= 32 ? 1 : 0;
    area[k] = pale[k];
  }
  // A colour area (the peach screen) is part of its object: the paper goes
  // under its colour, as in the library, so the colour's hand-made offset
  // from its line shows paper, not the background.
  if (colour)
    for (const m of Object.values(colour))
      for (let k = 0; k < N; k++) if (m[k]) area[k] = 1;
  // Seeds 1 px clear of the lines, so a hairline gap does not join parts.
  // (2 px loses the seeds of thin pockets, between fingers, and leaves the
  // middle of a thick line out of reach.)
  const seed = erode(area, w, h, 1);
  const id = new Int32Array(N);
  const parts = [];
  for (let k = 0; k < N; k++) {
    if (!seed[k] || id[k]) continue;
    const c = {
      n: 0,
      x0: w,
      x1: 0,
      y0: h,
      y1: 0,
      edge: false,
      white: 0,
      pale: 0,
    };
    const stack = [k];
    const label = parts.length + 1;
    id[k] = label;
    while (stack.length) {
      const p = stack.pop();
      const x = p % w;
      const y = (p - x) / w;
      c.n++;
      if (pale[p]) c.pale++;
      if (lum[p] >= 246) c.white++;
      if (x < c.x0) c.x0 = x;
      if (x > c.x1) c.x1 = x;
      if (y < c.y0) c.y0 = y;
      if (y > c.y1) c.y1 = y;
      // The seeds stop 1 px short of the image edge (erode).
      if (x <= 2 || y <= 2 || x >= w - 3 || y >= h - 3) c.edge = true;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        y > 0 ? p - w : -1,
        y < h - 1 ? p + w : -1,
      ])
        if (q >= 0 && seed[q] && !id[q]) {
          id[q] = label;
          stack.push(q);
        }
    }
    parts.push(c);
  }
  // Two big areas that meet through a narrow channel, where a line stops
  // a few pixels short of the next (the line under a sleeve, short of the
  // book on the desk), are two parts: the desk top must not run on under the
  // clothes. Cores 2 px clear of the lines find the areas, so only a channel
  // of 3 px or less splits (3 px clear also cut a face from its neck where a
  // headset boom stops short of the jaw); the channel and the thin bits go
  // to the nearer core. Not the background, which a split would turn into
  // closed parts.
  const core = erode(area, w, h, 2);
  const coreId = new Int32Array(N);
  const coreSize = [];
  for (let k = 0; k < N; k++) {
    if (!core[k] || coreId[k]) continue;
    const stack = [k];
    coreId[k] = coreSize.length + 1;
    let n = 0;
    while (stack.length) {
      const p = stack.pop();
      const x = p % w;
      n++;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < N && core[q] && !coreId[q]) {
          coreId[q] = coreId[k];
          stack.push(q);
        }
    }
    coreSize.push(n);
  }
  const bigCore = Math.pow(0.03 * w, 2);
  const cores = parts.map(() => new Set());
  for (let k = 0; k < N; k++)
    if (id[k] && coreId[k] && coreSize[coreId[k] - 1] >= bigCore)
      cores[id[k] - 1].add(coreId[k]);
  let split = 0;
  const count = parts.length;
  for (let i = 0; i < count; i++) {
    if (parts[i].edge || cores[i].size < 2) continue;
    const labelOf = new Map(
      [...cores[i]].map((c, j) => [c, j ? parts.length + j : i + 1]),
    );
    for (let j = 1; j < cores[i].size; j++)
      parts.push({
        n: 0,
        x0: w,
        x1: 0,
        y0: h,
        y1: 0,
        edge: false,
        white: 0,
        pale: 0,
      });
    split += cores[i].size - 1;
    // Out from the cores through the part's seeds, a ring at a time.
    const mine = i + 1;
    let front = [];
    for (let k = 0; k < N; k++)
      if (id[k] === mine) {
        if (labelOf.has(coreId[k])) {
          id[k] = labelOf.get(coreId[k]);
          front.push(k);
        } else id[k] = -2;
      }
    while (front.length) {
      const next = [];
      for (const p of front) {
        const x = p % w;
        for (const q of [
          x > 0 ? p - 1 : -1,
          x < w - 1 ? p + 1 : -1,
          p - w,
          p + w,
        ])
          if (q >= 0 && q < N && id[q] === -2) {
            id[q] = id[p];
            next.push(q);
          }
      }
      front = next;
    }
  }
  if (split) {
    for (const c of parts)
      Object.assign(c, { n: 0, x0: w, x1: 0, y0: h, y1: 0, white: 0, pale: 0 });
    for (let k = 0; k < N; k++) {
      if (id[k] <= 0) continue;
      const c = parts[id[k] - 1];
      const x = k % w;
      const y = (k - x) / w;
      c.n++;
      if (pale[k]) c.pale++;
      if (lum[k] >= 246) c.white++;
      if (x < c.x0) c.x0 = x;
      if (x > c.x1) c.x1 = x;
      if (y < c.y0) c.y0 = y;
      if (y > c.y1) c.y1 = y;
    }
  }
  // The part under a point: the nearest seed within 1 % of the width, as a
  // point may fall on a line.
  const partAt = ([px, py], ids) => {
    const r = Math.max(3, Math.round(0.01 * w));
    let best = 0;
    let bestD = Infinity;
    for (let y = Math.round(py) - r; y <= Math.round(py) + r; y++)
      for (let x = Math.round(px) - r; x <= Math.round(px) + r; x++) {
        if (x < 0 || y < 0 || x >= w || y >= h || ids[y * w + x] <= 0) continue;
        const d = (x - px) ** 2 + (y - py) ** 2;
        if (d < bestD) {
          bestD = d;
          best = ids[y * w + x];
        }
      }
    return best;
  };
  const ground = groundBand && !groundBand.perch ? groundBand : null;
  let under = 0;
  for (const c of parts) {
    const wide = c.x1 - c.x0;
    c.out = c.edge;
    if (
      !c.out &&
      ground &&
      c.y1 >= ground.top - 0.012 * h &&
      wide >= 0.2 * w &&
      wide >= 2 * (c.y1 - c.y0)
    ) {
      c.out = true;
      under++;
      c.below = true;
    }
  }
  // A pocket the designer marks as air (--open) is background: it grows
  // like the outside and joins no part. It keeps its label while it grows,
  // which grows it just as the outside would, so the parts file can draw it.
  let opened = 0;
  for (const point of marks.open || []) {
    const label = partAt(point, id);
    if (label && !parts[label - 1].out) {
      parts[label - 1].out = true;
      parts[label - 1].open = true;
      opened++;
    }
  }
  for (let k = 0; k < N; k++)
    if (id[k] && parts[id[k] - 1].out && !parts[id[k] - 1].open) id[k] = -1;
  const reach = Math.max(4, Math.round(0.008 * w));
  let front = [];
  for (let k = 0; k < N; k++) if (id[k]) front.push(k);
  for (let d = 0; d < reach && front.length; d++) {
    const grown = [];
    for (const p of front) {
      const x = p % w;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < N && !id[q]) {
          id[q] = id[p];
          grown.push(q);
        }
    }
    front = grown;
  }
  // The labels as grown, before the pockets join: the parts file draws the
  // pockets and the open parts from them.
  const asGrown = id.slice();
  for (let k = 0; k < N; k++)
    if (id[k] > 0 && parts[id[k] - 1].open) id[k] = -1;
  // Pixel pairs across part boundaries, per pair of parts (i, j).
  const pairsOf = near => {
    const pairs = new Map();
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const a = id[y * w + x];
        if (a <= 0) continue;
        for (let dy = 0; dy <= near; dy++)
          for (let dx = -near; dx <= near; dx++) {
            if (dy === 0 && dx <= 0) continue;
            const xx = x + dx;
            const yy = y + dy;
            if (xx < 0 || xx >= w || yy >= h) continue;
            const b = id[yy * w + xx];
            if (b <= 0 || b === a) continue;
            const key = a < b ? `${a - 1},${b - 1}` : `${b - 1},${a - 1}`;
            pairs.set(key, (pairs.get(key) || 0) + 1);
          }
      }
    return [...pairs].map(([key, n]) => [...key.split(',').map(Number), n]);
  };
  // Pockets join a neighbour, smallest first, so a chain of finger gaps
  // ends in the hand.
  const pocket = Math.pow(0.024 * w, 2);
  const into = parts.map((c, i) => i);
  const root = i => (into[i] === i ? i : (into[i] = root(into[i])));
  const shared = pairsOf(1);
  const small = parts
    .map((c, i) => i)
    .filter(i => !parts[i].out && parts[i].n < pocket)
    .sort((i, j) => parts[i].n - parts[j].n);
  let merged = 0;
  let specks = 0;
  // A pocket's own tone (white or tint, from its pale pixels) picks among
  // its neighbours first, so a pale-grey corner of a suitcase joins the
  // case, not the white beside it.
  const toneOf = c => (c.pale ? c.white >= 0.5 * c.pale : null);
  for (const i of small) {
    const best = new Map();
    for (const [a, b, n] of shared) {
      const other = a === i ? b : b === i ? a : -1;
      if (other < 0 || parts[other].out) continue;
      const r = root(other);
      if (r !== i) best.set(r, (best.get(r) || 0) + n);
    }
    const mine = toneOf(parts[i]);
    const target = [...best].sort((u, v) => {
      const su = mine !== null && toneOf(parts[u[0]]) === mine ? 1 : 0;
      const sv = mine !== null && toneOf(parts[v[0]]) === mine ? 1 : 0;
      return sv - su || v[1] - u[1];
    })[0];
    if (target) {
      into[i] = target[0];
      const t = parts[target[0]];
      t.n += parts[i].n;
      t.white += parts[i].white;
      t.pale += parts[i].pale;
      parts[i].gone = true;
      parts[i].pocket = true;
      merged++;
    } else if (parts[i].n < 0.00004 * N) {
      parts[i].out = true;
      specks++;
    }
  }
  for (let k = 0; k < N; k++) {
    if (id[k] <= 0) continue;
    const r = root(id[k] - 1);
    id[k] = parts[r].out ? 0 : r + 1;
  }
  // A part the ink masses cover (a light strand the mass took in) would be
  // a shape nobody sees: it goes. Judged on its own pale pixels, not on
  // what it grew into, so a white headset band between two masses stays.
  let hidden = 0;
  if (masses) {
    const covered = new Float64Array(parts.length);
    const all = new Float64Array(parts.length);
    for (let k = 0; k < N; k++) {
      if (id[k] <= 0 || !seed[k]) continue;
      all[id[k] - 1]++;
      if (masses[k]) covered[id[k] - 1]++;
    }
    parts.forEach((c, i) => {
      if (all[i] && covered[i] >= 0.8 * all[i]) {
        c.out = true;
        hidden++;
      }
    });
    for (let k = 0; k < N; k++)
      if (id[k] > 0 && parts[id[k] - 1].out) id[k] = 0;
  }
  // Pale pixels no part reached: a white strand drawn in the hair, too thin
  // to seed a part, left as a gap in the ink masses. Each enclosed run
  // (touching neither the outside nor the edge) becomes a part of its own,
  // so the strand stays white in dark mode instead of showing the
  // background.
  let strands = 0;
  const seen = new Uint8Array(N);
  for (let k = 0; k < N; k++) {
    if (!pale[k] || id[k] || seen[k]) continue;
    const run = [k];
    seen[k] = 1;
    let open = false;
    let white = 0;
    for (let i = 0; i < run.length; i++) {
      const p = run[i];
      const x = p % w;
      const y = (p - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) open = true;
      if (lum[p] >= 246) white++;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        y > 0 ? p - w : -1,
        y < h - 1 ? p + w : -1,
      ]) {
        if (q < 0) continue;
        if (id[q] < 0) open = true;
        else if (pale[q] && !id[q] && !seen[q]) {
          seen[q] = 1;
          run.push(q);
        }
      }
    }
    if (open || run.length < 6) continue;
    parts.push({ n: run.length, pale: run.length, white, strand: true });
    for (const p of run) id[p] = parts.length;
    strands++;
  }
  // Per part: its pixels as grown, its box, and how much of it the draft
  // paints lavender or blue-grey. A part mostly that colour (trousers, a
  // screen) is Tint: a designer draws no lavender on a person, and one
  // garment is one fill, not white under a colour piece.
  const cool = colour ? [colour.lavender, colour.mid].filter(Boolean) : [];
  const measure = () => {
    for (const c of parts)
      Object.assign(c, { idn: 0, cool: 0, bx: [w, h, -1, -1] });
    for (let k = 0; k < N; k++) {
      if (id[k] <= 0) continue;
      const c = parts[id[k] - 1];
      const x = k % w;
      const y = (k - x) / w;
      c.idn++;
      if (cool.some(m => m[k])) c.cool++;
      if (x < c.bx[0]) c.bx[0] = x;
      if (y < c.bx[1]) c.bx[1] = y;
      if (x > c.bx[2]) c.bx[2] = x;
      if (y > c.bx[3]) c.bx[3] = y;
    }
  };
  const tintOf = c => c.white < 0.5 * c.pale || c.cool >= 0.5 * c.idn;
  measure();
  // The desk: the widest flat part, at least half the image wide and at
  // most a tenth as tall. Its legs, tall narrow parts under it that reach
  // the ground, join it, so the desk is one fill, as a designer draws it.
  const flat = parts
    .map((c, i) => i)
    .filter(i => {
      const c = parts[i];
      return (
        !c.out &&
        !c.gone &&
        c.bx[2] - c.bx[0] >= 0.5 * w &&
        c.bx[3] - c.bx[1] <= 0.1 * h
      );
    })
    .sort(
      (i, j) =>
        parts[j].bx[2] - parts[j].bx[0] - (parts[i].bx[2] - parts[i].bx[0]),
    );
  const desk = flat.length ? flat[0] : undefined;
  let legs = 0;
  // The desk top's own box, before the legs join it.
  const deskBox = desk !== undefined ? [...parts[desk].bx] : null;
  if (desk !== undefined) {
    const top = parts[desk];
    for (const [a, b] of pairsOf(1)) {
      if (a !== desk && b !== desk) continue;
      const i = a === desk ? b : a;
      const c = parts[i];
      if (c.out || c.gone) continue;
      const [x0, y0, x1, y1] = c.bx;
      if (
        y0 >= top.bx[3] - 0.02 * h &&
        y1 - y0 >= 3 * (x1 - x0) &&
        (!ground || y1 >= ground.top - 0.03 * h)
      ) {
        top.n += c.n;
        top.white += c.white;
        top.pale += c.pale;
        c.gone = true;
        for (let k = 0; k < N; k++) if (id[k] === i + 1) id[k] = desk + 1;
        legs++;
      }
    }
    if (legs) measure();
  }
  // What each part is, guessed from where it sits, as the pixels cannot
  // tell a sleeve from a hand, or air under a desk from a white object
  // (roleGuess). The air is guessed only without --open.
  const live = parts
    .map((c, i) => i)
    .filter(i => !parts[i].out && !parts[i].gone);
  for (const c of parts) c.tint = tintOf(c);
  const guessAir = !marks.open;
  const role = roleGuess(img, id, parts, live, pairsOf(1), masses, colour, {
    desk,
    deskBox,
    ground,
    air: guessAir,
  });
  // --labels: the designer's (or a reviewer's) word on a part's role and
  // the piece it belongs to, over the guess.
  const nameOf = new Map();
  if (marks.labels)
    for (const l of marks.labels) {
      const label = partAt(l.at, id);
      if (!label) continue;
      role[label - 1] = l.role;
      if (l.name) nameOf.set(label, String(l.name).trim());
    }
  // The parts under the --clothes points become one part, Clothes, its
  // outline round all of them, so the clothing is one fill under its fold
  // and seam lines and takes the clothing colour in Figma. Without points,
  // the guessed clothes do; --clothes "" means none.
  const dressed = new Set();
  const guessed = !marks.clothes && !marks.labels;
  if (!marks.clothes) {
    for (const i of live) if (role[i] === 'clothes') dressed.add(i + 1);
  } else
    for (const point of marks.clothes) {
      const label = partAt(point, id);
      if (label) dressed.add(label);
    }
  // The parts file, before the clothes join: every part with its role, the
  // pockets that joined a part (a gap between two fingers, the air between
  // an arm and the body) and the parts left open, each with a point well
  // inside it, which a click sends back as --clothes or --open. A part the
  // designer did not dress keeps its guess unless that was clothes, then it
  // is skin (white paper that is not clothes binds to Fill/Skin).
  const roleOf = i => {
    if (dressed.has(i + 1)) return 'clothes';
    if (role[i] === 'clothes') return parts[i].tint ? 'tint' : 'skin';
    return role[i];
  };
  const listed = [...live]
    .sort((a, b) => parts[b].n - parts[a].n)
    .map(i => ({ i, map: id, role: roleOf(i), guessed, name: nameOf.get(i + 1) }));
  const ownCount = new Map();
  for (let k = 0; k < N; k++)
    if (asGrown[k] > 0)
      ownCount.set(asGrown[k], (ownCount.get(asGrown[k]) || 0) + 1);
  const extra = [];
  parts.forEach((c, i) => {
    if (c.open) extra.push({ i, map: asGrown, role: 'open', guessed: false });
    else if (
      c.pocket &&
      !parts[root(i)].out &&
      (ownCount.get(i + 1) || 0) >= Math.pow(0.012 * w, 2)
    )
      extra.push({ i, map: asGrown, role: roleOf(root(i)), guessed });
  });
  extra.sort(
    (a, b) => (ownCount.get(b.i + 1) || 0) - (ownCount.get(a.i + 1) || 0),
  );
  listed.push(...extra);
  const listedBoxes = new Map();
  for (const map of [id, asGrown])
    listedBoxes.set(map, boxesOf(map, w, h, parts.length));
  const deep = new Map([
    [id, deepest(id, w, h)],
    [asGrown, deepest(asGrown, w, h)],
  ]);
  const partsFile = listed
    .map(({ i, map, role: r, guessed: g, name: nm }) => ({
      role: r,
      guessed: g,
      name: nm,
      loops: partOutline(map, w, i + 1, listedBoxes.get(map)[i], smooth),
      point: deep.get(map).get(i + 1),
    }))
    .filter(p => p.loops.length && p.point);
  // The guessed air goes: background, like the outside.
  let airGuessed = 0;
  for (const i of live)
    if (role[i] === 'open' && !dressed.has(i + 1)) {
      parts[i].out = true;
      airGuessed++;
    }
  if (airGuessed)
    for (let k = 0; k < N; k++)
      if (id[k] > 0 && parts[id[k] - 1].out) id[k] = -1;
  // One fill per garment: the dressed parts of one tone that share a line
  // (the shirt halves, collar and sleeves; the two trouser legs) join into
  // one part named Clothes. White shoes stay apart from Tint trousers.
  // With --labels, parts join by name instead: adjacent parts with the
  // same name (any role) are one piece, and a named piece never joins
  // another, so the shirt, the trousers, each shoe, the head, each hand and
  // the seat are a fill each.
  const named = l => nameOf.has(l);
  const pieces = new Set(dressed);
  for (const l of nameOf.keys()) if (!parts[l - 1].out) pieces.add(l);
  const garmentOf = new Map([...pieces].map(l => [l, l]));
  const garment = l =>
    garmentOf.get(l) === l
      ? l
      : garmentOf.set(l, garment(garmentOf.get(l))).get(l);
  for (const [a, b, n] of pairsOf(1)) {
    if (
      n < Math.max(4, 0.01 * w) ||
      !garmentOf.has(a + 1) ||
      !garmentOf.has(b + 1)
    )
      continue;
    const same =
      named(a + 1) || named(b + 1)
        ? nameOf.get(a + 1) === nameOf.get(b + 1)
        : parts[a].tint === parts[b].tint;
    if (same) garmentOf.set(garment(a + 1), garment(b + 1));
  }
  const pieceName = l => {
    const nm = nameOf.get(l);
    const r = role[l - 1];
    if (dressed.has(l) || r === 'clothes')
      return nm ? `Clothes ${nm}` : 'Clothes';
    if (!nm) return '';
    return r === 'skin' ? `Skin ${nm}` : nm;
  };
  let garments = 0;
  for (const l of pieces) {
    const g = garment(l);
    const c = parts[g - 1];
    if (!c.name) {
      c.name = pieceName(g) || pieceName(l);
      if (c.name.startsWith('Clothes')) garments++;
    }
    if (g === l) continue;
    const o = parts[l - 1];
    for (const key of ['n', 'white', 'pale', 'idn', 'cool']) c[key] += o[key];
    o.gone = true;
  }
  if (pieces.size)
    for (let k = 0; k < N; k++)
      if (garmentOf.has(id[k])) id[k] = garment(id[k]);
  for (const c of parts) c.tint = tintOf(c);
  // Each part becomes a path of its own, drawn from its outline here
  // (partOutline): Image Trace would join parts that meet under a line, and
  // tracing a mask per part fails now and then in Illustrator (MRAP).
  const order = parts
    .map((c, i) => i)
    .filter(i => !parts[i].out && !parts[i].gone)
    .sort((i, j) => parts[j].n - parts[i].n);
  const box = parts.map(() => [w, h, -1, -1]);
  for (let k = 0; k < N; k++) {
    if (id[k] <= 0) continue;
    const bx = box[id[k] - 1];
    const x = k % w;
    const y = (k - x) / w;
    if (x < bx[0]) bx[0] = x;
    if (y < bx[1]) bx[1] = y;
    if (x > bx[2]) bx[2] = x;
    if (y > bx[3]) bx[3] = y;
  }
  const shapes = [];
  for (const i of order) {
    const loops = partOutline(id, w, i + 1, box[i], smooth);
    if (loops.length)
      shapes.push({ tint: parts[i].tint, loops, name: parts[i].name || '' });
  }
  const whites = order.filter(i => !parts[i].tint).length;
  return {
    id,
    shapes,
    whites,
    tints: order.length - whites,
    under,
    split,
    opened,
    clothes: dressed.size,
    garments,
    guessed: guessed && dressed.size > 0,
    legs,
    airGuessed,
    partsFile,
    merged,
    specks,
    hidden,
    strands,
  };
}

// What each part of a person is, guessed from where it sits: 'skin',
// 'clothes', 'object' or 'tint'. The face is the topmost white part that
// the hair (an ink mass) runs into, or failing that the topmost white part.
// The figure is every part reached from the face across a shared line,
// never through the desk top (the part over the space under a desk, or one
// wider than 60 % of the image), a pale tint part (a book) or a part that
// is mostly peach or coral (a screen). A hand is a figure part under 40 %
// of the face that does not touch the face and does touch the background
// or something outside the figure (the desk, the mouse in it). The rest of
// the figure is clothes, the rest of the parts objects. A hand at the chin
// looks like a collar piece to this, so the designer corrects the guess
// (--clothes).
function roleGuess(
  { w, h },
  id,
  parts,
  live,
  pairs,
  masses,
  colour,
  { desk: deskTop, deskBox = null, ground = null, air = false } = {},
) {
  const N = w * h;
  const st = new Map(
    live.map(i => [
      i,
      { n: 0, x0: w, y0: h, x1: -1, y1: -1, ink: 0, warm: 0, outside: 0 },
    ]),
  );
  const warm = colour ? [colour.peach, colour.coral].filter(Boolean) : [];
  for (let k = 0; k < N; k++) {
    if (id[k] <= 0) continue;
    const s = st.get(id[k] - 1);
    if (!s) continue;
    const x = k % w;
    const y = (k - x) / w;
    s.n++;
    if (x < s.x0) s.x0 = x;
    if (y < s.y0) s.y0 = y;
    if (x > s.x1) s.x1 = x;
    if (y > s.y1) s.y1 = y;
    if (masses && masses[k]) s.ink++;
    if (warm.some(m => m[k])) s.warm++;
    if (
      (x > 0 && id[k - 1] === -1) ||
      (x < w - 1 && id[k + 1] === -1) ||
      (y > 0 && id[k - w] === -1) ||
      (y < h - 1 && id[k + w] === -1)
    )
      s.outside++;
  }
  const tint = i => parts[i].tint;
  const touch = Math.max(8, Math.round(0.02 * w));
  const near = new Map(live.map(i => [i, new Map()]));
  for (const [a, b, n] of pairs)
    if (near.has(a) && near.has(b)) {
      near.get(a).set(b, n);
      near.get(b).set(a, n);
    }
  // The desk top: the widest flat part, and the part over the space under
  // the desk.
  const desk = new Set(
    deskTop !== undefined && st.has(deskTop) ? [deskTop] : [],
  );
  for (const c of parts) {
    if (!c.below) continue;
    for (const i of live) {
      const s = st.get(i);
      const over = Math.min(s.x1, c.x1) - Math.max(s.x0, c.x0);
      if (over >= 0.5 * (c.x1 - c.x0) && Math.abs(s.y1 - c.y0) <= 0.03 * h)
        desk.add(i);
    }
  }
  // A big tint or blue part is a garment (a grey jacket, a lavender
  // sweater); a small one is a book or a pale cover.
  const big = Math.pow(0.08 * w, 2);
  // Air under the desk: a white part below the desk top, within its width,
  // that reaches the ground, or a big straight-edged one that does not (the
  // gap between a chair's column and a leg): between the desk legs, the
  // chair and the trousers. A white trouser leg is neither. A big one stops the way out from the face; any of them is
  // air unless the figure reaches it, as it reaches a shoe.
  const under =
    deskBox && st.has(deskTop)
      ? { x0: deskBox[0], y0: deskBox[1], x1: deskBox[2], y1: deskBox[3] }
      : null;
  const airy = i => {
    const s = st.get(i);
    return (
      air &&
      under &&
      ground &&
      !tint(i) &&
      s.warm < 0.5 * s.n &&
      s.y0 >= under.y1 - 0.01 * h &&
      s.x0 + s.x1 >= 2 * under.x0 &&
      s.x0 + s.x1 <= 2 * under.x1 &&
      (s.y1 >= ground.top - 0.03 * h || (s.n >= big && boxy(i)))
    );
  };
  const barrier = i => solid(i) || (airy(i) && st.get(i).n >= big);
  const solid = i => {
    const s = st.get(i);
    return (
      desk.has(i) ||
      s.x1 - s.x0 >= 0.6 * w ||
      (tint(i) && s.n < big) ||
      parts[i].strand ||
      s.warm >= 0.5 * s.n ||
      boxy(i)
    );
  };
  // How much of its convex hull a part fills: a laptop, a folder or a
  // suitcase nearly all of it, a garment with its arms and folds less.
  const hull = new Map(live.map(i => [i, []]));
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      const a = id[y * w + x];
      let e = x;
      while (e + 1 < w && id[y * w + e + 1] === a) e++;
      if (a > 0 && hull.has(a - 1))
        hull.get(a - 1).push([x, y], [e + 1, y], [x, y + 1], [e + 1, y + 1]);
      x = e + 1;
    }
  }
  const fills = new Map();
  for (const [i, pts] of hull)
    fills.set(i, st.get(i).n / Math.max(1, hullArea(pts)));
  // An object is also straight-edged: most of its outline lies in runs
  // longer than 4 % of the width. The back of a shirt fills its hull as
  // well as a monitor does, but it is round.
  const straight = new Map();
  const boxy = i => {
    if (fills.get(i) < 0.93) return false;
    if (!straight.has(i)) {
      const s = st.get(i);
      const loops = partOutline(id, w, i + 1, [s.x0, s.y0, s.x1, s.y1], 2);
      let all = 0;
      let long = 0;
      for (const f of loops)
        for (let j = 0, n = f.length / 2; j < n; j++) {
          const k = (j + 1) % n;
          const d = Math.hypot(
            f[2 * k] - f[2 * j],
            f[2 * k + 1] - f[2 * j + 1],
          );
          all += d;
          if (d >= 0.04 * w) long += d;
        }
      straight.set(i, all ? long / all : 0);
    }
    return straight.get(i) >= 0.6;
  };
  const role = [];
  const top = list =>
    list.sort((a, b) => st.get(a).y0 - st.get(b).y0 || a - b)[0];
  const candidates = live.filter(i => !barrier(i));
  const faceSize = Math.pow(0.04 * w, 2);
  const face =
    top(
      candidates.filter(
        i =>
          !tint(i) &&
          st.get(i).n >= faceSize &&
          st.get(i).ink >= 0.05 * st.get(i).n,
      ),
    ) ?? top(candidates.filter(i => !tint(i) && st.get(i).n >= faceSize));
  // Out from the face. A small part away from the face (a hand) ends the
  // way, so what it holds (a suitcase, a mouse) stays an object.
  // Under the desk a sock leads on to its shoe.
  const small = i =>
    st.get(i).n < 0.4 * st.get(face).n &&
    !near.get(i).has(face) &&
    !(under && st.get(i).y0 >= under.y1);
  const figure = new Set();
  const spread = queue => {
    while (queue.length) {
      const i = queue.shift();
      if (i !== face && small(i)) continue;
      for (const [j, n] of near.get(i))
        if (n >= touch && !figure.has(j) && !barrier(j)) {
          figure.add(j);
          queue.push(j);
        }
    }
  };
  if (face !== undefined) {
    figure.add(face);
    spread([face]);
  }
  // Across the desk top: the legs under a desk meet the body only through
  // it. A part under the desk joins the figure when, over most of the
  // columns where it meets the desk's underside, the figure sits on top
  // (the trousers under the torso, not the air beside them).
  if (face !== undefined && under) {
    const label = [...desk][0] + 1;
    const meets = new Map();
    const reach = Math.max(3, Math.round(0.006 * w));
    for (let x = under.x0; x <= under.x1; x++) {
      let y0 = -1;
      let y1 = -1;
      for (let y = under.y0; y <= under.y1; y++)
        if (id[y * w + x] === label) {
          if (y0 < 0) y0 = y;
          y1 = y;
        }
      if (y0 < 0) continue;
      let above = 0;
      for (let y = y0 - 1; y >= Math.max(0, y0 - reach) && !above; y--)
        above = id[y * w + x];
      let below = 0;
      for (let y = y1 + 1; y < Math.min(h, y1 + 1 + reach) && !below; y++)
        below = id[y * w + x];
      if (below <= 0 || !st.has(below - 1)) continue;
      const m = meets.get(below - 1) || [0, 0];
      m[0]++;
      if (above > 0 && figure.has(above - 1)) m[1]++;
      meets.set(below - 1, m);
    }
    const joined = [];
    for (const [j, [all, onFigure]] of meets)
      if (
        all >= touch &&
        onFigure >= 0.5 * all &&
        !figure.has(j) &&
        !solid(j)
      ) {
        figure.add(j);
        joined.push(j);
      }
    spread(joined);
  }
  for (const i of live) {
    if (parts[i].strand) role[i] = tint(i) ? 'tint' : 'skin';
    else if (!figure.has(i) && airy(i)) role[i] = 'open';
    else if (!figure.has(i)) role[i] = tint(i) ? 'tint' : 'object';
    else if (i === face) role[i] = 'skin';
    // Above the face's middle and touching it: the forehead over a pair of
    // glasses, a headset band.
    else if (
      near.get(i).has(face) &&
      st.get(i).y0 + st.get(i).y1 < st.get(face).y0 + st.get(face).y1
    )
      role[i] = 'skin';
    else {
      const s = st.get(i);
      // Under the desk top it is a shoe or a sock, not a hand.
      const hand =
        !tint(i) &&
        small(i) &&
        !(under && s.y0 >= under.y1) &&
        (s.outside >= touch ||
          s.ink >= 0.05 * s.n ||
          [...near.get(i)].some(([j, n]) => n >= touch && !figure.has(j)));
      role[i] = hand ? 'skin' : 'clothes';
    }
  }
  return role;
}

// The area of the convex hull of a list of points (monotone chain).
function hullArea(pts) {
  const p = [...new Map(pts.map(q => [q[0] + ',' + q[1], q])).values()].sort(
    (a, b) => a[0] - b[0] || a[1] - b[1],
  );
  if (p.length < 3) return 0;
  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = list => {
    const out = [];
    for (const q of list) {
      while (
        out.length >= 2 &&
        cross(out[out.length - 2], out[out.length - 1], q) <= 0
      )
        out.pop();
      out.push(q);
    }
    return out.slice(0, -1);
  };
  const ring = half(p).concat(half([...p].reverse()));
  let area = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x0, y0] = ring[i];
    const [x1, y1] = ring[(i + 1) % ring.length];
    area += x0 * y1 - x1 * y0;
  }
  return Math.abs(area) / 2;
}

// The bounding box of every label in a label map, [x0, y0, x1, y1] by
// label - 1.
function boxesOf(map, w, h, count) {
  const box = Array.from({ length: count }, () => [w, h, -1, -1]);
  for (let k = 0; k < w * h; k++) {
    if (map[k] <= 0 || map[k] > count) continue;
    const b = box[map[k] - 1];
    const x = k % w;
    const y = (k - x) / w;
    if (x < b[0]) b[0] = x;
    if (y < b[1]) b[1] = y;
    if (x > b[2]) b[2] = x;
    if (y > b[3]) b[3] = y;
  }
  return box;
}

// The point of each label that lies furthest from its edge (city-block
// distance, the first such pixel in reading order), so a click there lands
// in the part again on the next trace. Returns label → [x, y] in pixels.
function deepest(map, w, h) {
  const N = w * h;
  const d = new Uint16Array(N);
  for (let k = 0; k < N; k++) {
    const a = map[k];
    if (a <= 0) continue;
    const x = k % w;
    const y = (k - x) / w;
    d[k] =
      x === 0 ||
      y === 0 ||
      x === w - 1 ||
      y === h - 1 ||
      map[k - 1] !== a ||
      map[k + 1] !== a ||
      map[k - w] !== a ||
      map[k + w] !== a
        ? 1
        : 65535;
  }
  for (let k = 0; k < N; k++)
    if (d[k] > 1) d[k] = Math.min(d[k], d[k - 1] + 1, d[k - w] + 1);
  for (let k = N - 1; k >= 0; k--)
    if (d[k] > 1) d[k] = Math.min(d[k], d[k + 1] + 1, d[k + w] + 1);
  const best = new Map();
  for (let k = 0; k < N; k++) {
    if (map[k] <= 0) continue;
    const b = best.get(map[k]);
    if (!b || d[k] > b[1]) best.set(map[k], [k, d[k]]);
  }
  const out = new Map();
  for (const [label, [k]] of best) out.set(label, [k % w, Math.floor(k / w)]);
  return out;
}

// A part's outline: its boundary followed along pixel edges (the part on
// the right, so outer loops run clockwise on screen and holes the other
// way, which makes the holes in a compound path), turning right where two
// corners touch, then thinned to the corners that stay more than 1 px from
// a straight run (Douglas–Peucker). Returns the loops as flat [x, y, …]
// lists in pixels; pass one rounds them into smooth curves.
function partOutline(id, w, label, [x0, y0, x1, y1], tol = 1) {
  const inside = (x, y) =>
    x >= x0 && x <= x1 && y >= y0 && y <= y1 && id[y * w + x] === label;
  const W = x1 - x0 + 2;
  const key = (x, y) => (y - y0) * W + (x - x0);
  const out = new Map();
  const edges = [];
  const add = (sx, sy, ex, ey) => {
    const k = key(sx, sy);
    if (!out.has(k)) out.set(k, []);
    out.get(k).push(edges.length);
    edges.push([sx, sy, ex, ey]);
  };
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      if (!inside(x, y)) continue;
      if (!inside(x, y - 1)) add(x, y, x + 1, y);
      if (!inside(x + 1, y)) add(x + 1, y, x + 1, y + 1);
      if (!inside(x, y + 1)) add(x + 1, y + 1, x, y + 1);
      if (!inside(x - 1, y)) add(x, y + 1, x, y);
    }
  const used = new Uint8Array(edges.length);
  const loops = [];
  for (let e0 = 0; e0 < edges.length; e0++) {
    if (used[e0]) continue;
    const pts = [];
    let e = e0;
    while (!used[e]) {
      used[e] = 1;
      const [sx, sy, ex, ey] = edges[e];
      pts.push([sx, sy]);
      const next = (out.get(key(ex, ey)) || []).filter(n => !used[n]);
      if (!next.length) break;
      if (next.length > 1) {
        const dx = ex - sx;
        const dy = ey - sy;
        next.sort((a, b) => {
          const turn = n =>
            dx * (edges[n][3] - edges[n][1]) - dy * (edges[n][2] - edges[n][0]);
          return turn(b) - turn(a);
        });
      }
      e = next[0];
    }
    if (pts.length < 8) continue;
    // Corners only: drop points in the middle of a straight run.
    const corners = pts.filter((p, i) => {
      const a = pts[(i - 1 + pts.length) % pts.length];
      const b = pts[(i + 1) % pts.length];
      return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]);
    });
    const kept = simplifyLoop(corners, tol);
    if (kept.length >= 3) loops.push(kept.flat());
  }
  return loops;
}

// Douglas–Peucker on a closed loop, split at its two most distant points.
function simplifyLoop(pts, tol) {
  if (pts.length < 4) return pts;
  let far = 0;
  let best = -1;
  for (let i = 1; i < pts.length; i++) {
    const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2;
    if (d > best) {
      best = d;
      far = i;
    }
  }
  const run = (from, to) => {
    const seq = [];
    for (let i = from; ; i = (i + 1) % pts.length) {
      seq.push(pts[i]);
      if (i === to) break;
    }
    const keep = new Uint8Array(seq.length);
    keep[0] = keep[seq.length - 1] = 1;
    const stack = [[0, seq.length - 1]];
    while (stack.length) {
      const [a, b] = stack.pop();
      const [ax, ay] = seq[a];
      const [bx, by] = seq[b];
      const len = Math.hypot(bx - ax, by - ay) || 1;
      let worst = -1;
      let at = -1;
      for (let i = a + 1; i < b; i++) {
        const d =
          Math.abs(
            (bx - ax) * (ay - seq[i][1]) - (ax - seq[i][0]) * (by - ay),
          ) / len;
        if (d > worst) {
          worst = d;
          at = i;
        }
      }
      if (worst > tol) {
        keep[at] = 1;
        stack.push([a, at], [at, b]);
      }
    }
    return seq.filter((p, i) => keep[i]);
  };
  const first = run(0, far);
  const second = run(far, 0);
  return first.concat(second.slice(1, -1));
}

// People: where the draft has a colour area of its own, as against the
// anti-aliased rim of a line, whose mid tones the colour trace reads as
// lavender or #9EA0BD and keeps as thin blue pieces along hands and cuffs
// (a designer asked for white hands, without blue shading). A pixel counts
// for the role whose palette colour is nearest; the masks of the rim's own
// tones (lavender, #9EA0BD, tint) are opened by 0.004 w, so line-thin rims
// go. Navy and white never mix to peach or coral, so those keep thin areas
// too (a headset band). Returns a mask per colour role.
function colourMasks({ w, h, rgb }, palette) {
  const roles = Object.entries(palette);
  const N = w * h;
  const role = new Uint8Array(N);
  for (let k = 0; k < N; k++) {
    let best = 0;
    let bd = Infinity;
    for (let i = 0; i < roles.length; i++) {
      const c = roles[i][1];
      const d =
        (rgb[3 * k] - c[0]) ** 2 +
        (rgb[3 * k + 1] - c[1]) ** 2 +
        (rgb[3 * k + 2] - c[2]) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    role[k] = best;
  }
  const r = Math.max(2, Math.round(0.004 * w));
  const masks = {};
  roles.forEach(([name], i) => {
    if (name === 'ink' || name === 'paper') return;
    const mask = new Uint8Array(N);
    for (let k = 0; k < N; k++) mask[k] = role[k] === i ? 1 : 0;
    const rimTone = name === 'lavender' || name === 'line2' || name === 'tint';
    const opened = rimTone ? dilate(erode(mask, w, h, r), w, h, r) : mask;
    for (let k = 0; k < N; k++) mask[k] = mask[k] && opened[k] ? 1 : 0;
    masks[name] = mask;
  });
  return masks;
}

// The colour masks as a cell map for pass one: a colour piece of the colour
// trace stays when most of it lies on cells of its own role (a cell holds
// the role's index in the palette, 0 for none: ink is index 0 and never
// marked). Pale tint inside a part is the part's, not a piece's.
function colourAreas({ w, h }, palette, masks, partId, n = 128) {
  const roles = Object.keys(palette);
  const cells = new Array(n * n).fill('0');
  const found = {};
  roles.forEach((name, i) => {
    const mask = masks[name];
    if (!mask) return;
    for (let k = 0; k < w * h; k++) {
      if (!mask[k] || (name === 'tint' && partId && partId[k] > 0)) continue;
      const x = k % w;
      const y = (k - x) / w;
      const cell = Math.floor((y * n) / h) * n + Math.floor((x * n) / w);
      if (cells[cell] === '0') {
        cells[cell] = String(i);
        found[name] = (found[name] || 0) + 1;
      }
    }
  });
  return { n, cells: cells.join(''), roles, found };
}

// A vehicle's windows in the draft: solid dark areas left once the ink is
// opened (lines are too thin to survive), at least 1.5 % of the width
// across, filling most of their box, and centred in the upper three quarters
// of the vehicle. Wheels, tyres and small dark details sit lower or are
// smaller. On the library's bus, train, tram, boat and scooter this finds
// exactly the fills that turn Canary 30 in their dark files. Returned as a
// cell map for pass one.
function vehicleWindows(img, n = 256) {
  const { w, h, lum } = img;
  const ink = new Uint8Array(w * h);
  let vy0 = h;
  let vy1 = 0;
  for (let k = 0; k < w * h; k++)
    if (lum[k] < 120) {
      ink[k] = 1;
      const y = Math.floor(k / w);
      vy0 = Math.min(vy0, y);
      vy1 = Math.max(vy1, y);
    }
  const r = Math.max(2, Math.round(0.0045 * w));
  const opened = dilate(erode(ink, w, h, r), w, h, r);
  const masses = opened.map((v, k) => (v && ink[k] ? 1 : 0));
  const windows = new Uint8Array(w * h);
  const seen = new Uint8Array(w * h);
  let count = 0;
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!masses[k0] || seen[k0]) continue;
    const part = [k0];
    seen[k0] = 1;
    let x0 = w;
    let x1 = 0;
    let y0 = h;
    let y1 = 0;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      const y = (p - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && masses[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    const box = (x1 - x0 + 1) * (y1 - y0 + 1);
    if (
      part.length >= (0.015 * w) ** 2 &&
      part.length >= 0.55 * box &&
      (y0 + y1) / 2 < vy0 + 0.75 * (vy1 - vy0)
    ) {
      count++;
      for (const k of part) windows[k] = 1;
    }
  }
  const map = figureCells(img, windows, n);
  map.count = count;
  return map;
}

// Shading on an object (`--object`): a pale band inside a figure, between
// its outline and its white, like the crescent on the shadow side of a
// snowman's balls. It has the disc's own colour, and where the outline is
// open the band runs into the disc, so the colour trace merges it with the
// disc and the paper stops short of it: the ball is cut off in dark mode. A
// pale pixel belongs to a band when, along one of eight directions, it
// reaches a large white area through pale only and the opposite way a line,
// within 5 % of the width in all. A band counts as shading when it is large
// and mostly at least 1.2 % of the width across, wider than the strip where
// a draft's paper sits a little off its line (discParts). Returned as a mask,
// closed and kept to the pale pixels, with its count.
function objectShades(img, disc) {
  const { w, h, lum, blueish } = img;
  const ink = new Uint8Array(w * h);
  const pale = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) {
    ink[k] = lum[k] < 120 ? 1 : 0;
    pale[k] = lum[k] >= 212 && lum[k] <= 238 && blueish[k] ? 1 : 0;
  }
  // White inside a figure: not reached from the border past the lines, and
  // inside the disc white never lets the flood through.
  const inDisc = k => {
    if (!disc) return false;
    const x = k % w;
    const y = (k - x) / w;
    return (x - disc.cx) ** 2 + (y - disc.cy) ** 2 < (disc.r - 6) ** 2;
  };
  const wall = dilate(ink, w, h, 5);
  const reached = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const k = stack.pop();
    if (reached[k] || wall[k] || (inDisc(k) && lum[k] > 238)) continue;
    reached[k] = 1;
    const x = k % w;
    if (x > 0) stack.push(k - 1);
    if (x < w - 1) stack.push(k + 1);
    if (k >= w) stack.push(k - w);
    if (k < w * h - w) stack.push(k + w);
  }
  const white = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++)
    white[k] = lum[k] > 238 && !reached[k] ? 1 : 0;
  // Pieces of a mask as pixel lists.
  const pieces = mask => {
    const seen = new Uint8Array(w * h);
    const all = [];
    for (let k0 = 0; k0 < w * h; k0++) {
      if (!mask[k0] || seen[k0]) continue;
      const part = [k0];
      seen[k0] = 1;
      for (let i = 0; i < part.length; i++) {
        const p = part[i];
        const x = p % w;
        for (const q of [
          x > 0 ? p - 1 : -1,
          x < w - 1 ? p + 1 : -1,
          p - w,
          p + w,
        ])
          if (q >= 0 && q < w * h && mask[q] && !seen[q]) {
            seen[q] = 1;
            part.push(q);
          }
      }
      all.push(part);
    }
    return all;
  };
  // Only a figure's own white counts, not a small patch beside a line.
  const large = new Uint8Array(w * h);
  for (const part of pieces(white))
    if (part.length >= (0.03 * w) ** 2) for (const k of part) large[k] = 1;
  const reach = Math.round(0.05 * w);
  const wide = Math.round(0.012 * w);
  // A band's far side is a line; or, where the band carries on past the end
  // of the line (a snowman's shadow wrapping round the bottom of the ball,
  // at the disc's edge), the page's white outside the figures. That looser
  // band only extends shading found against a line, never starts it (the
  // disc between a calendar's corner and the disc's edge is no shading).
  const band = new Float32Array(w * h);
  const loose = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) {
    if (!pale[k]) continue;
    const x0 = k % w;
    const y0 = (k - x0) / w;
    let best = 0;
    for (const [dx, dy] of [
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 1],
    ])
      for (const s of [1, -1]) {
        let a = 0;
        let x = x0;
        let y = y0;
        let toWhite = false;
        while (a <= reach) {
          x += s * dx;
          y += s * dy;
          a++;
          if (x < 0 || y < 0 || x >= w || y >= h) break;
          if (large[y * w + x]) {
            toWhite = true;
            break;
          }
          if (!pale[y * w + x]) break;
        }
        if (!toWhite) continue;
        let b = 0;
        let toLine = false;
        x = x0;
        y = y0;
        while (a + b <= reach) {
          x -= s * dx;
          y -= s * dy;
          b++;
          if (x < 0 || y < 0 || x >= w || y >= h) break;
          const q = y * w + x;
          if (ink[q]) {
            toLine = true;
            break;
          }
          if (lum[q] > 238 && reached[q]) {
            loose[k] = 1;
            break;
          }
          if (!pale[q]) break;
        }
        if (!toLine) continue;
        const across = (a + b) * (dx && dy ? Math.SQRT2 : 1);
        if (!best || across < best) best = across;
      }
    band[k] = best;
  }
  const raw = new Uint8Array(w * h);
  let count = 0;
  for (const part of pieces(band.map(v => (v ? 1 : 0)))) {
    let wideCount = 0;
    for (const k of part) if (band[k] >= wide) wideCount++;
    if (part.length < (0.025 * w) ** 2 || wideCount < 0.5 * part.length)
      continue;
    count++;
    for (const k of part) raw[k] = 1;
  }
  if (!count) return null;
  // Carry the shading on through the looser band it touches.
  const grow = [];
  for (let k = 0; k < w * h; k++) if (raw[k]) grow.push(k);
  while (grow.length) {
    const p = grow.pop();
    const x = p % w;
    for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w])
      if (q >= 0 && q < w * h && !raw[q] && (loose[q] || band[q])) {
        raw[q] = 1;
        grow.push(q);
      }
  }
  // The rays leave a hatched mask: close it, and keep it to the pale.
  const r = Math.max(2, Math.round(0.005 * w));
  const closed = erode(dilate(raw, w, h, r), w, h, r);
  const shades = closed.map((v, k) => (v && pale[k] ? 1 : 0));
  // Under the line beside it too, so no white shows between them.
  const under = dilate(shades, w, h, Math.max(2, Math.round(0.006 * w)));
  for (let k = 0; k < w * h; k++) if (under[k] && ink[k]) shades[k] = 1;
  shades.count = count;
  return shades;
}

// White marks drawn on the backdrop disc (snowflakes, stars, dots): white
// pieces inside the disc that touch no line and stay clear of its rim. The
// colour trace drops them as specks, or they go with the traced disc, so the
// circle came back bare under the polar bear. They return as paper on the
// circle, which keeps them light in every mode. Their edge is midway between
// the disc's grey-lavender (lum about 229) and white. Returns the outlines in
// pixels, as personParts' shapes.
function discMarks(img, disc) {
  const { w, h, lum } = img;
  const rim = disc.r - 6;
  const ink = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) ink[k] = lum[k] < 120 ? 1 : 0;
  const nearInk = dilate(ink, w, h, 3);
  const white = new Uint8Array(w * h);
  const by0 = Math.max(0, Math.floor(disc.cy - rim));
  const by1 = Math.min(h - 1, Math.ceil(disc.cy + rim));
  const bx0 = Math.max(0, Math.floor(disc.cx - rim));
  const bx1 = Math.min(w - 1, Math.ceil(disc.cx + rim));
  for (let y = by0; y <= by1; y++)
    for (let x = bx0; x <= bx1; x++)
      if (
        (x - disc.cx) ** 2 + (y - disc.cy) ** 2 < rim ** 2 &&
        lum[y * w + x] > 242
      )
        white[y * w + x] = 1;
  const id = new Int32Array(w * h);
  const shapes = [];
  let label = 0;
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!white[k0] || id[k0]) continue;
    label++;
    const part = [k0];
    id[k0] = label;
    let touches = false;
    let x0 = w;
    let x1 = 0;
    let y0 = h;
    let y1 = 0;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      const y = (p - x) / w;
      // A brushed rim leaves white streaks along its inner edge (the fox's
      // disc); marks sit well inside it.
      if (
        nearInk[p] ||
        (x - disc.cx) ** 2 + (y - disc.cy) ** 2 > (0.9 * disc.r) ** 2
      )
        touches = true;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && white[q] && !id[q]) {
          id[q] = label;
          part.push(q);
        }
    }
    // A mark is small: the subject's own white inside the disc touches its
    // lines, and anything bigger than 6 % of the width is not a mark.
    if (touches || part.length < 12 || part.length > (0.06 * w) ** 2) continue;
    // A small one is a dot, about round; a thin streak is brush texture.
    const bw = x1 - x0 + 1;
    const bh = y1 - y0 + 1;
    if (
      part.length < (0.012 * w) ** 2 &&
      (Math.max(bw, bh) > 2 * Math.min(bw, bh) || part.length < 0.5 * bw * bh)
    )
      continue;
    const loops = partOutline(id, w, label, [x0, y0, x1, y1], 0.75);
    if (loops.length) shapes.push({ loops, tint: false });
  }
  return shapes;
}

// On an object (`--object`), the disc's pale grey-lavender inside the disc
// is the disc showing through, except where it is a face of the object: a
// pale area closed in by lines (most of its edge is ink) that lies on the
// object (paper takes up 40 % or more of the ring just beyond its line), such
// as a card's chip. The others are not faces: a strip between a line and its
// paper, where the draft's paper sits a little off the line (it touches the
// paper directly), and the inside of an empty ring or another pocket closed
// off on the disc. The trace kept them as tint, an opaque grey in dark mode
// and a light rim in contrast mode. Returns the faces as a cell map for pass
// one, which keeps only tint fills lying on them, and the holes (pockets
// that neither touch the paper nor lie on the object), which get no paper.
function discParts(img, disc, n = 256) {
  const { w, h, lum, blueish } = img;
  const pale = new Uint8Array(w * h);
  const ink = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++) {
    pale[k] = lum[k] >= 212 && lum[k] <= 238 && blueish[k] ? 1 : 0;
    ink[k] = lum[k] < 120 ? 1 : 0;
  }
  const seen = new Uint8Array(w * h);
  const parts = [];
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!pale[k0] || seen[k0]) continue;
    const part = [k0];
    seen[k0] = 1;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && pale[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    parts.push(part);
  }
  // The largest is the disc itself (findDisc).
  parts.sort((a, b) => b.length - a.length);
  const faces = new Uint8Array(w * h);
  const holes = new Uint8Array(w * h);
  const edge = Math.max(2, Math.round(0.003 * w));
  const beyond = Math.round(0.016 * w);
  let faceCount = 0;
  let holeCount = 0;
  for (const part of parts.slice(1)) {
    if (part.length < 30) continue;
    let x0 = w;
    let x1 = 0;
    let y0 = h;
    let y1 = 0;
    let inDisc = 0;
    for (const k of part) {
      const x = k % w;
      const y = (k - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      if ((x - disc.cx) ** 2 + (y - disc.cy) ** 2 < disc.r ** 2) inDisc++;
    }
    if (inDisc < 0.5 * part.length) continue;
    // The ring around it: its edge (ink or paper it touches) and, beyond the
    // line, what it sits on. Measured in its own box.
    const bx0 = Math.max(0, x0 - beyond - 1);
    const by0 = Math.max(0, y0 - beyond - 1);
    const bw = Math.min(w - 1, x1 + beyond + 1) - bx0 + 1;
    const bh = Math.min(h - 1, y1 + beyond + 1) - by0 + 1;
    const local = new Uint8Array(bw * bh);
    for (const k of part)
      local[(Math.floor(k / w) - by0) * bw + (k % w) - bx0] = 1;
    const near = dilate(local, bw, bh, edge);
    const far = dilate(local, bw, bh, beyond);
    let edgeAll = 0;
    let edgeInk = 0;
    let edgePaper = 0;
    let farAll = 0;
    let farPaper = 0;
    for (let y = 0; y < bh; y++)
      for (let x = 0; x < bw; x++) {
        const j = y * bw + x;
        if (local[j] || !far[j]) continue;
        const k = (y + by0) * w + x + bx0;
        if (near[j]) {
          edgeAll++;
          if (ink[k]) edgeInk++;
          else if (lum[k] > 238) edgePaper++;
        } else if (!ink[k]) {
          farAll++;
          if (lum[k] > 238) farPaper++;
        }
      }
    const touchesPaper = edgePaper > 0.15 * edgeAll;
    const face =
      !touchesPaper && edgeInk >= 0.6 * edgeAll && farPaper >= 0.4 * farAll;
    // A hole is a solid pocket (an empty ring's inside), at least 0.8 % of
    // the width thick on average: a thin pale band is the soft edge where a
    // colour meets a white highlight (a scarf), not the disc.
    let rim = 0;
    for (const k of part) {
      const x = k % w;
      for (const q of [
        x > 0 ? k - 1 : -1,
        x < w - 1 ? k + 1 : -1,
        k - w,
        k + w,
      ])
        if (
          q < 0 ||
          q >= w * h ||
          !local[(Math.floor(q / w) - by0) * bw + (q % w) - bx0]
        ) {
          rim++;
          break;
        }
    }
    const solid = (2 * part.length) / Math.max(1, rim) >= 0.008 * w;
    if (face) {
      faceCount++;
      for (const k of part) faces[k] = 1;
    } else if (!touchesPaper && solid) {
      holeCount++;
      for (const k of part) holes[k] = 1;
    }
  }
  const map = figureCells(img, faces, n);
  map.count = faceCount;
  holes.count = holeCount;
  return { faces: map, holes };
}

// The backdrop disc: the largest connected area of its pale grey-lavender.
// Pale fills elsewhere (a grey wing, an egg's shadow) are separate areas and
// no longer stretch it. A subject covering the bottom of the disc shortens
// its bounds there, so the radius comes from the longer side, measured from
// the top.
function findDisc({ w, h, lum, blueish }) {
  const pale = new Uint8Array(w * h);
  for (let k = 0; k < w * h; k++)
    pale[k] = lum[k] >= 212 && lum[k] <= 238 && blueish[k] ? 1 : 0;
  let best = null;
  for (const c of components(pale, w, h)) if (!best || c.n > best.n) best = c;
  if (!best || best.n < w * h * 0.03) return null;
  const bw = best.x1 - best.x0 + 1;
  const bh = best.y1 - best.y0 + 1;
  const r = Math.max(bw, bh) / 2;
  const cx = best.x0 + bw / 2;
  // Only a plausible disc counts: wide enough, round enough, filled enough
  // (two doves cover two thirds of theirs) and near the middle. Pale wings or a
  // grey coat are none of these, and the library has animals without a disc.
  const disc =
    2 * r >= 0.3 * w &&
    Math.min(bw, bh) >= 0.6 * Math.max(bw, bh) &&
    best.n >= 0.25 * Math.PI * r * r &&
    Math.abs(cx - w / 2) <= 0.2 * w;
  if (!disc) return null;
  return {
    cx,
    cy: bh < 0.95 * bw ? best.y0 + r : best.y0 + bh / 2,
    r,
  };
}

// The ground line: the lowest rows where one dark run (gaps up to 2 % of the
// width) spans a quarter of the width, with little ink below it. Returns its top and bottom row and
// the extent of its dark pieces.
function findGround({ w, h, lum }) {
  const run = y => {
    let best = null;
    let start = -1;
    let last = -w;
    for (let x = 0; x < w; x++) {
      if (lum[y * w + x] >= 120) continue;
      if (x - last > 0.02 * w) start = x;
      last = x;
      if (!best || x - start > best.x1 - best.x0) best = { x0: start, x1: x };
    }
    return best && best.x1 - best.x0 > 0.25 * w ? best : null;
  };
  for (let y = h - 1; y >= 0; y--) {
    const first = run(y);
    if (!first) continue;
    let top = y;
    let x0 = first.x0;
    let x1 = first.x1;
    for (let yy = y - 1; yy >= 0; yy--) {
      const r = run(yy);
      if (!r) break;
      top = yy;
      x0 = Math.min(x0, r.x0);
      x1 = Math.max(x1, r.x1);
    }
    // The line may come in pieces: take every dark run in the band that is
    // at least 3 % of the width, not just the longest.
    for (let yy = top; yy <= y; yy++) {
      let start = -1;
      let last = -w;
      for (let x = 0; x <= w; x++) {
        const dark = x < w && lum[yy * w + x] < 120;
        if (dark && x - last > 0.02 * w) start = x;
        if (!dark && start >= 0 && x - last > 0.02 * w) {
          if (last - start >= 0.03 * w) {
            x0 = Math.min(x0, start);
            x1 = Math.max(x1, last);
          }
          start = -1;
        }
        if (dark) last = x;
      }
      if (start >= 0 && last - start >= 0.03 * w) {
        x0 = Math.min(x0, start);
        x1 = Math.max(x1, last);
      }
    }
    // A drawn ground line tilts a little (3 px over 560 under the polar
    // bear), so the band's rows hold only part of it. Follow it out from
    // each end, column by column, while it stays flat; `at` keeps its centre
    // per column where the draft has it, -1 where it is hidden (behind a
    // tail) or gone.
    const at = new Float32Array(w).fill(-1);
    const centreAt = (x, yc) => {
      let n = 0;
      let sum = 0;
      for (let yy = Math.round(yc) - 3; yy <= Math.round(yc) + 3; yy++)
        if (yy >= 0 && yy < h && lum[yy * w + x] < 120) {
          n++;
          sum += yy;
        }
      // A full window is a contour meeting the line (a leg): keep the line's
      // own height there.
      return n ? (n >= 7 ? yc : sum / n) : -1;
    };
    const mid = (top + y) / 2;
    for (let x = x0; x <= x1; x++) at[x] = centreAt(x, mid);
    const flat = Math.max(4, Math.round(0.004 * w));
    const span = Math.max(8, Math.round(0.012 * w));
    const follow = (from, step) => {
      let yc = mid;
      let gap = 0;
      let end = from;
      const seen = [];
      for (let x = from + step; x >= 0 && x < w; x += step) {
        const c = centreAt(x, yc);
        if (c < 0) {
          if (++gap > 0.02 * w) break;
          continue;
        }
        gap = 0;
        yc += Math.max(-1, Math.min(1, c - yc));
        seen.push([x, yc]);
        // Rising or falling away (a snow mound's slope starting at the
        // line's end): stop, and take back the stretch that turned.
        const back = seen.length > span ? seen[seen.length - 1 - span] : null;
        if (back && Math.abs(yc - back[1]) > flat) {
          seen.length -= span;
          break;
        }
        if (Math.abs(yc - mid) > 2 * flat) break;
      }
      for (const [sx, sy] of seen) {
        at[sx] = sy;
        end = sx;
      }
      return end;
    };
    x0 = Math.min(x0, follow(x0, -1));
    x1 = Math.max(x1, follow(x1, 1));
    // A perch is not ground: birds on a wire hang tails and feet below it
    // (1.1 % of the Doves image), while under a ground line there is at most
    // a dipping contour (0.2 % under the fox). A perch stays as drawn.
    let below = 0;
    for (let k = (y + 3) * w; k < w * h; k++) if (lum[k] < 120) below++;
    return { top, bottom: y, x0, x1, at, perch: below > 0.005 * w * h };
  }
  return null;
}

// The ground line's visible stretches, where the draft draws it (findGround's
// `at`): gaps up to 3 % of the width are the line's own breaks and are
// bridged; a wider one is a figure lying across it (a tail), where the line
// stops. Pieces shorter than 2 % go. In pixels, [x0, x1] each.
function groundSegments(ground, w) {
  const segs = [];
  let start = -1;
  let last = -w;
  for (let x = ground.x0; x <= ground.x1 + 1; x++) {
    const on = x <= ground.x1 && ground.at && ground.at[x] >= 0;
    if (!on) continue;
    if (start < 0) start = x;
    else if (x - last > 0.03 * w) {
      if (last - start >= 0.02 * w) segs.push([start, last]);
      start = x;
    }
    last = x;
  }
  if (start >= 0 && last - start >= 0.02 * w) segs.push([start, last]);
  return segs.length || !ground.at ? segs : [[ground.x0, ground.x1]];
}

// Drawing that stands free below the ground line (snow mounds, stones, a
// dash under it): ink pieces lying wholly under the line once the line's own
// pixels are taken out, touching it nowhere, with no figure paper in them,
// so a tail lying across the line is not one. Boxes in pixels, [x0, y0, x1, y1].
function belowGround(img, ground, subject) {
  const { w, h, lum } = img;
  const centre = (ground.top + ground.bottom) / 2;
  const lineAt = x =>
    x < ground.x0 || x > ground.x1
      ? -1
      : ground.at && ground.at[x] >= 0
      ? ground.at[x]
      : centre;
  const ink = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (lum[y * w + x] >= 120) continue;
      const l = lineAt(x);
      if (l >= 0 && Math.abs(y - l) <= 3) continue;
      ink[y * w + x] = 1;
    }
  const boxes = [];
  const seen = new Uint8Array(w * h);
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!ink[k0] || seen[k0]) continue;
    const part = [k0];
    seen[k0] = 1;
    let x0 = w;
    let x1 = 0;
    let y0 = h;
    let y1 = 0;
    // Touching the line: a tail crossing it, or the line's own edge.
    let touches = false;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      const y = (p - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      const l = lineAt(x);
      if (l >= 0 && y <= l + 5) touches = true;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && ink[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    if (part.length < 20 || touches || y0 < centre - 1) continue;
    // Under the line a contour may dip a little (the Samoyed's haunch, 2 pt
    // below it); drawing that stands free sits well below (the polar bear's
    // mounds, 8 pt and more). Past the line's ends there is no line to dip
    // under.
    const under = x0 <= ground.x1 && x1 >= ground.x0;
    if (under && y0 < centre + 0.012 * h) continue;
    // Part of a figure that crosses the line (a fox's tail lying on the
    // ground, closed below it) has the figure's paper in its box; a mound
    // drawn under the line has none.
    let figure = 0;
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        if (subject && subject[y * w + x]) figure++;
    if (figure > 0.1 * (x1 - x0 + 1) * (y1 - y0 + 1)) continue;
    boxes.push([x0, y0, x1, y1]);
  }
  return boxes;
}

// Toes standing on the ground line: short dark ticks rising off it, narrow,
// upright and free at the top, that are no part of a taller line (a paw's
// contour runs on up), with the figure beside them (inside a paw, where
// grass stands in the open). The line trace often joins them to the line or drops them as
// specks, so they come from the pixels: under the polar bear six ticks of
// about 10 px at 1024. Each comes back as three points, foot to tip, in
// pixels.
function findToes(img, ground, subject) {
  const { w, h, lum } = img;
  if (!ground.at) return [];
  const band = Math.round(0.02 * h);
  const maxWide = Math.max(3, Math.round(0.008 * w));
  const minTall = Math.max(3, Math.round(0.004 * w));
  // Clear of the line's top edge, which joins a toe to the paw beside it.
  const lineTop = x => Math.round(ground.at[x]) - 5;
  const mask = new Uint8Array(w * h);
  for (let x = ground.x0; x <= ground.x1; x++) {
    if (ground.at[x] < 0) continue;
    for (let y = Math.max(0, lineTop(x) - band); y <= lineTop(x); y++)
      if (lum[y * w + x] < 120) mask[y * w + x] = 1;
  }
  const toes = [];
  const seen = new Uint8Array(w * h);
  for (let k0 = 0; k0 < w * h; k0++) {
    if (!mask[k0] || seen[k0]) continue;
    const part = [k0];
    seen[k0] = 1;
    let x0 = w;
    let x1 = 0;
    let y0 = h;
    let foot = false;
    let free = true;
    for (let i = 0; i < part.length; i++) {
      const p = part[i];
      const x = p % w;
      const y = (p - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      if (y >= lineTop(x) - 2) foot = true;
      // Reaching the band's top: a contour that runs on up.
      if (y <= lineTop(x) - band + 1) free = false;
      for (const q of [
        x > 0 ? p - 1 : -1,
        x < w - 1 ? p + 1 : -1,
        p - w,
        p + w,
      ])
        if (q >= 0 && q < w * h && mask[q] && !seen[q]) {
          seen[q] = 1;
          part.push(q);
        }
    }
    const bottom = Math.round(ground.at[Math.round((x0 + x1) / 2)]) - 2;
    if (!foot || !free || x1 - x0 + 1 > maxWide || bottom - y0 < minTall)
      continue;
    // Upright, and no taller than a toe (a grass blade between two legs is).
    if (bottom - y0 + 1 < 1.5 * (x1 - x0 + 1) || bottom - y0 > 0.013 * w)
      continue;
    const row = Math.round((y0 + bottom) / 2) * w;
    const side = Math.max(3, Math.round(0.004 * w));
    if (
      !subject[row + Math.max(0, x0 - side)] &&
      !subject[row + Math.min(w - 1, x1 + side)]
    )
      continue;
    // The tick's centre per row, at its tip, middle and foot.
    const centre = y => {
      let n = 0;
      let sum = 0;
      for (const p of part)
        if (Math.abs((p - (p % w)) / w - y) <= 1) {
          n++;
          sum += p % w;
        }
      return n ? sum / n + 0.5 : (x0 + x1 + 1) / 2;
    };
    const tip = y0 + 1;
    const mid = (tip + bottom) / 2;
    toes.push([
      [centre(bottom - 2), bottom],
      [centre(Math.round(mid)), mid],
      [centre(tip), tip],
    ]);
  }
  return toes.sort((a, b) => a[0][0] - b[0][0]);
}

// Background cells as a map for pass one: a cell is on when any of its
// pixels lies outside the figures and above the ground line. A stroke with
// background beside it for most of its length is an outer contour; one with
// figure on both sides is a line inside the silhouette.
function outsideCells(img, subject, ground, n = 256) {
  const { w, h } = img;
  const stop = ground ? ground.top : h;
  let cells = '';
  for (let gy = 0; gy < n; gy++)
    for (let gx = 0; gx < n; gx++) {
      let on = false;
      const ya = Math.floor((gy * h) / n);
      const yb = Math.min(stop, Math.floor(((gy + 1) * h) / n));
      const xa = Math.floor((gx * w) / n);
      const xb = Math.floor(((gx + 1) * w) / n);
      for (let y = ya; y < yb && !on; y++)
        for (let x = xa; x < xb; x++)
          if (!subject[y * w + x]) {
            on = true;
            break;
          }
      cells += on ? '1' : '0';
    }
  return { n, cells };
}

function crc32(bytes) {
  let c = 0xffffffff;
  for (const byte of bytes) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
