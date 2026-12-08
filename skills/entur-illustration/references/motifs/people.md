# People — what a person needs beyond the base rules

Read this before you draft, trace or finish a person, an Entur staff figure, or a person with a vehicle or furniture (a bus driver in a seat, someone at a desk). The base rules in `SKILL.md` (line, fill, palette, composition) still hold; this file adds what is particular to people. Everything here comes from what a designer changed by hand on a traced figure. The answer keys these lessons came from are in `answer-keys/`.

## 1. Form

- **Natural, figurative proportions** (rule 12): about 7–7.5 heads tall, a small head, a relaxed pose with weight on one leg or a slight turn, loose clothes that drape with 2–5 fold marks, hands with fingers, shoes with a sole. Generated drafts make the head about 10 % too big: check it beside a library person. The full anatomy is in `references/style.md` §6, Drawing people.
- **No eyes, no mouth** (rule 13). A face has a nose and, if the person wears them, glasses.
- **Glasses are one frame with its temple** running back to the ear. The designer drew the temple on the bus driver; a frame that ends at the lens looks pasted on.
- **The ear shows.** On a head in profile or three-quarter the ear is a small white shape set into the hair, with one small ink mark for the inner ear. The hair goes round it.
- **Hair is one smooth ink shape** of about 16–24 anchors with no outline (rule 14), and may carry one or two short white highlight strokes (1 pt and 0.5 pt) that follow the hair's flow, as on the bus driver. Those are drawn on purpose. Light strands left by the trace, where the background shows through the hair, are not.

## 2. Line

- Contours at 1.5 pt, folds and details at 1 pt, about a quarter of the strokes at 1.5. The trace already does this.
- **Less line than the trace.** The designer took about ten of the bus driver's 58 detail strokes out: small folds that said nothing, double marks on the hand, stray ticks. Before showing a trace, remove every detail stroke that does not say something about a fold, a seam, a finger or an edge.
- The same small absolute Roughen on every stroke (0.3 pt, rule 2).

## 3. Fills — every piece on its own

A person is drawn in parts, and the body never shares a fill or a stroke with an object (rule 25). A designer showed this by hand-tracing a customer-service figure next to its trace, and again on the bus driver.

- **Ink masses.** Hair, a dark chair, a keyboard or a mouse is one solid ink shape with a smooth edge and no outline stroke on it: no notches along its top, no light strands showing the background, nothing stray where the hair falls over a shoulder, and no ink band running on under the strokes that meet it.
- **Every piece is its own fill.** The designer asks for this every time, so check it before showing a trace: the head (face and neck), each hand, each foot, the hair, the upper body (shirt with its sleeves and collar), the trousers and the shoes are a fill each, and so is every object: the seat, the seat's base, a steering column, a card reader and its screen. Never two pieces in one fill, never a seat joined to the shirt or a shoe to the seat's base.
- **The body's parts.** The face and neck are one white shape, and each hand is a shape of its own, apart from the sleeve and from what it rests on. Hands and skin are plain white, with no lavender or blue-grey shading: the blue that tracing finds along a hand is the anti-aliased edge of its lines.
- **The clothes.** Each garment is one fill named `Clothes <garment>`, under its collar, seam and fold lines: `Clothes Shirt` with its arms, `Clothes Trousers` with both legs, `Clothes Shoe` with the sock. A pale garment is Tint. Figma gives the fills whose name starts with Clothes the clothing colour (`Fill/Cloth`); the skin fills are named `Skin Head`, `Skin Hand …` and get `Fill/Skin`, and an object keeps its own name (`Seat`).
- **A coloured garment lies on its white.** When a garment has a colour (the bus driver's blue shirt), the white `Clothes` fill stays under it, and the colour is a second shape on top, named `Colour <garment>` (`Colour Shirt`) so the plugin does not bind it to the white clothing colour. The colour shape sits **inside** the line on the lit side, by about 1–3 pt along the shoulder, the back and the top of the arm, so a white strip shows between the line and the colour. This is rule 6's offset fill, done the way the designer did it. Keep the colour to one garment. In Figma bind it to `People/…/Fill/Highlight 2`.
- **Shadow shapes.** Where one part tucks under another, the designer adds a small solid ink shape with no outline, named `Shadow <where>`. On the bus driver there were twelve, plus the ink mark in the ear:

  - under the collar, on the neck;
  - along the back where it presses against the seat, and under the arm along the side;
  - along the hem of the top garment, where it meets the trousers;
  - at the cuff, where the hand comes out of the sleeve;
  - between each gripping hand and what it holds;
  - the sole of a shoe;
  - at the foot of a mounted object (the steering column, the card reader on the console);
  - a fold at the top of the seat back, and a band between the seat cushion and its base.

  Each is small and follows the edge it sits under. A seated figure with furniture has about ten to twelve; a standing one fewer. Never a grey or a darker tint, never a soft shadow on the ground (`references/style.md` §2).

- **Objects.** Each object is whole, with one closed outline: the desk top and its legs are one fill, and the monitor, its stand and base, and a book are closed shapes. The desk top stops at its top edge and never runs on under the clothes, even where a line stops a few pixels short of the next. Where the body is in front of an object, the body's line closes the body and the object's line stops behind it: the desk's back edge stops at the torso. Small decoration on an object goes (a book's label). A part the draft paints pale grey or lavender (a book, a screen) is Tint. A peach area lies on its part's white, so a colour sitting a little off its line shows white, not background.
- **A seat is simple.** A seat back with its headrest is one shape with one short fold line, not a headrest and a back drawn apart. The cushion, the back and the base are separate fills, with an ink shadow band between cushion and base.
- **Air.** The space under a desk, between its legs, the chair and the legs of the person, is background. So is air the lines close in, such as a small gap between an arm and the body.
- **The ground** is one continuous line behind everything, running a little past the figure and its furniture on both sides.
- **Few points.** A designer draws a desk with its legs in about 15 points, a pair of trousers in 16 and a face in 26. Outlines are 1.5 pt, creases and details 1 pt with 2–3 points.

