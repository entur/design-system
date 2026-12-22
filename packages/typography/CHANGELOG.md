# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [4.0.0](https://github.com/entur/design-system/compare/@entur/typography@3.3.0...@entur/typography@4.0.0) (2026-12-22)

### BREAKING CHANGES

- **typography:** The typography CSS now sits in its own cascade layer, `eds`, instead of the `core` and `components` layers. Most apps need to do nothing. If your app uses `@layer` in its own CSS, or uses Tailwind 4, add `eds` to your list of layers, and put that list at the very top of the first stylesheet your app loads, for example `@layer theme, base, eds, components, utilities;`. Without it, the typography can lose to your CSS (headings lose their size, links their underline), or its reset can override your styles. If your order line names `core` or `components` from 3.x without `eds`, the browser adds `eds` above all your layers, and the reset (modern-normalize and `* { font-weight: inherit }`) beats your layered CSS, Tailwind utilities such as `font-bold` included. It still builds, so search your CSS for `@layer` lines with `core` or `components`. See https://github.com/entur/design-system/tree/main/skills/entur-web-development/references/css-layers.md
- **typography:** `@entur/typography` 3.x and 4.x CSS on the same page, such as a host and its micro frontends, sort their layers by whichever CSS loads first, and the reset of one version beats the components of the other: `weight` on `Text` stops working, depending on the order the user visits the pages in. Upgrade the host and all its micro frontends to 4.0 together. Until they are, declare `@layer core, eds, components;` as the host's first CSS statement.
- **typography:** The main entry `@entur/typography` no longer exports the old components (`Heading1`–`Heading6`, `Paragraph`, `LeadParagraph`, `SubParagraph`, `SmallText`, `Label`, `SubLabel`, `Link`, `StrongText`, `EmphasizedText`, `CodeText`, `PreformattedText`, `Blockquote`, `BlockquoteFooter`, `UnorderedList`, `NumberedList`, `ListItem`). Import them from `@entur/typography/legacy` to keep the same look. `Label`, `Link` and the lists now give the new components from the main entry. Code that uses them without `margin`, `external`, or `as` on `Label`, still type-checks and builds, but looks different, so move those imports to `@entur/typography/legacy` too. The same goes for the types: the old components' prop types (`Heading1Props`, `ParagraphProps`, `BlockquoteProps` and the rest) are only in `@entur/typography/legacy`, and `LinkProps`, `LinkOwnProps`, `LabelProps`, `LabelOwnProps`, `ListItemProps`, `UnorderedListProps` and `NumberedListProps` from the main entry now describe the new components. Import the old types from `@entur/typography/legacy` too. `@entur/typography/beta/styles` is now empty: remove the import, `@entur/typography/styles` holds all the typography styles. The migrate-typography skill moves the imports for you in its upgrade-only mode, and checks the tools and libraries above: https://github.com/entur/design-system/tree/main/skills/migrate-typography

### Deprecations

- **typography:** `@entur/typography/legacy`, `@entur/typography/beta` and `@entur/typography/beta/styles` will be removed in 5.0.0 at the earliest. Use the new components from `@entur/typography`, one page at a time with the migrate-typography skill: https://github.com/entur/design-system/tree/main/skills/migrate-typography

### Features

