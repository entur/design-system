# Using CSS Cascade Layers with Entur Linje

If your app uses [cascade layers](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer), you can put Entur's CSS into your layer order too and get clean, specificity-free overrides. This is how. Apps without layers of their own need none of this.

## What Entur ships

| Stylesheet                                                                                 | Layer status                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@entur/typography/styles` (also `dist/styles.css`; `beta/styles` is empty and deprecated) | The typography sits in its own layer, `eds`: `eds.reset`, `eds.base` and `eds.components`, and the file declares that order. The legacy classes and the token blocks are unlayered |
| every other `@entur/*` stylesheet                                                          | Unlayered plain CSS                                                                                                                                                                |

The legacy classes (`.eds-h1`, `.eds-paragraph`, `.eds-link`, the lists and the rest, from `@entur/typography/legacy`) stay unlayered until `/legacy` is removed, so they look the same in every app.

Three consequences to design around:

1. **Unlayered CSS beats every layer**, regardless of declaration order. Untouched, `@entur/button` outranks anything you put in a layer.
2. **You can move the other stylesheets into a layer yourself** with `layer()` on the import. They have no `@layer` inside, so wrapping them is safe. The typography stylesheet is the exception: it carries `@layer` itself, so never wrap it.
3. **The legacy typography classes can't be beaten from a layer.** An override of `.eds-paragraph` in a layer loses to the unlayered rule, no matter how high the layer sits. Override them unlayered, with equal-or-higher specificity (see rule 3 below). The new typography (`Heading`, `Text`, `Link` …) is in `eds`, so your higher layers win as expected.

## The typography and your global CSS

This applies to every app that uses the new typography, also apps without layers. The typography sits in `eds`, so an unlayered element rule in your app beats it, even though a class normally beats an element selector:

| Global rule in your app                            | What you see                                                      |
| -------------------------------------------------- | ----------------------------------------------------------------- |
| `* { margin: 0 }` (common in modern resets)        | No space between texts in `TextContainer`, `spacing` does nothing |
| `p, ul { margin-bottom: 1em }`                     | Gaps in `TextContainer` don't follow the rhythm                   |
| `a { text-decoration: underline; color: … }`       | `Link` gets a double underline and the wrong colour               |
| `h2 { font-size: 2rem }`                           | `Heading as="h2"` ignores `variant` and `size`                    |
| `ul { padding-left: … }`, `li { … }`, `code { … }` | Lists and code text look off                                      |

Inherited styles on `html` and `body` (font, colour, line height) are fine, since the components set their own. In development, the typography logs a console warning that names the rules it finds (`@entur/typography: global CSS in your app overrides the typography components`).

Fix: move these rules into layers below `eds`. Start your first stylesheet with the order line, so the layers sort correctly whichever file loads first:

```css
/* The first CSS your app loads, e.g. global.css */
@layer reset, base, eds;

@layer reset {
  * {
    margin: 0;
  }
}

@layer base {
  a {
    color: #181c56;
  }
  h2 {
    font-size: 2rem;
  }
}
```

The typography components then beat your reset and your element styles. Without the order line first, `eds` takes its place from the first file that mentions it, and a lone `@layer base { … }` that loads after the Entur CSS ends up above `eds` and wins. Global styles from CSS-in-JS libraries, such as styled-components and Emotion, follow the same rule: wrap them in the layer.

One limit: `eds.reset` sits above `base`. It sets `font-weight: inherit` on every element and runs modern-normalize, which sets margins and fonts on `body`, `button` and `input`, and the weight of `b` and `strong`. A rule in `base` that sets one of those, such as `h2 { font-weight: 700 }`, loses. Give such a rule a class on your own elements, `.page-title { font-weight: 700 }`, and put it in a layer above `eds` or leave it unlayered. A class keeps it off the typography components.

## Recipe: put everything in the layer order

Declare the order first, import the other `@entur/*` stylesheets into your own `components` layer, and keep your own styles in `app`. The names other than `eds` are yours to choose:

```css
/* 1. Declare the order before any import. The first declaration wins. */
@layer reset, tokens, base, eds, components, overrides, utilities, app;

/* 2. Tokens have no @layer inside, so wrap them */
@import '@entur/tokens/dist/base.css' layer(tokens);
@import '@entur/tokens/dist/styles.css' layer(tokens);

