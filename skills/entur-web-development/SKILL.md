---
name: entur-web-development
description: Build React applications with Entur Linje @entur/* component packages. Use when the user is installing, importing, or using any @entur/* package, asking about Entur React components, Entur tokens, Entur CSS variables, Entur design system in a development context, or building web UI that should follow Entur's component library. Trigger for any code task involving @entur/button, @entur/form, @entur/tokens, @entur/typography, @entur/travel, or any other @entur/* package — even if the user just describes wanting to build something that fits Entur's look and feel in React.
---

> **Audience:** AI coding agents. Entur developers should visit [linje.entur.no/komponenter](https://linje.entur.no/komponenter).

# Entur Web Development

This skill helps you build correct, accessible, on-brand React applications using Entur Linje's `@entur/*` component packages.

The component library solves three things at once: components look right (Entur brand), behave right (keyboard, screen reader, focus management), and feel right for users of Entur products. Use the components rather than reimplementing them from scratch.

**Full component docs**: https://linje.entur.no/komponenter  
**GitHub**: https://github.com/entur/design-system

---

## Check that this skill is current

Before you start, compare the installed plugin with the newest version in Entur's marketplace:

```bash
node -e '
const { execSync } = require("child_process");
let installed = "";
try {
  installed = JSON.parse(execSync("claude plugin list --json", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }))
    .find(p => p.id === "entur-linje@entur")?.version.slice(0, 12) ?? "";
} catch {}
fetch("https://raw.githubusercontent.com/entur/ai/main/.claude-plugin/marketplace.json", { signal: AbortSignal.timeout(5000) })
  .then(r => r.json())
  .then(m => {
    const latest = m.plugins.find(p => p.name === "entur-linje")?.source?.sha?.slice(0, 12) ?? "";
    console.log(!installed || !latest ? "unknown" : installed === latest ? "current" : "outdated");
  })
  .catch(() => console.log("unknown"));
'
```

- **outdated:** tell the user that a newer version of this skill exists, and that this one may give outdated advice. Give them these commands to run in a terminal, then `/reload-plugins` in Claude Code. Ask whether to go on with this version or stop while they update.

  ```bash
  claude plugin marketplace update entur
  claude plugin update entur-linje@entur
  ```

- **current** or **unknown:** go on without saying anything. `unknown` means the plugin isn't installed through Claude Code, or the marketplace can't be reached.

---

## Core rules

1. **Prefer `@entur/*` components** before building custom UI. Covers buttons, forms, navigation, modals, tables, accordions, tabs, alerts, chips, dropdowns, loaders, travel, and layout. Check `references/packages-overview.md` before building anything custom.
2. **Import token CSS before component CSS.** `@entur/tokens/dist/base.css` first (colors, color mode), then `@entur/tokens/dist/styles.css` (spacing, border-radius, font sizes, breakpoints), then component stylesheets. In SCSS, use `@use` with a namespace. Wrong order causes visual regressions. See `references/getting-started.md` for the full import order.
3. **Use tokens from `@entur/tokens`** for color, spacing, and typography in code. Never hardcode hex or rgb values — they break dark mode and drift from the brand.
4. **Avoid targeting `.eds-*` internal selectors**, using `!important`, or wrapping components in CSS-in-JS overrides. When a visual deviation is needed, use a scoped `className` on the component as an override anchor. See `references/getting-started.md` — Component overrides section.
5. **Prefer wrapping `@entur/*` components** in a layout element rather than applying `padding` or `margin` directly to them.
6. **Add `SkipToContent` from `@entur/a11y`** as the first element in every app with navigation, with `<main id="main-content">`.
7. **Use visible `label` props on form fields** — never rely on `placeholder` alone.
8. **All imports from `@entur/*` are named exports** — there are no default exports.

---

## Package map

Every published package. Reach for one of these before writing custom UI.

| Package             | Use it for                                                              |
| ------------------- | ----------------------------------------------------------------------- |
| `@entur/a11y`       | Skip links and screen-reader-only text                                  |
| `@entur/alert`      | Banner, small and toast alerts; validation messages                     |
| `@entur/button`     | All button variants, button groups, icon buttons                        |
| `@entur/chip`       | Choice, filter, action and tag chips                                    |
| `@entur/datepicker` | Date and time pickers                                                   |
| `@entur/dropdown`   | Dropdowns, searchable dropdowns, multi-select                           |
| `@entur/expand`     | Accordions, expandable panels and text                                  |
| `@entur/fileupload` | File upload control                                                     |
| `@entur/form`       | Text fields, checkboxes, radios, switches, fieldsets, segmented control |
| `@entur/grid`       | Responsive layouts with breakpoint support                              |
| `@entur/icons`      | 390+ SVG icon components                                                |
| `@entur/layout`     | Contrast sections, cards, badges, tags                                  |
| `@entur/loader`     | Loaders, spinners, skeleton placeholders                                |
| `@entur/menu`       | Side navigation, breadcrumbs, pagination, stepper, overflow menu        |
| `@entur/modal`      | Modals and drawers                                                      |
| `@entur/tab`        | Tabs and tab panels                                                     |
| `@entur/table`      | Data tables, sorting, expandable and editable rows                      |
| `@entur/tokens`     | Design tokens as CSS variables and JS exports                           |
| `@entur/tooltip`    | Tooltips and popovers                                                   |
| `@entur/travel`     | Travel headers, transport tags, journey legs                            |
| `@entur/typography` | `Heading`, `Text`, `Link`, `Label`, lists and `TextContainer`           |
| `@entur/utils`      | Shared utilities and types                                              |

`@entur/layout` and `@entur/menu` also ship a `beta` subpath — `@entur/layout/beta` (`Grid`, `Flex`, `Template.Portal` app shell) and `@entur/menu/beta` (`SideNavigation`, `Footer`). Beta APIs can change between minors, so reach for them when you need what the stable package lacks — a CSS-grid layout primitive or a portal shell — and stay on the stable exports otherwise.

Check the installed version of `@entur/typography` before you import from it:

- **4.x:** the main entry is the new typography. `@entur/typography/legacy` holds the old typography (`Heading1`–`Heading6`, `Paragraph` …) for code that is not migrated yet; never use it in new code. `@entur/typography/beta` is a deprecated alias of the main entry, so import from `@entur/typography`.
- **3.x:** the main entry is the old typography. Import the new typography from `@entur/typography/beta`, and load `@entur/typography/beta/styles` too. Leave existing `/beta` imports as they are until the project is on 4.x.

Every export of every package: `references/packages-overview.md`

---

## Golden path

```bash
yarn add @entur/button @entur/tokens
```

```css
/* App.tsx or global stylesheet — tokens first */
@import '@entur/tokens/dist/base.css';
@import '@entur/tokens/dist/styles.css';
@import '@entur/loader/dist/styles.css'; /* @entur/button depends on it */
@import '@entur/button/dist/styles.css';
```

Also import the CSS of every `@entur/*` package your components depend on, in the order from `references/getting-started.md`.

```tsx
import { PrimaryButton } from '@entur/button';
<PrimaryButton onClick={handleSubmit}>Kjøp billett</PrimaryButton>;
```

---

## Reference files

Read these when you need specifics:

- **`references/getting-started.md`** — installation, full CSS import order, SCSS `@use` pattern, TypeScript types, dark mode setup, component overrides, troubleshooting
- **`references/packages-overview.md`** — every export of every `@entur/*` package
- **`references/components.md`** — component catalog with usage examples (buttons, forms, navigation, layout, travel, etc.)
- **`references/tokens-and-variables.md`** — CSS custom property reference for semantic, base, transport, and data tokens; JS import patterns
- **`references/css-layers.md`** — using CSS cascade layers with `@entur/*`: importing component CSS into a layer for clean overrides, the layer order, and Tailwind v4 setup
- **`references/migration-guide.md`** — breaking changes and deprecated APIs per package

## Migration skills

Two migrations have their own skill, which the user starts because it changes a lot of code. If the user asks for one, tell them to run the command and don't do the migration without it:

- Upgrading to `@entur/typography` 4.0 (the old components moved to `@entur/typography/legacy`), moving off the old components to the new typography, or the layout beta spacing scale → `/entur-linje:migrate-typography`
- Upgrading from `@entur/*` versions that still accept React 16 or 17 → `/entur-linje:migrate-react-18`

## Beyond Entur

For general React/web best practices beyond Entur's design system:

- `vercel-labs/agent-skills@vercel-react-best-practices` — React/Next.js patterns
- `addyosmani/web-quality-skills@performance` — web performance
- `addyosmani/web-quality-skills@core-web-vitals` — Core Web Vitals