- **typography:** make the new typography the main entry ([d0a8e0f](https://github.com/entur/design-system/commit/d0a8e0f7d23394e570a1319c50468b66530eef32)) ([#611](https://github.com/entur/design-system/pull/611))

  Heading, Text, Link, Label, the lists and TextContainer are now imported
  from @entur/typography. @entur/typography/styles holds the styles for both
  the new and the old components.

  Before you upgrade, check three things. `@entur/typography/legacy` is a subpath in `exports`, so TypeScript needs `moduleResolution` `bundler`, `node16` or `nodenext`, and tests need Jest 28 or newer, or Vitest. Upgrade every `@entur/*` package in the same step, so only one copy of `@entur/typography` is installed. Libraries in your app that list `@entur/typography` as a peer dependency must be on a version that imports the old components from `@entur/typography/legacy`: an older version fails to build, or renders the new `Label`, `Link` and lists without any error.

- **typography:** put the typography in its own eds cascade layer ([3c22f16](https://github.com/entur/design-system/commit/3c22f1606acbc2d768f2cd3cd1742053b65002db)) ([#612](https://github.com/entur/design-system/pull/612))

  The typography styles now sit in eds.reset, eds.base and eds.components
  instead of the generic core and components layers, so they no longer merge
  with layers of the same name in your app or in Tailwind 4. The old
  components in @entur/typography/legacy stay outside any layer and look the
  same.

# [3.3.0](https://github.com/entur/design-system/compare/@entur/typography@3.2.2...@entur/typography@3.3.0) (2026-12-11)

### Deprecations

- **typography:** The old typography components in the main entry of `@entur/typography` will be removed in 4.0.0. Import them from `@entur/typography/legacy` until you migrate, or move to `Heading` and `Text` from `@entur/typography/beta` with the migrate-typography skill.

### Features

- **typography:** add @entur/typography/legacy entry for the old components ([ee89472](https://github.com/entur/design-system/commit/ee8947252ae5bf630185aab9a6b096d727cb5c73)) ([#593](https://github.com/entur/design-system/pull/593))

  The old components (`Heading1`–`Heading6`, `Paragraph`, `Link`, `Label`, lists and the rest) can now be imported from `@entur/typography/legacy`. They are the same components as in the main entry, so nothing changes visually. Moving your imports there now makes the upgrade to 4.0 a version bump.
  The entry is resolved through the package's `exports`, so tests need Jest 28 or newer, or Vitest.

## [3.2.2](https://github.com/entur/design-system/compare/@entur/typography@3.2.1...@entur/typography@3.2.2) (2026-11-27)

### Entur Dependency Updates

- **@entur/icons:** `^10.1.2` → `^10.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1020-2026-11-27))
- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

## [3.2.1](https://github.com/entur/design-system/compare/@entur/typography@3.2.0...@entur/typography@3.2.1) (2026-11-11)

### Bug Fixes

- **typography:** keep component types working with React 19 types ([fbbc970](https://github.com/entur/design-system/commit/fbbc9706a3c0a197fef095987a97e1784d4ba401)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

# [3.2.0](https://github.com/entur/design-system/compare/@entur/typography@3.1.0...@entur/typography@3.2.0) (2026-11-02)

### Features (beta)

- **typography/beta:** add tone="subdued" to lists and list items ([00a72f3](https://github.com/entur/design-system/commit/00a72f35231deaa63f359fd8865e3fb1764187fd)) ([#530](https://github.com/entur/design-system/pull/530))

  UnorderedList, NumberedList and ListItem take tone="subdued", like Text
  and Heading, for secondary content such as help text or a completed
  step. The bullets and numbers are dimmed too. A list item follows the
  tone of its list, while a nested list sets its own colour like Text
  does, so give it tone="subdued" as well when it should be dimmed.

# [3.1.0](https://github.com/entur/design-system/compare/@entur/typography@3.0.7...@entur/typography@3.1.0) (2026-10-28)

### Features

- **typography:** add a stylesheet without base tokens ([e8531ec](https://github.com/entur/design-system/commit/e8531ecb3dfc2acfffe68ae7c1c24bbfbedd6ed9)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/typography/styles/no-base-tokens instead of @entur/typography/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

- **typography:** replace the migration script with the migrate-typography skill ([7ec132d](https://github.com/entur/design-system/commit/7ec132da9009554b71e66dfe1745c6df07973484)) ([#508](https://github.com/entur/design-system/pull/508))

  Use the `migrate-typography` skill with your AI coding agent to move to the
  new typography. It replaces the `migrate` script, which no longer ships
  with the package.

### Bug Fixes (beta)

- **typography/beta:** break long words in headings with a hyphen ([68d3c38](https://github.com/entur/design-system/commit/68d3c388c63c64d799abaa0ab9d61ad9324a563c)) ([#523](https://github.com/entur/design-system/pull/523))

  Headings on a page with a Norwegian lang now break long words, such as
  compound words, with a hyphen instead of running out of a narrow column.
  Shorter words still wrap whole.

- **typography/beta:** ease the link underline out on hover ([a66be01](https://github.com/entur/design-system/commit/a66be0145d7505e9d6d716c2bfe4bed175015516)) ([#509](https://github.com/entur/design-system/pull/509))

  The thicker line now starts fast and slows down as it reaches the end.

- **typography/beta:** forward refs and export props types ([9b2d5f6](https://github.com/entur/design-system/commit/9b2d5f6e14984eb5cee5171eed34fe81d937250f)) ([#505](https://github.com/entur/design-system/pull/505))

  `Heading`, `Text`, `Link` and the list components now pass `ref` on to the
  rendered element. Their props types (`HeadingProps`, `TextProps`, …) are
  exported from `@entur/typography/beta`. A missing base typography stylesheet
  now gives a development warning.

- **typography/beta:** give preformatted text the text colour in contrast and dark mode ([98babd1](https://github.com/entur/design-system/commit/98babd197b45930fd97b744091cf23a51d7763af)) ([#509](https://github.com/entur/design-system/pull/509))

  Preformatted text was black when it was not inside another text component.

- **typography/beta:** hyphenate only running text and keep UI text whole ([65dfa75](https://github.com/entur/design-system/commit/65dfa750649501a8427c18678ac5a7aef74ea359)) ([#509](https://github.com/entur/design-system/pull/509))

  Paragraphs, the leading text, quotes and lists break long words and hyphenate
  them. Labels, captions, the overline and other UI text keep their words
  whole again, so text cut off with an ellipsis stays on one line.

- **typography/beta:** keep the label styles on Text and Label ([a5d8e49](https://github.com/entur/design-system/commit/a5d8e49f19c01eac738664bb93b300644b3714a6)) ([#505](https://github.com/entur/design-system/pull/505))

  Label text is set with `Text variant="label"`, `Text variant="sublabel"` or
  `Label`, not with a heading.

- **typography/beta:** let a heading's size decide the space after it in TextContainer ([326bd2f](https://github.com/entur/design-system/commit/326bd2f4e09f45da848c8bb76d254102a7a8615f)) ([#505](https://github.com/entur/design-system/pull/505))

  A heading with both `variant` and `size` now gets the space after that
  belongs to its size, as it already did for its font size.

- **typography/beta:** let Link take the size of the text around it on desktop ([867777a](https://github.com/entur/design-system/commit/867777a63e513045dec002e1950c13687efe89ee)) ([#509](https://github.com/entur/design-system/pull/509))

  On wide screens `Link` was always 16px, also inside headings, captions and
  leading text. It now inherits the size and line height, so
  `<Heading as="h2"><Link href="…">…</Link></Heading>` looks like the heading.

- **typography/beta:** let size win over variant on Text and Heading ([4d958b0](https://github.com/entur/design-system/commit/4d958b0cb848509b2a3cbb6203bd742d16527da2)) ([#505](https://github.com/entur/design-system/pull/505))

  `size` now always sets the font size and line height, also when a variant
  is given. On Heading the variant keeps its other styles alongside `size`.

- **typography/beta:** make h2 the default element for Heading ([50acb52](https://github.com/entur/design-system/commit/50acb521157f08d8342c46cdc8184fb32a82cb9b)) ([#509](https://github.com/entur/design-system/pull/509))

  Heading without `as` is now an h2 with title-2, so a page doesn't get an
  extra h1 by accident. Set `as="h1"` on the page title.

- **typography/beta:** make spacing work on links and lists, and fix label and leading styles ([ba2889c](https://github.com/entur/design-system/commit/ba2889c254c8da4b34a35d4dd733df5bd9b608da)) ([#505](https://github.com/entur/design-system/pull/505))

  The `spacing` prop now works on `Link`, `UnorderedList`, `NumberedList` and
  `ListItem`. `Text size="lg"` now has a style. `weight` is `medium` or
  `bold` (600, Nationale DemiBold). Leading text gets a slightly tighter
  letter spacing.

- **typography/beta:** make Text without a variant a paragraph, or inherit inside other text ([4a4850e](https://github.com/entur/design-system/commit/4a4850ee7213d1a8b0875a0b01e7d57fdcee11de)) ([#509](https://github.com/entur/design-system/pull/509))

  Text on its own line (p, div, li …) now gets the paragraph style, so it has
  a size outside TextContainer and the tighter space before a list inside it.
  Text inside other text (span, strong, a component) inherits colour and
  weight as well as size, so it no longer turns medium inside a bold heading.

- **typography/beta:** redesign the link underline ([b6a460e](https://github.com/entur/design-system/commit/b6a460e827d3ad35c9efd27836085d6084be9342)) ([#509](https://github.com/entur/design-system/pull/509))

  Links now have a thin underline that sits clear of the text and wraps cleanly over several lines. On hover a thicker line sweeps in over it, which is turned off for users who prefer reduced motion. In forced colors mode the link keeps a regular underline.

- **typography/beta:** remove the external prop from Link ([95922e8](https://github.com/entur/design-system/commit/95922e897cd2012fc82a250bc9cb3df292a848e1)) ([#509](https://github.com/entur/design-system/pull/509))

  The external icon was read both as "another site" and as "opens in a new tab".
  Say it in the link text instead, for example "(åpnes i ny fane)".

- **typography/beta:** style code inside links and links rendered as buttons ([11f29ee](https://github.com/entur/design-system/commit/11f29ee34685befa4a4929fa7a2b1749acdd5e32)) ([#509](https://github.com/entur/design-system/pull/509))

  Code inside a link now shows the link's line and its hover, instead of a second underline. A Link with as="button" now looks like a link, with the text's font and an underline that thickens on hover, instead of the browser's button style.

### Features (beta)

- **typography/beta:** balance heading lines and avoid lone words in text ([250908d](https://github.com/entur/design-system/commit/250908d325c575899312a08559a7b00c9f70eddb)) ([#505](https://github.com/entur/design-system/pull/505))

  Headings use `text-wrap: balance` and body text `text-wrap: pretty` in
  browsers that support them.

- **typography/beta:** break long Norwegian words with a hyphen ([677d1e2](https://github.com/entur/design-system/commit/677d1e22c7a7e159b8fa0fd1c4fc27ae618c5af2)) ([#509](https://github.com/entur/design-system/pull/509))

  Text, and text from a CMS inside `TextContainer`, now hyphenates long words
  when the page sets `lang="nb"`, `"nn"` or `"no"`. Headings and text wrap a
  word that is longer than the line instead of overflowing. Code is never
  hyphenated.

- **typography/beta:** export the size types for headings and text ([17bb0e2](https://github.com/entur/design-system/commit/17bb0e2952e7acd4b4f685de1386694f9e753979)) ([#505](https://github.com/entur/design-system/pull/505))

  `TypographyHeadingSize` and `TypographyTextSize` list the sizes each component
  takes, and `TypographySize` now covers every typography size.

- **typography/beta:** give the quote variant the blockquote look ([4320d91](https://github.com/entur/design-system/commit/4320d91873a2f6a0e7c7b58c9a24f21153a0f622)) ([#505](https://github.com/entur/design-system/pull/505))

  `Text variant="quote"` renders `<blockquote>` with the left border. For a
  source, wrap it in `<figure>` with a `<figcaption>`.

- **typography/beta:** keep running text in TextContainer at a readable line length ([c6ce4df](https://github.com/entur/design-system/commit/c6ce4df3be161dbe3709e70fd042987a43dcda71)) ([#509](https://github.com/entur/design-system/pull/509))

  Paragraphs, lists and quotes in a `TextContainer` are at most about 70
  characters wide. Images, tables and components keep the full width. Set
  `max-inline-size` on an element to change it.

- **typography/beta:** name the code variants code and preformatted ([9245ba8](https://github.com/entur/design-system/commit/9245ba85318d2b03d4f1f0e5a615141e1986b73c)) ([#505](https://github.com/entur/design-system/pull/505))
- **typography/beta:** redesign code and preformatted text ([3961947](https://github.com/entur/design-system/commit/396194743428e5af137d55c5b4eaa66137d94a8d)) ([#505](https://github.com/entur/design-system/pull/505))

  Code follows the size, colour and weight of the text around it, wraps
  like text and has no border. Links keep their underline over code, and
  a high contrast outline marks it when forced colors remove the fill.
  Preformatted text gets its own padding, line height and tab size.

- **typography/beta:** redesign lists and add numbered steps ([ebefe28](https://github.com/entur/design-system/commit/ebefe2813c18828597247ea7461e726ad094860c)) ([#507](https://github.com/entur/design-system/pull/507))

  Lists now use the body text style and the text colour for markers.
  Bullets are small dots, with rings on the second level, and they stay on
  the first line at any font size. Numbers are bold and follow `start`,
  `reversed` and `type`. Items have a small gap between them.

  `NumberedList variant="steps"` shows the numbers in badges, for
  step-by-step instructions.

- **typography/beta:** render caption, overline and sublabel as paragraphs ([3171e29](https://github.com/entur/design-system/commit/3171e29b84a5145c374de22de632a8a7bd08d297)) ([#505](https://github.com/entur/design-system/pull/505))

  They are block elements now, so `spacing` works on them, and `emphasized`
  renders `<em>`. Pass `as="span"` where they sit inside a line of text.

- **typography/beta:** warn in development when global CSS overrides the typography ([56f506b](https://github.com/entur/design-system/commit/56f506be5e01c2a9b3b352a8152e1e514db28b11)) ([#509](https://github.com/entur/design-system/pull/509))

  The beta typography sits in cascade layers, so resets and element rules
  in an app such as `* { margin: 0 }` or `a { … }` win over it. In
  development, the console now names the rules it finds and links to the
  fix. Nothing runs in production.

- **typography/beta:** add Label for form field labels ([ab98c7c](https://github.com/entur/design-system/commit/ab98c7ce45cecb42a18db21af058ff226953d29d)) ([#505](https://github.com/entur/design-system/pull/505))

  `Label` renders a `<label>` with the label text style. Connect it to the
  field with `htmlFor`, or wrap the field in it.

- **typography/beta:** add maxLines to Text and Heading ([828c5e0](https://github.com/entur/design-system/commit/828c5e0f229ebd293fdb2444a4d2e23cb69345a6)) ([#509](https://github.com/entur/design-system/pull/509))

  `maxLines` cuts the text after that many lines and ends it with an ellipsis,
  for stop names, card titles and other text that must fit. Make sure the full
  text can be read somewhere else.

- **typography/beta:** add TextContainer and spacing per side on the shared scale ([2603325](https://github.com/entur/design-system/commit/2603325fc913829a4a946b8c362e386eeae716d7)) ([#505](https://github.com/entur/design-system/pull/505))

  Text components no longer have margins of their own. Wrap running text in
  `TextContainer` to get the spacing between headings, paragraphs and lists.
  Raw HTML from Markdown or a CMS gets the same rhythm, and an `hgroup` is
  spaced as one heading. `spacing` uses the same scale as `gap` in
  `@entur/layout/beta` and takes one value or `{ top, bottom }`; if both sides
  of a gap set it, the larger value wins.

- **typography/beta:** add tone="subdued" to Text and Heading ([b7d3bbf](https://github.com/entur/design-system/commit/b7d3bbf82e30928340119c282928f1cc0c51a3b7)) ([#509](https://github.com/entur/design-system/pull/509))

  Use `tone="subdued"` for secondary information such as metadata, helper text
  and descriptions. It picks the right colour in contrast and dark mode, so CSS
  that sets the subdued text colour can go.

- **typography/beta:** add trim to Text and Heading ([c2a8f7e](https://github.com/entur/design-system/commit/c2a8f7e37892c24a1401c310e600417213ab34b0)) ([#505](https://github.com/entur/design-system/pull/505))

  `trim` removes the space above the cap height and below the baseline, so
  text lines up with icons and boxes next to it. Browsers without
  `text-box` support ignore it.

### BREAKING CHANGES

- **typography:** `@entur/typography/scripts/migrate-typography.mjs` is removed.
  Use the `migrate-typography` skill instead.

### BREAKING CHANGES (beta)

- **typography/beta:** Heading without `as` renders h2 with title-2 instead of h1 with title-1, and a non-heading `as` without `variant` gets title-2.
- **typography/beta:** Text without `variant` is now body-m on its own line, and inherits colour and weight when inline.
- **typography/beta:** Link no longer takes `external` or `ariaLabelExternalIcon`, and `.eds-text--link--ext-icon` is gone.
- **typography/beta:** `Heading` no longer takes `variant="label"` or
  `variant="sublabel"`. Use `Text variant="label"`, `Text variant="sublabel"`,
  or `Label` for a form field label.
- **typography/beta:** `Text variant="label"` renders a `<p>`. Use `Label` when
  the text labels a form field.
- **typography/beta:** `Blockquote` and `BlockquoteFooter` are removed from
  `@entur/typography/beta`. Use `<Text variant="quote">` instead, inside a
  `<figure>` with a `<figcaption>` for the source. `Text variant="link"` is
  removed too; use `Link`.
- **typography/beta:** `Text` with `variant="caption"`, `"overline"` or
  `"sublabel"` renders `<p>` instead of `<span>`. Inside a `<p>` or other
  inline content, pass `as="span"` to keep valid HTML.
- **typography/beta:** `variant="code-text"` is now `variant="code"`, and
  `variant="preformatted-text"` is now `variant="preformatted"`.
- **typography/beta:** Heading, Text, Link and the lists have no margins by default.
  Wrap running text in `TextContainer`, or set `spacing` where you need space.
  The old spacing values are gone: `xs2` → `2xs`, `sm` → `s`, `md` → `m`,
  `lg` → `xl`, `xl` → `3xl`, and `md-top` → `{ top: 'm' }`. `lg` and `xl` still
  exist but are smaller now, so check every use of them.
- **typography/beta:** `Text` no longer accepts `size="2xl"`, which never had a
  style. `weight` only accepts `medium` and `bold`: replace `regular`, `400`
  and `500` with `medium`, and `semibold`, `600` and `700` with `bold`. The
  `label` variant is now 16/20px instead of 20/24px, so check layouts that
  line labels up with other text.

## [3.0.7](https://github.com/entur/design-system/compare/@entur/typography@3.0.6...@entur/typography@3.0.7) (2026-09-18)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))

## [3.0.6](https://github.com/entur/design-system/compare/@entur/typography@3.0.5...@entur/typography@3.0.6) (2026-09-16)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [3.0.5](https://github.com/entur/design-system/compare/@entur/typography@3.0.4...@entur/typography@3.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [3.0.4](https://github.com/entur/design-system/compare/@entur/typography@3.0.3...@entur/typography@3.0.4) (2026-08-28)

### Bug Fixes

- **typography:** round the focus ring on links ([abbcaa4](https://github.com/entur/design-system/commit/abbcaa4f91344bf21369e6717a0a0f354c735e63)) ([#466](https://github.com/entur/design-system/pull/466))

  CSS outline follows an element's own border-radius, so links —
  which never had one — got a square keyboard-focus ring while
  buttons and other interactive elements, which do set a
  border-radius, got a rounded one.

  Added border-radius scoped to :focus-visible on both dagens and
  beta Link, so only the focus ring is affected and the resting-state
  underline (a background-image, which border-radius would otherwise
  clip at its corners) stays untouched. The underline stays visible
  while focused too, which can still clip slightly at its very ends
  against the rounded corners — accepted trade-off, keeping the
  underline visible during focus matters more than eliminating that.

  Beta's declaration stays inside its existing @layer
  components.primitives block, same as the rest of the component.

## [3.0.3](https://github.com/entur/design-system/compare/@entur/typography@3.0.2...@entur/typography@3.0.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))

## [3.0.2](https://github.com/entur/design-system/compare/@entur/typography@3.0.1...@entur/typography@3.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [3.0.1](https://github.com/entur/design-system/compare/@entur/typography@3.0.0...@entur/typography@3.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [3.0.0](https://github.com/entur/design-system/compare/@entur/typography@2.1.12...@entur/typography@3.0.0) (2026-07-30)

### Bug Fixes

- **typography:** remove React.FC in favor of typed function parameters ([aaa3979](https://github.com/entur/design-system/commit/aaa39795bed3c20e735302d0a9446622d40d46c0)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **typography:** require React 18 as minimum peer dependency ([26662ac](https://github.com/entur/design-system/commit/26662ac433a4b85e843dec2d5d29e14d4016cfe0)) ([#276](https://github.com/entur/design-system/pull/276))
- **typography:** tighten exports field and remove dist/\* wildcard ([51cbed1](https://github.com/entur/design-system/commit/51cbed12c4f3f83be8fb1a5f83dc49d7b2fb5ac4)) ([#276](https://github.com/entur/design-system/pull/276))

  Replaces ./dist/\* wildcard with explicit ./dist/styles.css entry.
  Consumers no longer need bundler aliases for ESM resolution.

### BREAKING CHANGES

- **typography:** undocumented deep imports into dist/ may break.
- **typography:** require React 18 as minimum peer dependency

## [2.1.12](https://github.com/entur/design-system/compare/@entur/typography@2.1.11...@entur/typography@2.1.12) (2026-07-03)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [2.1.11](https://github.com/entur/design-system/compare/@entur/typography@2.1.9...@entur/typography@2.1.11) (2026-06-22)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [2.1.10](https://github.com/entur/design-system/compare/@entur/typography@2.1.9...@entur/typography@2.1.10) (2026-06-08)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))

## [2.1.9](https://github.com/entur/design-system/compare/@entur/typography@2.1.8...@entur/typography@2.1.9) (2026-06-08)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))

## [2.1.8](https://github.com/entur/design-system/compare/@entur/typography@2.1.6...@entur/typography@2.1.8) (2026-06-05)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [2.1.7](https://github.com/entur/design-system/compare/@entur/typography@2.1.6...@entur/typography@2.1.7) (2026-05-13)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.4` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [2.1.5](https://github.com/entur/design-system/compare/@entur/typography@2.1.4...@entur/typography@2.1.5) (2026-03-16)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [2.1.4](https://github.com/entur/design-system/compare/@entur/typography@2.1.3...@entur/typography@2.1.4) (2026-02-20)

### Bug Fixes

- **typography:** upgrade glob to v13 to resolve critical @isaacs/brace-expansion vulnerability ([08abdbc](https://github.com/entur/design-system/commit/08abdbc43255a1630688d0559b173d7d17da2486)) ([#255](https://github.com/entur/design-system/pull/255))

  glob@11 pulled in minimatch@10.1.1 → @isaacs/brace-expansion@5.0.0 which
  has a critical vulnerability. glob@13 uses minimatch@10.2.1 → brace-expansion@5.0.2
  which resolves it. The programmatic API used by the migration script is unchanged.

## [2.1.3](https://github.com/entur/design-system/compare/@entur/typography@2.1.2...@entur/typography@2.1.3) (2026-01-28)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [2.1.2](https://github.com/entur/design-system/compare/@entur/typography@2.1.1...@entur/typography@2.1.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/typography@2.0.4...@entur/typography@3.0.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

### \[BETA\] BREAKING CHANGES (beta)

- **typography/beta:** You must now add "@import '@entur/typography/beta/styles'" in you styles entry to
  get styling

- **typography/beta:** Attribute name change breaks existing implementations

- **typography/beta:** Specificity for classes have changes. Also, if your users use outdated browsers,
  you should apply a polyfill for css layers.

### \[BETA\] Bug Fixes (beta)

- **typography/beta:** change attribute view-mode to data-view-mode ([31a3531](https://github.com/entur/design-system/commit/31a35314456f90647cedefa0c6d02745b546c38e)) ([#188](https://github.com/entur/design-system/pull/188))

  This is done to comply with html standardsfor custom sttributes.

- **typography/beta:** change to correct variables for label, subparagraph, title-1 ([973f35f](https://github.com/entur/design-system/commit/973f35fda0890ab8f3beae3a80cfcdd8146fbf6a)) ([#188](https://github.com/entur/design-system/pull/188))

### \[BETA\] Features (beta)

- **typography/beta:** change from dynamic css import to main entry styles file ([4fe9374](https://github.com/entur/design-system/commit/4fe9374367d533cb6a76f368984083c163aac327)) ([#188](https://github.com/entur/design-system/pull/188))

  This is based on dynamic imports not providing enough value to outweigh its downsides

- **typography/beta:** update typography beta tokens ([65c82b7](https://github.com/entur/design-system/commit/65c82b7f6e4fb07283dfd871f959b174ffe2d6b1)) ([#188](https://github.com/entur/design-system/pull/188))

- **typography/beta:** update typography variables ([bf90ebf](https://github.com/entur/design-system/commit/bf90ebf80656ee9e9725e2dd2bbb1675941813b3)) ([#188](https://github.com/entur/design-system/pull/188))

- **typography/beta:** use css layers and :where to reduce specificity ([c66e58f](https://github.com/entur/design-system/commit/c66e58f39c8944ab530ec307a40d65411f28aebd)) ([#188](https://github.com/entur/design-system/pull/188))

  This change makes styling behaviour for typography more predictable

## [2.0.4](https://github.com/entur/design-system/compare/@entur/typography@2.0.3...@entur/typography@2.0.4) (2025-11-24)

### Bug Fixes

- remove unneccesary vendor prefixes from source scss files ([14fe64e](https://github.com/entur/design-system/commit/14fe64eac51ae7756ea096cdc2c3b1e8bc1cb921)) ([#146](https://github.com/entur/design-system/pull/146))

  Vendor prefixas are now added via PostCSS instead

### Bug Fixes (beta)

- **typography/beta:** remove "bin" from package.json ([c385cf1](https://github.com/entur/design-system/commit/c385cf1dcb9e550aa2f95e59d1126d8f6491bea7)) ([#178](https://github.com/entur/design-system/pull/178))

  This binary is not needed. Use script "migrate" instead.

## [2.0.3](https://github.com/entur/design-system/compare/@entur/typography@2.0.2...@entur/typography@2.0.3) (2025-10-20)

### Entur Dependency Updates

- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))

## [2.0.2](https://github.com/entur/design-system/compare/@entur/typography@2.0.1...@entur/typography@2.0.2) (2025-10-17)

### Bug Fixes

- **typography beta:** fix contrast colorvariables ([ce0340a](https://github.com/entur/design-system/commit/ce0340a519c32a5fab4f1c2ac3357105af812287)) ([#161](https://github.com/entur/design-system/pull/161))
- **typography beta:** fix incorrect file ending for migration script via bin ([ef2f340](https://github.com/entur/design-system/commit/ef2f3408fdb1769a9292ef21224391668c916a30))
- **typography beta:** fix typography beta variablebugs ([8848847](https://github.com/entur/design-system/commit/884884773f24b95ed09095e207cf2d25e913892f)) ([#161](https://github.com/entur/design-system/pull/161))
- **typography beta:** migration script incorrectly migrates self closing tags without props ([cfc4199](https://github.com/entur/design-system/commit/cfc41998d9c7e48928574e4ae2be02de5c525c14))
- **typography-beta:** add default top spacing on heading if its not first ([9565e7f](https://github.com/entur/design-system/commit/9565e7ffce62de1403b7a158b28b3aa3fb93a73d)) ([#161](https://github.com/entur/design-system/pull/161))

## [2.0.1](https://github.com/entur/design-system/compare/@entur/typography@2.0.0...@entur/typography@2.0.1) (2025-09-30)

### Bug Fixes

- **typography beta:** change migration script to explicitly be esm with .mjs file ending ([dd24f38](https://github.com/entur/design-system/commit/dd24f38ba7410e5574c9cb2a52c21db7a78b64ea)) ([#157](https://github.com/entur/design-system/pull/157))
- **typography beta:** remove medium weight as default in text component ([e37adb1](https://github.com/entur/design-system/commit/e37adb173664232fa422edbb2241955af469158a)) ([#154](https://github.com/entur/design-system/pull/154))
- **typography:** remove type module from package.json ([44e27d3](https://github.com/entur/design-system/commit/44e27d3a23dfbba7f4189b5e7f4041cc8eb8904c)) ([#157](https://github.com/entur/design-system/pull/157))

  This is done to fix incorrect module resolution for cjs.js files where it is read as esm.

# [2.0.0](https://github.com/entur/design-system/compare/@entur/typography@1.9.14...@entur/typography@2.0.0) (2025-09-24)

### Bug Fixes

- **typography beta:** replace display-mode names ([e5f0deb](https://github.com/entur/design-system/commit/e5f0deb77c72bb9bd453c6aebf0c1113fc1e31b7)) ([#149](https://github.com/entur/design-system/pull/149))
- **typography-beta:** add new styles in new betastructure ([640d462](https://github.com/entur/design-system/commit/640d4623aa0ce4337489836b2868654a84becbdf)) ([#120](https://github.com/entur/design-system/pull/120))

### Code Refactoring

- **typography:** use modern exports and restructure beta build output ([46b365c](https://github.com/entur/design-system/commit/46b365cfffed531bea7d36e7be138dc5445f050c)) ([#120](https://github.com/entur/design-system/pull/120))

  New beta components are available under @entur/typography/beta.

### Features

- **typography beta:** add migration script ([114601d](https://github.com/entur/design-system/commit/114601d592491cacb2fdb88745a07f054f54223f)) ([#120](https://github.com/entur/design-system/pull/120))

  See linje.entur.no/komponenter/ressurser/typography-migration

- **typography beta:** add new Heading component ([11890a9](https://github.com/entur/design-system/commit/11890a9344271bc391343af105f7c79659a6fef9)) ([#120](https://github.com/entur/design-system/pull/120))

  Beta version with new API and improvements. See
  linje.entur.no/komponenter/ressurser/typography-beta

- **typography beta:** add new special typography components ([8579d0b](https://github.com/entur/design-system/commit/8579d0be41026763cbfc4c19f3afa5b5f780b708)) ([#120](https://github.com/entur/design-system/pull/120))

  Adds blockquote, link, list item, numbered list and unordered list. See
  linje.entur.no/komponenter/ressurser/typography-beta

- **typography beta:** add new Text component ([dc859c0](https://github.com/entur/design-system/commit/dc859c090036bcb6df64b1874aa1954b6e6c8dd7)) ([#120](https://github.com/entur/design-system/pull/120))

  Beta version with new API and improvements. See linje.entur.no/komponenter/ressurser/typography-beta

- **typography beta:** automatically load needed css in js files ([7f2cc06](https://github.com/entur/design-system/commit/7f2cc06a0fd88fafcfd6ccb2ddfac69eb204e493)) ([#120](https://github.com/entur/design-system/pull/120))

  Experimental feature since it assumes our consumers can load css via JS

- **typography:** replace normalize.scss with modern-normalize.css ([c84d804](https://github.com/entur/design-system/commit/c84d804d836035be96dd31d9dcd3b2fbeff188ef)) ([#120](https://github.com/entur/design-system/pull/120))

### BREAKING CHANGES

- **typography:** This change aims to avoid breaking changes, but due to major changes to
  the build process, breaking changes should be expected.

## [1.9.13](https://github.com/entur/design-system/compare/@entur/typography@1.9.12...@entur/typography@1.9.13) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [1.9.12](https://github.com/entur/design-system/compare/@entur/typography@1.9.11...@entur/typography@1.9.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))

## [1.9.11](https://github.com/entur/design-system/compare/@entur/typography@1.9.10...@entur/typography@1.9.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))

## [1.9.10](https://github.com/entur/design-system/compare/@entur/typography@1.9.10-beta.0...@entur/typography@1.9.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))

## [1.9.10-beta.0](https://github.com/entur/design-system/compare/@entur/typography@1.9.9...@entur/typography@1.9.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))

## [1.9.9](https://github.com/entur/design-system/compare/@entur/typography@1.9.8...@entur/typography@1.9.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [1.9.8](https://github.com/entur/design-system/compare/@entur/typography@1.9.7...@entur/typography@1.9.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))

## [1.9.7](https://github.com/entur/design-system/compare/@entur/typography@1.9.6...@entur/typography@1.9.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))

## [1.9.6](https://github.com/entur/design-system/compare/@entur/typography@1.9.5...@entur/typography@1.9.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))

## [1.9.5](https://github.com/entur/design-system/compare/@entur/typography@1.9.4...@entur/typography@1.9.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))

## [1.9.4](https://github.com/entur/design-system/compare/@entur/typography@1.9.3...@entur/typography@1.9.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [1.9.3](https://github.com/entur/design-system/compare/@entur/typography@1.9.2...@entur/typography@1.9.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [1.9.2](https://github.com/entur/design-system/compare/@entur/typography@1.9.1...@entur/typography@1.9.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))

## [1.9.1](https://github.com/entur/design-system/compare/@entur/typography@1.9.0...@entur/typography@1.9.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

# [1.9.0](https://github.com/entur/design-system/compare/@entur/typography@1.8.51...@entur/typography@1.9.0) (2025-01-24)

### Features

- **typography:** replace focus with focus-visible ([eee2547](https://github.com/entur/design-system/commit/eee2547fb155a4e4e9b12a869df607cd33ff91fa)) ([#41](https://github.com/entur/design-system/pull/41))

## [1.8.51](https://github.com/entur/design-system/compare/@entur/typography@1.8.50...@entur/typography@1.8.51) (2025-01-15)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [1.8.50](https://github.com/entur/design-system/compare/@entur/typography@1.8.50-RC.0...@entur/typography@1.8.50) (2025-01-14)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [1.8.50-RC.0](https://github.com/entur/design-system/compare/@entur/typography@1.8.49...@entur/typography@1.8.50-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [1.8.49](https://github.com/entur/design-system/compare/@entur/typography@1.8.48...@entur/typography@1.8.49) (2024-11-20)

**Note:** Version bump only for package @entur/typography

## [1.8.48](https://github.com/entur/design-system/compare/@entur/typography@1.8.47...@entur/typography@1.8.48) (2024-11-12)

**Note:** Version bump only for package @entur/typography

## [1.8.47](https://github.com/entur/design-system/compare/@entur/typography@1.8.46...@entur/typography@1.8.47) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [1.8.46](https://github.com/entur/design-system/compare/@entur/typography@1.8.45...@entur/typography@1.8.46) (2024-10-03)

**Note:** Version bump only for package @entur/typography

## [1.8.45](https://github.com/entur/design-system/compare/@entur/typography@1.8.44...@entur/typography@1.8.45) (2024-09-19)

**Note:** Version bump only for package @entur/typography

## [1.8.44](https://github.com/entur/design-system/compare/@entur/typography@1.8.43...@entur/typography@1.8.44) (2024-09-10)

**Note:** Version bump only for package @entur/typography

## [1.8.43](https://github.com/entur/design-system/compare/@entur/typography@1.8.42...@entur/typography@1.8.43) (2024-08-28)

**Note:** Version bump only for package @entur/typography

## [1.8.42](https://github.com/entur/design-system/compare/@entur/typography@1.8.41...@entur/typography@1.8.42) (2024-08-12)

**Note:** Version bump only for package @entur/typography

## [1.8.41](https://github.com/entur/design-system/compare/@entur/typography@1.8.40...@entur/typography@1.8.41) (2024-07-11)

**Note:** Version bump only for package @entur/typography

## [1.8.40](https://github.com/entur/design-system/compare/@entur/typography@1.8.39...@entur/typography@1.8.40) (2024-07-11)

**Note:** Version bump only for package @entur/typography

## [1.8.39](https://github.com/entur/design-system/compare/@entur/typography@1.8.38...@entur/typography@1.8.39) (2024-06-11)

**Note:** Version bump only for package @entur/typography

## [1.8.38](https://github.com/entur/design-system/compare/@entur/typography@1.8.37...@entur/typography@1.8.38) (2024-05-29)

**Note:** Version bump only for package @entur/typography

## [1.8.37](https://github.com/entur/design-system/compare/@entur/typography@1.8.36...@entur/typography@1.8.37) (2024-05-21)

**Note:** Version bump only for package @entur/typography

## [1.8.36](https://github.com/entur/design-system/compare/@entur/typography@1.8.35...@entur/typography@1.8.36) (2024-05-13)

**Note:** Version bump only for package @entur/typography

## [1.8.35](https://github.com/entur/design-system/compare/@entur/typography@1.8.34...@entur/typography@1.8.35) (2024-05-07)

**Note:** Version bump only for package @entur/typography

## [1.8.34](https://github.com/entur/design-system/compare/@entur/typography@1.8.33...@entur/typography@1.8.34) (2024-04-24)

**Note:** Version bump only for package @entur/typography

## [1.8.33](https://github.com/entur/design-system/compare/@entur/typography@1.8.32...@entur/typography@1.8.33) (2024-04-22)

**Note:** Version bump only for package @entur/typography

## [1.8.32](https://github.com/entur/design-system/compare/@entur/typography@1.8.31...@entur/typography@1.8.32) (2024-04-18)

**Note:** Version bump only for package @entur/typography

## [1.8.31](https://github.com/entur/design-system/compare/@entur/typography@1.8.30...@entur/typography@1.8.31) (2024-04-18)

**Note:** Version bump only for package @entur/typography

## [1.8.30](https://github.com/entur/design-system/compare/@entur/typography@1.8.29...@entur/typography@1.8.30) (2024-04-12)

**Note:** Version bump only for package @entur/typography

## [1.8.29](https://github.com/entur/design-system/compare/@entur/typography@1.8.28...@entur/typography@1.8.29) (2024-04-11)

**Note:** Version bump only for package @entur/typography

## [1.8.28](https://github.com/entur/design-system/compare/@entur/typography@1.8.27...@entur/typography@1.8.28) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [1.8.27](https://github.com/entur/design-system/compare/@entur/typography@1.8.26...@entur/typography@1.8.27) (2024-03-27)

**Note:** Version bump only for package @entur/typography

## [1.8.26](https://github.com/entur/design-system/compare/@entur/typography@1.8.25...@entur/typography@1.8.26) (2024-03-25)

### Bug Fixes

- **typography:** fix text colors being overriden by user agent stylesheet ([98bfd14](https://github.com/entur/design-system/commits/98bfd14ebda51e99eff20774f8c69e97d7eee8d0))

## [1.8.25](https://github.com/entur/design-system/compare/@entur/typography@1.8.24...@entur/typography@1.8.25) (2024-03-21)

**Note:** Version bump only for package @entur/typography

## [1.8.24](https://github.com/entur/design-system/compare/@entur/typography@1.8.23...@entur/typography@1.8.24) (2024-03-06)

**Note:** Version bump only for package @entur/typography

## [1.8.23](https://github.com/entur/design-system/compare/@entur/typography@1.8.22...@entur/typography@1.8.23) (2024-02-12)

**Note:** Version bump only for package @entur/typography

## [1.8.22](https://github.com/entur/design-system/compare/@entur/typography@1.8.21...@entur/typography@1.8.22) (2024-02-01)

**Note:** Version bump only for package @entur/typography

## [1.8.21](https://github.com/entur/design-system/compare/@entur/typography@1.8.20...@entur/typography@1.8.21) (2024-01-24)

**Note:** Version bump only for package @entur/typography

## [1.8.20](https://github.com/entur/design-system/compare/@entur/typography@1.8.19...@entur/typography@1.8.20) (2023-12-22)

**Note:** Version bump only for package @entur/typography

## [1.8.19](https://github.com/entur/design-system/compare/@entur/typography@1.8.18...@entur/typography@1.8.19) (2023-12-18)

**Note:** Version bump only for package @entur/typography

## [1.8.18](https://github.com/entur/design-system/compare/@entur/typography@1.8.17...@entur/typography@1.8.18) (2023-12-11)

**Note:** Version bump only for package @entur/typography

## [1.8.16](https://github.com/entur/design-system/compare/@entur/typography@1.8.15...@entur/typography@1.8.16) (2023-10-30)

**Note:** Version bump only for package @entur/typography

## [1.8.15](https://github.com/entur/design-system/compare/@entur/typography@1.8.14...@entur/typography@1.8.15) (2023-10-23)

**Note:** Version bump only for package @entur/typography

## [1.8.14](https://github.com/entur/design-system/compare/@entur/typography@1.8.13...@entur/typography@1.8.14) (2023-10-11)

**Note:** Version bump only for package @entur/typography

## [1.8.13](https://github.com/entur/design-system/compare/@entur/typography@1.8.12...@entur/typography@1.8.13) (2023-10-11)

**Note:** Version bump only for package @entur/typography

## [1.8.12](https://github.com/entur/design-system/compare/@entur/typography@1.8.11...@entur/typography@1.8.12) (2023-10-06)

**Note:** Version bump only for package @entur/typography

## [1.8.11](https://github.com/entur/design-system/compare/@entur/typography@1.8.10...@entur/typography@1.8.11) (2023-10-06)

**Note:** Version bump only for package @entur/typography

## [1.8.10](https://github.com/entur/design-system/compare/@entur/typography@1.8.8...@entur/typography@1.8.10) (2023-09-25)

**Note:** Version bump only for package @entur/typography

## [1.8.9](https://github.com/entur/design-system/compare/@entur/typography@1.8.8...@entur/typography@1.8.9) (2023-09-25)

**Note:** Version bump only for package @entur/typography

## [1.8.8](https://github.com/entur/design-system/compare/@entur/typography@1.8.7...@entur/typography@1.8.8) (2023-09-08)

**Note:** Version bump only for package @entur/typography

## [1.8.7](https://github.com/entur/design-system/compare/@entur/typography@1.8.4...@entur/typography@1.8.7) (2023-08-28)

**Note:** Version bump only for package @entur/typography

## [1.8.5](https://github.com/entur/design-system/compare/@entur/typography@1.8.4...@entur/typography@1.8.5) (2023-08-10)

**Note:** Version bump only for package @entur/typography

## [1.8.4](https://github.com/entur/design-system/compare/@entur/typography@1.8.3...@entur/typography@1.8.4) (2023-08-09)

**Note:** Version bump only for package @entur/typography

## [1.8.3](https://github.com/entur/design-system/compare/@entur/typography@1.8.2...@entur/typography@1.8.3) (2023-07-19)

**Note:** Version bump only for package @entur/typography

## [1.8.2](https://github.com/entur/design-system/compare/@entur/typography@1.8.1...@entur/typography@1.8.2) (2023-07-19)

**Note:** Version bump only for package @entur/typography

## [1.8.1](https://github.com/entur/design-system/compare/@entur/typography@1.8.0...@entur/typography@1.8.1) (2023-07-18)

**Note:** Version bump only for package @entur/typography

# [1.8.0](https://github.com/entur/design-system/compare/@entur/typography@1.7.17...@entur/typography@1.8.0) (2023-05-11)

### Features

- **link:** add prop for indicating when a link is to an external site ([02f375e](https://github.com/entur/design-system/commits/02f375e853af8a312bb2039b5bea36b15cf9a34d))

## [1.7.17](https://github.com/entur/design-system/compare/@entur/typography@1.7.16...@entur/typography@1.7.17) (2023-04-21)

**Note:** Version bump only for package @entur/typography

## [1.7.16](https://github.com/entur/design-system/compare/@entur/typography@1.7.13...@entur/typography@1.7.16) (2023-04-13)

**Note:** Version bump only for package @entur/typography

## [1.7.15](https://github.com/entur/design-system/compare/@entur/typography@1.7.13...@entur/typography@1.7.15) (2023-04-05)

**Note:** Version bump only for package @entur/typography

## [1.7.14](https://github.com/entur/design-system/compare/@entur/typography@1.7.13...@entur/typography@1.7.14) (2023-04-04)

**Note:** Version bump only for package @entur/typography

## [1.7.13](https://github.com/entur/design-system/compare/@entur/typography@1.7.12...@entur/typography@1.7.13) (2023-03-27)

**Note:** Version bump only for package @entur/typography

## [1.7.12](https://github.com/entur/design-system/compare/@entur/typography@1.7.11...@entur/typography@1.7.12) (2023-03-13)

**Note:** Version bump only for package @entur/typography

## [1.7.11](https://github.com/entur/design-system/compare/@entur/typography@1.7.10...@entur/typography@1.7.11) (2023-03-03)

### Bug Fixes

- **typography:** fix blockquote styling not being applied ([396f876](https://github.com/entur/design-system/commits/396f8768536e4de500404a92d52bf40be255921a))

## [1.7.10](https://github.com/entur/design-system/compare/@entur/typography@1.7.6...@entur/typography@1.7.10) (2023-02-17)

**Note:** Version bump only for package @entur/typography

## [1.7.9](https://github.com/entur/design-system/compare/@entur/typography@1.7.6...@entur/typography@1.7.9) (2023-02-15)

**Note:** Version bump only for package @entur/typography

## [1.7.8](https://github.com/entur/design-system/compare/@entur/typography@1.7.6...@entur/typography@1.7.8) (2023-02-15)

**Note:** Version bump only for package @entur/typography

## [1.7.7](https://github.com/entur/design-system/compare/@entur/typography@1.7.6...@entur/typography@1.7.7) (2023-02-09)

**Note:** Version bump only for package @entur/typography

## [1.7.6](https://github.com/entur/design-system/compare/@entur/typography@1.7.5...@entur/typography@1.7.6) (2023-02-02)

**Note:** Version bump only for package @entur/typography

## [1.7.4](https://github.com/entur/design-system/compare/@entur/typography@1.7.3...@entur/typography@1.7.4) (2023-01-19)

### Performance Improvements

- **packages:** remove all referenves to react-polymorphic-types npm-package ([e47a304](https://github.com/entur/design-system/commits/e47a304d87eb77adae5dd002e89f03026c7eadce))

## [1.7.3](https://github.com/entur/design-system/compare/@entur/typography@1.7.0...@entur/typography@1.7.3) (2022-12-09)

**Note:** Version bump only for package @entur/typography

## [1.7.2](https://github.com/entur/design-system/compare/@entur/typography@1.7.1...@entur/typography@1.7.2) (2022-11-24)

**Note:** Version bump only for package @entur/typography

## [1.7.1](https://github.com/entur/design-system/compare/@entur/typography@1.7.0...@entur/typography@1.7.1) (2022-10-31)

**Note:** Version bump only for package @entur/typography

## [1.6.17](https://github.com/entur/design-system/compare/@entur/typography@1.6.16...@entur/typography@1.6.17) (2022-08-31)

**Note:** Version bump only for package @entur/typography

## [1.6.16](https://github.com/entur/design-system/compare/@entur/typography@1.6.15...@entur/typography@1.6.16) (2022-08-24)

**Note:** Version bump only for package @entur/typography

## [1.6.15](https://github.com/entur/design-system/compare/@entur/typography@1.6.14...@entur/typography@1.6.15) (2022-08-09)

**Note:** Version bump only for package @entur/typography

## [1.6.14](https://github.com/entur/design-system/compare/@entur/typography@1.6.13...@entur/typography@1.6.14) (2022-06-02)

**Note:** Version bump only for package @entur/typography

## [1.6.13](https://github.com/entur/design-system/compare/@entur/typography@1.6.12...@entur/typography@1.6.13) (2022-05-13)

### Bug Fixes

- **text elements:** fix margin prop values being overwritten be default value for margin on all text ([ce7b980](https://github.com/entur/design-system/commits/ce7b980a0bb874dbcaa46c9ceb0cfdb7b5ef8f5a))

## [1.6.12](https://github.com/entur/design-system/compare/@entur/typography@1.6.11...@entur/typography@1.6.12) (2022-04-27)

**Note:** Version bump only for package @entur/typography

## [1.6.11](https://github.com/entur/design-system/compare/@entur/typography@1.6.10...@entur/typography@1.6.11) (2022-02-09)

**Note:** Version bump only for package @entur/typography

## [1.6.10](https://github.com/entur/design-system/compare/@entur/typography@1.6.9...@entur/typography@1.6.10) (2021-11-17)

**Note:** Version bump only for package @entur/typography

## [1.6.9](https://github.com/entur/design-system/compare/@entur/typography@1.6.8...@entur/typography@1.6.9) (2021-09-23)

**Note:** Version bump only for package @entur/typography

## [1.6.8](https://github.com/entur/design-system/compare/@entur/typography@1.6.7...@entur/typography@1.6.8) (2021-09-07)

### Bug Fixes

- fix lint warnings and improve typings ([cc3d14c](https://github.com/entur/design-system/commits/cc3d14c279d3cf82361ab49d04be5d0dd53675ed))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [1.6.7](https://github.com/entur/design-system/compare/@entur/typography@1.6.6...@entur/typography@1.6.7) (2021-06-25)

### Bug Fixes

- update dependencies ([8c7faed](https://github.com/entur/design-system/commits/8c7faedd80b03e66b2946fcd7c504b582dd5e099))

## [1.6.6](https://github.com/entur/design-system/compare/@entur/typography@1.6.5...@entur/typography@1.6.6) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [1.6.5](https://github.com/entur/design-system/compare/@entur/typography@1.6.4...@entur/typography@1.6.5) (2021-03-02)

### Bug Fixes

- updated styling for preformatted and code text ([e4db06b](https://github.com/entur/design-system/commits/e4db06b135d90e5f337d252edc4654db8bb9565e))

## [1.6.4](https://github.com/entur/design-system/compare/@entur/typography@1.6.3...@entur/typography@1.6.4) (2021-02-17)

### Bug Fixes

- **polymorphism:** update polymorphism dependency ([dc4c31d](https://github.com/entur/design-system/commits/dc4c31d8e891a46c1f0c1fbd0a6a026c1638accc))
- update to improved polymorphism dependency ([d7d4bbe](https://github.com/entur/design-system/commits/d7d4bbe471a526cbdd3c9829ebb54bbcc850aae8))

## [1.6.3](https://github.com/entur/design-system/compare/@entur/typography@1.6.2...@entur/typography@1.6.3) (2021-01-20)

**Note:** Version bump only for package @entur/typography

## [1.6.2](https://github.com/entur/design-system/compare/@entur/typography@1.6.1...@entur/typography@1.6.2) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

## [1.6.1](https://github.com/entur/design-system/compare/@entur/typography@1.6.0...@entur/typography@1.6.1) (2021-01-05)

### Bug Fixes

- **heading 3-5:** fix wrong html element for headings ([905d947](https://github.com/entur/design-system/commits/905d9474dc19edea4f83cd3d5b02c1e02693c1ae))

# [1.6.0](https://github.com/entur/design-system/compare/@entur/typography@1.5.0...@entur/typography@1.6.0) (2020-12-04)

### Features

- **typography:** add support for polymorphic component typings ([12f52e9](https://github.com/entur/design-system/commits/12f52e937bc02d8cf9566162df96bec739c1b724))

# [1.5.0](https://github.com/entur/design-system/compare/@entur/typography@1.4.1...@entur/typography@1.5.0) (2020-10-23)

### Features

- **numbered list:** support prop \`type\` found on html-ol elements ([173eaa0](https://github.com/entur/design-system/commits/173eaa020f204bfb35954b90ec577a3e203a2073))

## [1.4.1](https://github.com/entur/design-system/compare/@entur/typography@1.4.0...@entur/typography@1.4.1) (2020-10-09)

### Bug Fixes

- **unordered list:** add new list item styling ([f12383f](https://github.com/entur/design-system/commits/f12383fb2835e2089517476efa6b5f36f0932ebe))

# [1.4.0](https://github.com/entur/design-system/compare/@entur/typography@1.3.0...@entur/typography@1.4.0) (2020-09-14)

### Features

- **typography:** add margin prop for all typography components ([0d78a21](https://github.com/entur/design-system/commits/0d78a216e09bab2b2802dfd8a6023c1ef73cbedf))

# [1.3.0](https://github.com/entur/design-system/compare/@entur/typography@1.2.3...@entur/typography@1.3.0) (2020-09-02)

### Features

- **heading4 to 6:** increase font size on heading 4 to 6 ([a84479c](https://github.com/entur/design-system/commits/a84479c849ac0458a3cc26b4460e871f6df532fa))

## [1.2.3](https://github.com/entur/design-system/compare/@entur/typography@1.2.2...@entur/typography@1.2.3) (2020-08-19)

### Bug Fixes

- **numbered list:** new styling for numbered lists ([0011f35](https://github.com/entur/design-system/commits/0011f355039f6e1562eec2bf4a91979fb9482ca2))

## [1.2.2](https://github.com/entur/design-system/compare/@entur/typography@1.2.1...@entur/typography@1.2.2) (2020-08-11)

**Note:** Version bump only for package @entur/typography

## [1.2.1](https://github.com/entur/design-system/compare/@entur/typography@1.2.0...@entur/typography@1.2.1) (2020-07-03)

**Note:** Version bump only for package @entur/typography

# [1.2.0](https://github.com/entur/design-system/compare/@entur/typography@1.1.8...@entur/typography@1.2.0) (2020-06-17)

### Bug Fixes

- fix styling of link underline ([76a29d9](https://github.com/entur/design-system/commits/76a29d92ee9099aba7457a8f845b254434d01ad5))

### Features

- add blockquote and blockquote footer component ([b0c4b10](https://github.com/entur/design-system/commits/b0c4b1097c6ed6911f5d0d1a82dbba1de21e4c0c))

## [1.1.8](https://github.com/entur/design-system/compare/@entur/typography@1.1.7...@entur/typography@1.1.8) (2020-05-27)

**Note:** Version bump only for package @entur/typography

## [1.1.7](https://github.com/entur/design-system/compare/@entur/typography@1.1.6...@entur/typography@1.1.7) (2020-05-26)

### Bug Fixes

- fix timing for link underline animation ([c8c3df5](https://github.com/entur/design-system/commits/c8c3df57553e77898b3935ccb42bc22c36a6b0d1))

## [1.1.6](https://github.com/entur/design-system/compare/@entur/typography@1.1.5...@entur/typography@1.1.6) (2020-05-20)

### Bug Fixes

- fix underline bug for link ([634950e](https://github.com/entur/design-system/commits/634950e4879c3623e5a92a6c3fa4b5fb2250226f))

## [1.1.5](https://github.com/entur/design-system/compare/@entur/typography@1.1.4...@entur/typography@1.1.5) (2020-04-27)

### Bug Fixes

- restyle link underline, with hover animation ([4f103c3](https://github.com/entur/design-system/commits/4f103c3a78a0913cd0c22f4a3c1c76173fd9e16d))

## [1.1.4](https://github.com/entur/design-system/compare/@entur/typography@1.1.3...@entur/typography@1.1.4) (2020-04-23)

### Bug Fixes

- update link with new focus styling ([a95361f](https://github.com/entur/design-system/commits/a95361fe075b9fa8e7f7af7ed0fcc03dd7eed3d7))

## [1.1.3](https://github.com/entur/design-system/compare/@entur/typography@1.1.2...@entur/typography@1.1.3) (2020-03-20)

**Note:** Version bump only for package @entur/typography

## [1.1.2](https://github.com/entur/design-system/compare/@entur/typography@1.1.1...@entur/typography@1.1.2) (2020-03-18)

**Note:** Version bump only for package @entur/typography

## [1.1.1](https://github.com/entur/design-system/compare/@entur/typography@1.1.0...@entur/typography@1.1.1) (2020-02-20)

### Bug Fixes

- readjusting typography for small surfaces ([033ecaa](https://github.com/entur/design-system/commits/033ecaad78be039b0290dbacba80604b502cd4cd))

# [1.1.0](https://github.com/entur/design-system/compare/@entur/typography@1.0.3...@entur/typography@1.1.0) (2020-02-14)

### Bug Fixes

- fix typo in fonts import ([f2430ab](https://github.com/entur/design-system/commits/f2430abf8a2cc0e1def2dabd85068cf511236ba7))
- update fonts with new entur watermarked fonts ([97de7b7](https://github.com/entur/design-system/commits/97de7b761ea044faafc8efc8f423bee92e94b279))

### Features

- **fonts:** include web fonts in the typography package directly ([5043c27](https://github.com/entur/design-system/commits/5043c27e88fc943d14b2950ac28d86b64eec819c))

### Reverts

- revert config changes ([53076fd](https://github.com/entur/design-system/commits/53076fd1ef1c02bbd1c426a172562091b585c88d))

## [1.0.3](https://github.com/entur/design-system/compare/@entur/typography@1.0.2...@entur/typography@1.0.3) (2020-02-10)

### Bug Fixes

- better font sizes for smaller screens ([721fe06](https://github.com/entur/design-system/commits/721fe062652df71c6520acd58a839310b2a4807f))
- update colors for preformatted and code text ([846d144](https://github.com/entur/design-system/commits/846d144df0402bbc27bfd6997aba2db59303c85d))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/typography@1.0.1...@entur/typography@1.0.2) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/typography@1.0.0...@entur/typography@1.0.1) (2020-01-28)

**Note:** Version bump only for package @entur/typography

# [1.0.0](https://github.com/entur/design-system/compare/@entur/typography@0.7.4...@entur/typography@1.0.0) (2020-01-27)

### Bug Fixes

- add marigin prop for paragraph component ([c7c932a](https://github.com/entur/design-system/commits/c7c932ac057e9c393200b6f84093ea62966fa6bd))
- ensure proper usage of margin props for paragraph ([c3fd065](https://github.com/entur/design-system/commits/c3fd06501973537c5b6318cdd6a6090f88bce33d))
- updating margins for header and paragraph components ([a7cc7a0](https://github.com/entur/design-system/commits/a7cc7a0cb15100613e4edca89fa18424c59d7987))
- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))
- updating marigins for all typography components ([29e9a27](https://github.com/entur/design-system/commits/29e9a273c6c45a7a417f59b59e9ec91971d72e8a))

### BREAKING CHANGES

- as some typography components now have either removed or added marign,
  if these have been used directly in components or other places where
  their margins were used for styling purposes, you may experience issues
  with this. So doublecheck your usage of Heading1-6 and Paragraph in places
  where their margins may be interferring

## [0.7.4](https://github.com/entur/design-system/compare/@entur/typography@0.7.3...@entur/typography@0.7.4) (2020-01-20)

### Bug Fixes

- fixing use of fallback font, and adding font family as css variable ([a4d28c4](https://github.com/entur/design-system/commits/a4d28c42768a2b8d6faee4565a9fe6b9be7034f9))

## [0.7.3](https://github.com/entur/design-system/compare/@entur/typography@0.7.2...@entur/typography@0.7.3) (2020-01-14)

**Note:** Version bump only for package @entur/typography

## [0.7.2](https://github.com/entur/design-system/compare/@entur/typography@0.7.1...@entur/typography@0.7.2) (2020-01-13)

### Bug Fixes

- **Typography:** added var() ([02ea259](https://github.com/entur/design-system/commits/02ea2594c9064484eebb06529887c4e34c8479c7))
- **Typography:** switched color: inherit with css prop ([ccd3a04](https://github.com/entur/design-system/commits/ccd3a046b78be146f1b136211f4a3e92c7e31df9))

## [0.7.1](https://github.com/entur/design-system/compare/@entur/typography@0.7.0...@entur/typography@0.7.1) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

# [0.7.0](https://github.com/entur/design-system/compare/@entur/typography@0.6.1...@entur/typography@0.7.0) (2020-01-06)

### Bug Fixes

- new styling for preformatted and code text ([c929097](https://github.com/entur/design-system/commits/c9290975269797e8080362336b9d2cac65e028e9))

### Features

- **UnorderedList, NumberedList, ListItem:** add new list components ([96de00e](https://github.com/entur/design-system/commits/96de00e21d852702e1ab23d388a807d5ad035580))

## [0.6.1](https://github.com/entur/design-system/compare/@entur/typography@0.6.0...@entur/typography@0.6.1) (2019-12-10)

### Bug Fixes

- fixing the api for the margin-prop, used in headers ([85e04d3](https://github.com/entur/design-system/commits/85e04d3db248a66ec6b05ad85ba02ef7438f76e8))

# [0.6.0](https://github.com/entur/design-system/compare/@entur/typography@0.5.0...@entur/typography@0.6.0) (2019-11-29)

### Features

- **Heading1-6:** add margin prop to all headings ([a167485](https://github.com/entur/design-system/commits/a1674852143e8a99bff7c2dbebf20ff09aeea977))

# [0.5.0](https://github.com/entur/design-system/compare/@entur/typography@0.4.5...@entur/typography@0.5.0) (2019-11-22)

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [0.4.5](https://github.com/entur/design-system/compare/@entur/typography@0.4.4...@entur/typography@0.4.5) (2019-11-18)

### Bug Fixes

- add custom styles for h6 headings ([4f8e643](https://github.com/entur/design-system/commits/4f8e6433f05f51f3db3c2be2b6aeb08b52d94931))
- **type:** fix broken types due to duplicate declarations ([01e4e21](https://github.com/entur/design-system/commits/01e4e215c57b3a812c79d69ded2834401c35d4fe))

## [0.4.4](https://github.com/entur/design-system/compare/@entur/typography@0.4.3...@entur/typography@0.4.4) (2019-11-14)

### Bug Fixes

- fix lint errors ([8539282](https://github.com/entur/design-system/commits/8539282c04b01cc1459109cbc9c4111dfcdaa5f4))
- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))
- **headings:** skip setting horizontal margins for headings ([a94f54a](https://github.com/entur/design-system/commits/a94f54a92a65f2939438c6a8f8be895bd64a99d2))

## [0.4.3](https://github.com/entur/design-system/compare/@entur/typography@0.4.2...@entur/typography@0.4.3) (2019-11-07)

### Bug Fixes

- fix issue where fallback font was used ([8c31176](https://github.com/entur/design-system/commits/8c31176ded49432692820d6cbcfcf07d784e88fc))

## [0.4.2](https://github.com/entur/design-system/compare/@entur/typography@0.4.1...@entur/typography@0.4.2) (2019-11-06)

### Bug Fixes

- **CodeText:** add border to inline code text component ([83b76ae](https://github.com/entur/design-system/commits/83b76aefce6c8972208cae8652b89ae84c763b12))
- **PreformattedText:** add border ([8bc0b47](https://github.com/entur/design-system/commits/8bc0b477b7a213f87aa1af169d6fa48363514419))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/typography@0.4.0...@entur/typography@0.4.1) (2019-10-30)

### Bug Fixes

- migrate to latest version of space tokens ([4330496](https://github.com/entur/design-system/commits/4330496e269bf628f7b9b7aec75f704800201101))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))
- **Link:** let links inherit the font-size ([83a2db5](https://github.com/entur/design-system/commits/83a2db57c52c466f5c97d1a8f41d6315eb496bb1))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/typography@0.3.0...@entur/typography@0.4.0) (2019-10-22)

### Features

- **docs:** added install and import code examples for components ([3947218](https://github.com/entur/design-system/commits/394721862f307913a7e553ee9266ad335bb98d7d))
- **small typography:** added Small typography and documentation ([f2c6a0a](https://github.com/entur/design-system/commits/f2c6a0a108b177efad32ca0fec0733a2072bd9d1))
- **typography:** add new component - CodeText ([474721d](https://github.com/entur/design-system/commits/474721dac9ca84b0d1ecfb7a93ad339ba0653184))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/typography@0.2.0...@entur/typography@0.3.0) (2019-10-07)

### Bug Fixes

- **typography:** add wildcard type definition to all typography types ([b2ebb9e](https://github.com/entur/design-system/commits/b2ebb9e))

### Features

- **typography:** add LeadParagraph component ([64a4352](https://github.com/entur/design-system/commits/64a4352))
- **typography:** add new component \`PreformattedText\` ([6e8dc24](https://github.com/entur/design-system/commits/6e8dc24))

# 0.2.0 (2019-09-25)

### Features

- **typography:** add new package typography ([dca4b0c](https://github.com/entur/design-system/commits/dca4b0c))
- **typography:** implement a basic typography package ([a1da1ae](https://github.com/entur/design-system/commits/a1da1ae))