## 4. Composition

- The figure fills the frame: the designer scaled the bus driver and his seat up so the seat nearly reaches the ground line's ends and the head sits in the upper third.
- A surrounding frame (a bus window, a door) is a few long open lines, not a closed box: the bus driver's window frame stays open on the side away from him.

## 5. How the trace handles it

The trace does the parts for people (the default construction). The pixels cannot say for certain which parts are clothes or air, so without `--clothes` and `--open` it guesses. The face is the topmost white part the hair runs into; the figure is what joins it, across the desk top to the legs under it; a small part at the end of a sleeve is a hand. White parts under the desk that the figure does not reach are air. A hand at the chin, a book against the body, a folder held to the chest, or a gap between two chair wheels can come out wrong. The trace writes `<Name>-parts.json` beside the SVGs with each part's role (`clothes`, `skin`, `object`, `tint` or `open`) and a point inside it. To correct the guess, give points on the artboard in the SVG's units: `--clothes "x,y x,y"`, one in each piece of clothing, and `--open "x,y"` in each pocket of air (`""` for none of either). The parts file's points can be sent back as they are.

The guess cannot tell a seat from a shirt it touches, so name the parts instead, always: `scripts/parts-map.mjs <draft.png> <Name>-parts.json` draws the parts numbered over the draft (`<Name>-parts-map.png`). Look at it, give every part a role (`skin`, `clothes`, `object` or `open`) and the piece it belongs to, and trace again with `--labels labels.json`, a list of `{ "point": [x, y], "role": "clothes", "name": "Shirt" }` with each part's point from the parts file. Adjacent parts with the same name join into one fill, and a named piece never joins another. The bridge does this by itself with Claude when it has an Anthropic key.

The trace does **not** yet do these. Finish them by hand in Illustrator before you show the result:

1. Take out detail strokes that say nothing (§2).
2. Add the shadow shapes (§3), named `Shadow <where>`.
3. Put a coloured garment's colour on top of its white, inset on the lit side, named `Colour <garment>`.
4. Draw the ear into the hair, and the glasses' temple.
5. Add one or two white highlight strokes to the hair.
6. Stop an object's line behind the body, and close a line that the draft breaks where the chair crosses the desk.

## 6. Learning from a designer's correction

When the designer corrects a traced person by hand, that file is the answer key:

1. Run `node scripts/read-ai-parts.mjs --out <Name>-answer.json` with the corrected file open in Illustrator. It reads every layer, path, name, colour and stroke weight without changing the file.
2. Compare the answer with the trace's own `.ai` or SVG: fill names and count, stroke count per weight, new shapes and their colours, removed strokes, the frame and size.
3. Put what holds for every person in this file, and what holds only for that motif in its answer key under `answer-keys/`. Show the designer the list before writing it in.

## Checklist for a person

- [ ] Every piece is its own named fill: `Skin Head`, `Skin Hand …`, `Clothes …`, each object by its own name
- [ ] At most one coloured garment, as `Colour <garment>` on its white, inset on the lit side
- [ ] `Shadow …` ink shapes (about ten to twelve on a seated figure) where parts tuck under each other, with no outline
- [ ] Hair: one smooth ink shape, the ear set into it, one or two white highlight strokes at most
- [ ] Glasses: one frame with its temple; no eyes, no mouth
- [ ] No detail stroke that says nothing; about a quarter of strokes at 1.5 pt, the rest at 1 pt
- [ ] The same 0.3 pt Roughen on every stroke
- [ ] Seat: back and headrest as one shape, a shadow band between cushion and base
- [ ] Air between arm and body and under furniture open; one continuous ground line
- [ ] Side by side with a library person and with the nearest answer key: head not bigger, body not blockier, no less finished