/* 3. Typography carries @layer itself, so import it bare, never with layer() */
@import '@entur/typography/styles';

/* 4. The other packages into your components layer */
@import '@entur/button/dist/styles.css' layer(components);
@import '@entur/form/dist/styles.css' layer(components);
@import '@entur/table/dist/styles.css' layer(components);

/* 5. Your styles now win without !important or specificity tricks */
@layer app {
  .booking-hero-cta {
    padding-block: var(--space-large);
  }
}
```

With that in place, a single class in `app` overrides component styling, because `app` is the highest layer. The legacy typography classes are the one exception, see consequence 3 above.

Keep the token imports in step 2 even if the app appears to work without them: most component packages inline the base and semantic token declarations into their own `styles.css`, so dropping `base.css` fails silently for as long as one of those packages is imported, and breaks the moment the import list changes.

## Layer order

Lowest to highest priority, with the recipe above:

`reset` < `tokens` < `base` < `eds` (`eds.reset` < `eds.base` < `eds.components`) < `components` < `overrides` < `utilities` < `app` < **unlayered**

Where to put your own CSS:

| You have                                                                                 | Put it in                           |
| ---------------------------------------------------------------------------------------- | ----------------------------------- |
| A reset, your own (`* { margin: 0 }`) or third-party (Tailwind preflight, normalize.css) | `reset`, below `eds`                |
| Global element styles (`a`, `p`, `h1`–`h6`, lists), except `font-weight`                 | `base`, below `eds`                 |
| `font-weight` or form fonts on your own elements                                         | a class in `app`, see above         |
| Your own components built on `@entur/*`                                                  | `components`                        |
| Overrides of an `@entur/*` component or of the new typography                            | `overrides` or `app`                |
| Utility classes                                                                          | `utilities`                         |
| Page and app-level styles                                                                | `app`                               |
| Overrides of a legacy typography class (`.eds-paragraph` …)                              | nothing, keep it unlayered (rule 3) |

## Rules

1. **Declare the order first, before any import.** Re-declaring existing names does not reorder them, and new names in a later declaration are appended at the end. They can't be inserted between existing layers. The typography stylesheet declares `@layer eds.reset, eds.base, eds.components;`, so if your order line comes after it, `eds` is already placed. Make your order line the app's first CSS statement.

2. **Never wrap a file that carries `@layer` in `layer()`.** `@import './file.css' layer(X)` nests that file's layers under `X`, so `eds.components` becomes `X.eds.components`, a different layer. The typography stylesheet is the only `@entur/*` file with `@layer`. Every other `@entur/*` stylesheet is plain unlayered CSS and safe to wrap.

3. **Unlayered CSS is beaten only by unlayered CSS.** That covers component CSS you chose not to wrap and the legacy typography classes. Beat it with unlayered CSS of equal-or-higher specificity: use the scoped `className` anchor pattern in the "Component overrides" section of `getting-started.md`. Reach for the component's own props and tokens before either approach.

## Upgrading from `@entur/typography` 3.x

Until 4.0 the typography used the layer names `core.reset`, `core.base` and `components.primitives`, and `@entur/utils/styles/layers` declared an order with them. If your app copied those names into its own order, or imported Entur CSS with `layer(core.…)` or `layer(components.…)`:

- add `eds` to your order, after your resets and base styles and before your component layers and utilities. Keep the names you have: `@layer core, third-party, components, utilities, app;` becomes `@layer core, third-party, eds, components, utilities, app;`
- name every layer your imports use in the same order line. A `layer(core.reset)` import whose `core` is missing from the order line ends up above `eds` and `utilities`: `@layer base, theme, utilities;` with preflight in `layer(core.reset)` becomes `@layer core, eds, base, theme, utilities;`
- rename your own layers if you like: the old names no longer mean anything to Entur's CSS
- put the list at the very top of the first stylesheet your app loads

Without `eds` in your order line, the browser adds `eds` after your last layer, so it outranks every layer you declared. The typography's reset (modern-normalize and `* { box-sizing: inherit; font-weight: inherit }` in `eds.reset`) then beats your layered CSS, including Tailwind utilities: `font-bold` does nothing, and margins and line height on buttons and inputs are reset. If the typography CSS loads before your order line instead, `eds` ends up lowest, and your resets and element rules flatten the new components (headings lose their size, links their underline). Nothing fails at build time in either case, so check the order line whenever the app's CSS mentions `core` or `components`:

```bash
grep -rnE "@layer[^;{]*\b(core|components)\b|layer\((core|components)[.)]|@entur/utils/styles/layers" --include='*.css' --include='*.scss' --include='*.less' --exclude-dir=node_modules .
```

`@entur/utils/styles/layers` is deprecated and removed in `@entur/utils` 1.0.0. Until then its order has `eds` in it, but replace it with your own order line.

## Tailwind CSS v4

`@import "tailwindcss"` emits its own `@layer theme`, `base`, `components` and `utilities`. Declare the order with `eds` between `base` and `components` before the import:

```css
/* global.css, order matters */
@layer theme, base, eds, components, utilities;
@import 'tailwindcss';
@import '@entur/typography/styles';
```

Tailwind's preflight sits in `base`, below `eds`, so it can't flatten the typography, and utilities beat it. For a Tailwind utility to override another Entur component, import that component's CSS with `layer(components)`. Without it, the component's unlayered rules outrank `utilities`, and `className="p-4"` silently does nothing. The legacy typography classes outrank `utilities` too, so a `text-*` utility on an `.eds-paragraph` needs an unlayered override.

**Consider skipping preflight when `@entur/typography` is installed.** The typography ships modern-normalize plus `box-sizing` in `eds.reset`, so preflight is a second reset over the same ground. It is not merely redundant: preflight sets `svg { vertical-align: middle }`, and in `@entur/icons` 10.0.1 and earlier `.eds-icon` only sets `display: inline`, with no `vertical-align` of its own. Icons rendered with `inline` get `.eds-icon--inline { position: relative; top: 0.2em }`, an offset calibrated for a baseline-aligned svg. Centre the svg first and the nudge becomes a second correction: the `BreadcrumbItem` separator lands ~4px below the breadcrumb text. Layer order does not help, since no EDS rule opposes preflight's declaration.

To skip preflight, import Tailwind's parts instead of `tailwindcss`:

```css
@layer theme, base, eds, components, utilities;
@import 'tailwindcss/theme' layer(theme);
@import 'tailwindcss/utilities' layer(utilities);
@import '@entur/typography/styles';
```

If you must keep preflight, neutralize that one rule above `base`:

```css
@layer components {
  svg.eds-icon {
    vertical-align: baseline;
  }
}
```

## Tailwind CSS v3

Tailwind 3 emits its preflight unlayered, so it beats the new typography components in `eds`: `h1`–`h6` get `font-size: inherit`, links lose their colour and underline, and lists lose their markers. The legacy classes from `@entur/typography/legacy` are unlayered too, so they are not affected. Before you use `Heading`, `Text`, `Link` or the lists, turn preflight off. The typography already ships modern-normalize in `eds.reset`:

```js
// tailwind.config.js
module.exports = {
  corePlugins: { preflight: false },
};
```

Check the pages afterwards for elements that relied on preflight, such as buttons without their own styles or images with `display: block`.

## Micro frontends

- **Keep one typography major per page.** `@entur/typography` 3.x declares the layers `core` and `components`, 4.x declares `eds`. When both are on the same page, as with a host and its micro frontends, the order depends on which CSS loads first. Loaded first, 3.x puts its `*` reset below the 4.x components, but 4.x adds its reset above the 3.x components: `weight` on `Text` from `/beta` stops working. Loaded the other way, the 3.x reset beats the 4.x components. Move the host and every micro frontend to 4.x together. Until then, the host declares `@layer core, eds, components;` before any other CSS, which keeps both resets below both sets of components.
- **Pin the order in the host.** Declare the full `@layer` order, `eds` included, as the host's first CSS statement. It then governs all CSS loaded afterwards, including each MFE's.
- **Deduplicate.** Let the host provide the shared `@entur/*` CSS and have MFEs skip their own imports. Version-align `@entur/*` between host and MFEs.
- **Wrap consistently.** If the host imports component CSS with `layer()` but an MFE imports it bare, the MFE's unlayered copy wins everywhere. Agree on one approach.
- **Test both contexts:** standalone and embedded.
