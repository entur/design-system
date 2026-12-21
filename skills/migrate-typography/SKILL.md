---
name: migrate-typography
description: Migrate a consumer project to the new Entur typography and the layout beta spacing scale. Three modes - upgrade only (move the old components to `@entur/typography/legacy` with no visual change, before or while upgrading to typography 4.0), a full migration, or a partial migration of one folder or screen at a time. Covers the renamed spacing values, text without default spacing and `TextContainer`, renamed and removed variants, new HTML elements, `Label`, quotes, lists, CSS overrides, and moving off the old components (Heading1–6, Paragraph …). Use when upgrading `@entur/typography` or `@entur/layout` beta, or moving from the old typography components.
disable-model-invocation: true
---

# Migrate to the new Entur typography

The new typography is `Heading`, `Text`, `Link`, `Label`, `TextContainer` and the lists. It shares the spacing scale `2xs | xs | s | m | lg | xl | 2xl …` with `Flex` and `Grid` in `@entur/layout/beta`.

Where each generation is imported from depends on the version of `@entur/typography`:

| Version | New typography                                               | Old components (`Heading1`, `Paragraph` …)  |
| ------- | ------------------------------------------------------------ | ------------------------------------------- |
| 3.x     | `@entur/typography/beta`                                     | `@entur/typography`, and `/legacy` from 3.3 |
| 4.x     | `@entur/typography` (`/beta` still works, but is deprecated) | `@entur/typography/legacy` only             |

The full and partial migrations upgrade to 4.x, so the rest of this skill imports the new typography from `@entur/typography` and the old components from `@entur/typography/legacy`.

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

## Modes

Whatever the mode, if the project ends up on 4.x, run the pre-upgrade checks first: step 2 of [references/upgrade-only.md](references/upgrade-only.md) (tools and CSS layers), and "On 4.x, check libraries outside `@entur/*`" in its step 3. They matter also when the project already imports from `/legacy` or uses only `/beta`. The upgrade-only mode runs them itself.

Ask the user which mode they want, unless they said so:

- **Upgrade only:** move every old component to `@entur/typography/legacy`, with no visual change. Do this before or while upgrading to 4.0. Follow **[references/upgrade-only.md](references/upgrade-only.md)** instead of the steps below.
- **Full migration:** the steps below, for the whole project.
- **Partial migration:** the steps below for one folder, screen or feature at a time. See "Partial migration" at the end.

## Steps

### 1. Inventory

Find what the project uses. Set `SRC` to the folders with source code (in a monorepo, every package), as an array so it works in both bash and zsh, and keep the globs quoted:

```bash
SRC=(src)  # a monorepo: SRC=(apps/web/src packages/ui/src)
CODE=(--include='*.tsx' --include='*.ts' --include='*.jsx' --include='*.js' --include='*.mdx' --include='*.mjs' --include='*.cjs' --include='*.mts' --include='*.cts' --exclude-dir={node_modules,dist,build,.next,.output,coverage})
grep -rnE "@entur/typography/beta['\"]" "${CODE[@]}" "${SRC[@]}"
grep -rnE "from ['\"]@entur/typography(/legacy)?['\"]" "${CODE[@]}" "${SRC[@]}"
grep -rnE "@entur/layout/beta['\"]" "${CODE[@]}" "${SRC[@]}"
grep -rnE "eds-(text|heading|paragraph|h[1-6]|lead-paragraph|sub-paragraph|small-text|label|sub-label|link|code-text|preformatted-text|strong-text|emphasized-text|blockquote|list-item|unordered-list|numbered-list)\b|var\(--(2xs|xs|s|s-m|m|m-l|l|[0-9]*xl)\)" --include='*.css' --include='*.scss' --include='*.less' "${CODE[@]}" "${SRC[@]}"
```

Report: files using the new typography (`/beta`, and on 4.x the main entry), files using the old components (on 3.x the main entry and `/legacy`, on 4.x only `/legacy`), files using layout beta `Flex`/`Grid` spacing, and CSS that targets typography classes or the old spacing variables. Note aliased imports (`Link as LinkText`, `ListItem as LI`), since later greps on component names miss them.

**Done when:** each of the four groups is listed with its number of files (add `-l` and `| wc -l`). A grep with no hits exits with 1, which is not an error. Skip the steps for groups that are empty.

### 2. Upgrade packages

If the project imports old components from the main entry `@entur/typography`, do [references/upgrade-only.md](references/upgrade-only.md) first. That is every main-entry import on 3.x, and on 4.x the files that still import old names such as `Heading1` or `Paragraph` from it. In 4.x the main entry is the new typography, so those imports break or get the new `Label`, `Link` and lists.

Upgrade `@entur/typography`, `@entur/layout` and `@entur/tokens` to the latest versions in one command, together with any other `@entur/*` package that depends on them. `@entur/typography/styles` holds both generations, so make sure the app imports it.

`/beta` is deprecated in 4.x. Move its imports to the main entry, and remove the imports of `@entur/typography/beta/styles`, which is now empty:

```bash
grep -rlE --null "@entur/typography/beta['\"]" "${CODE[@]}" "${SRC[@]}" \
  | xargs -0 -r perl -pi -e "s#(['\"])\@entur/typography/beta\1#\1\@entur/typography\1#g"
grep -rnE "@entur/typography/beta/styles" "${CODE[@]}" --include='*.css' --include='*.scss' --include='*.less' "${SRC[@]}"
```

A file that now imports from `@entur/typography` twice can keep both imports, or merge them if the project's lint asks for it.

If the upgrade-only mode added a lint warning on `@entur/typography/legacy` whose message names `@entur/typography/beta`, change the message to `@entur/typography`. It is in the ESLint or Biome config, which the commands above don't search.

**Done when:** the packages are on the latest version, the project installs, no import from `@entur/typography/beta` is left, and `@entur/typography/styles` is imported.

### 3. Rename spacing values

Load **[references/spacing.md](references/spacing.md)**, sections "Rename". Rename `spacing` on typography components, `gap`/`rowGap`/`columnGap` on `Flex` and `Grid` imported from `@entur/layout/beta`, and the spacing CSS variables. Leave `gap` on other libraries' components alone. If the project already has new values (`3xl` and up, `--spacing-*`, `spacing={{ top }}`), it is partly migrated: rename only the code that still has old values, and ask the user where you can't tell.

Some names exist both before and after but mean a different size, so rename in one pass, highest value first. Never search-and-replace one value at a time.

**Done when:** no old value is left (`xs2`, `sm`, `md`, `*-top`, `*-bottom`, `s-m`, `m-l`, `l`, `--m` …) and every `lg`/`xl` and larger has been checked against the table.

### 4. Fix the API changes

Load **[references/beta-changes.md](references/beta-changes.md)** and work through each section that applies: removed `margin`, renamed variants, `variant="link"`, `Blockquote`, new HTML elements and `Label`, `weight`, `size`, lists and CSS class names.

**Done when:** every pattern in beta-changes.md has been searched for and resolved, and the type-check passes.

### 5. Handle text without default spacing

Text components no longer have margins. Load **[references/spacing.md](references/spacing.md)**, section "No default spacing", and go through every place that relied on the old margins:

- **Running text** (articles, help pages, terms, several headings and paragraphs in a row, rich-text renderers such as Portable Text or HTML parsers): wrap it in `<TextContainer>`. The rhythm only reaches direct children, so wrap the element whose children are the text blocks.
- **Text in UI** (cards, modals, forms, tables): remove `spacing="none"`, which is now the default. Where two texts relied on the old margin (a title and a description), use `Flex` with `gap`, or `spacing` on one of them.
- **First or last child of a container** (a section, card or banner): the old margin may have stood in for the container's padding. If the container's padding at that edge is zero or small (`padding-top: 0`, a `none` token), the text now touches the edge. Move the space to the container's padding. Check the visible edge too: a background or border that doesn't start at the container's edge (an absolutely positioned background without `top: 0`) was hidden by the old margin and now cuts through the text. Step 1 doesn't find this CSS, since it doesn't target typography.
- **Can't tell:** leave it and list it in the report.

**Done when:** every text component without `spacing` has been classified, and the uncertain ones are listed.

### 6. Move off the old components (optional)

Only if the user wants it, or the project already mixes old and new: load **[references/legacy-components.md](references/legacy-components.md)** and replace `Heading1`–`Heading6`, `Paragraph`, `CodeText` and the rest. Step 5 applies to the replaced components too, since the old ones had margins.

**Done when:** no imports from `@entur/typography/legacy` remain, or the user chose to keep them.

### 7. Check CSS overrides

For each override from step 1, check it against "CSS class names" in [references/beta-changes.md](references/beta-changes.md), and against the old class names in [references/legacy-components.md](references/legacy-components.md) if step 6 was done. Selectors for old classes stop matching without any error.

- **Margin resets** (`margin: 0`), line-height fixes on `ListItem`, custom code text: remove.
- **Margins that add space** (`margin-top: 3rem` on a heading): move to `spacing` on the component, or to `gap` on its layout.
- **Inline `style`** with `margin`: move to `spacing`. With `fontWeight`: move to `weight` on `Text`. Headings are already bold, so remove `fontWeight: 600` on `Heading` and ask the user about `500`, which is not a heading style. Remove it on `Link` and `Label`, which follow their own style.
- **Colours and the rest:** rename the selector.
- **Global element rules and resets**, also ones that never targeted typography: they now win over the new components (see "CSS class names" in beta-changes.md). Find them, including CSS-in-JS globals (`createGlobalStyle`, `Global`):

  ```bash
  grep -rnE "^(\*|a|p|h[1-6]|ul|ol|li|blockquote|code|pre|label|figure|figcaption)(\s*[,{]|:[a-z]|\s*$)" --include='*.css' --include='*.scss' --include='*.less' --exclude-dir={node_modules,dist,build,.next,.output,coverage} "${SRC[@]}"
  grep -rlE "createGlobalStyle|<Global\b|injectGlobal" "${CODE[@]}" "${SRC[@]}"
  ```

  It only finds rules at the start of a line. Rules nested in a class in SCSS (`.header { a { … } }`) are scoped and fine. Remove what the components now cover. Move the rest into layers below `eds`, with the layer order first in the app's first stylesheet: `@layer reset, base, eds;`. If the app already declares an order, or uses Tailwind 4, add `eds` to it. The recipe is in [the CSS layers guide](../entur-web-development/references/css-layers.md), section "The typography and your global CSS". Tailwind 3 puts its preflight outside any layer, and it can't be moved below `eds`: turn it off as described in the guide's "Tailwind CSS v3" section, or headings, links and lists lose their styles.

**Done when:** every override has been kept, renamed or removed, with a reason, and no unlayered global rule on `*`, `a`, `p`, headings, lists, `figure` or `code` sets margin, padding, font, colour, `list-style` or `text-decoration`. A rule like `* { box-sizing: border-box }` can stay.

### 8. Verify

Run the project's own type check, build and tests. If the build needs CI or secret environment variables, say so and rely on the type check and tests: the scripts in `package.json`, with the project's package manager (look for `yarn.lock`, `pnpm-lock.yaml` or `package-lock.json`). If there is no type-check script but `typescript` is installed, run `npx --no tsc --noEmit`. `--no` stops npx from downloading anything when the compiler is missing.

Then search for leftovers:

```bash
grep -rnE "variant=['\"](code-text|preformatted-text|link)['\"]|spacing=['\"](xs2|sm|md|[a-z0-9]+-(top|bottom))['\"]" "${CODE[@]}" "${SRC[@]}"
# No margin or external on the new components, in the files that import them.
# Props often sit on their own lines, so this lists every use. Skip the ones on old components, which still take them
grep -rlE --null "@entur/typography['\"]" "${CODE[@]}" "${SRC[@]}" \
  | xargs -0 -r grep -nE "\bmargin=|(^|\s)external(\s|=|/?>|$)"
```

Then look at the pages with the most text and the most UI text in the browser, in each `data-view-mode` the project uses. No space between texts in a `TextContainer`, a double underline on links or headings that ignore `variant` mean a global rule from step 7 still wins. In development the console then shows a warning starting with `@entur/typography: global CSS in your app` that names the rules.

Check the page language too. Long words in text and headings only break with a hyphen when the page has a Norwegian `lang`. Find where the app sets it (`index.html`, the root layout or the framework's HTML attributes):

```bash
grep -rnE "<html[^>]*lang=|htmlAttributes|setHtmlAttributes|documentElement\.lang" "${CODE[@]}" --include='*.html' .
```

- **`nb`, `nn` or `no`:** nothing to do.
- **Missing, or wrong on a Norwegian site:** tell the user, and add `lang` only if they want it. Ask which language the site is in, never assume Norwegian, and leave a site in another language alone. Mention that WCAG 2.1 success criterion 3.1.1 Language of Page (level A) requires the page language in the code, so screen readers pronounce the text correctly.

**Done when:** build, type-check and tests pass, the grep finds nothing, the user has seen the key pages and has decided on the page language.

### 9. Report

Tell the user:

- what was changed, step by step, and what was left for them (step 5's uncertain cases, overrides kept);
- the visual changes that need no code: new list markers, new code text, headings with balanced line breaks, long words breaking with a hyphen on Norwegian pages, `size` now always overriding `variant`;
- new options worth knowing: `TextContainer`, `Label`, `trim`, `NumberedList variant="steps"`.

**Done when:** the user has the list.

## Partial migration

Migrate one folder, screen or feature at a time, and leave the rest on the old components.

1. **Upgrade only first.** If the project still imports old components from the main entry, do [references/upgrade-only.md](references/upgrade-only.md) for the whole project first. Then everything not yet migrated is clearly marked by its `/legacy` import.
2. **Pick the unit with the user.** A whole screen or component works better than a few files: the rhythm in a `TextContainer` and the old margins look uneven when they are mixed in one block of text. Keep each piece small enough to review in one PR.
3. **Upgrade once, for the whole project.** Step 2 upgrades every page, not only the unit. If the project already uses `/beta` typography or `Flex`/`Grid` from `@entur/layout/beta`, their spacing values can mean smaller sizes after the upgrade and still type-check. Run steps 3–5 on the whole project's existing beta code once, as its own PR before the first unit, unless the upgrade-only mode already did. List the `/beta` files before step 2: it moves their imports to the main entry, and then a search for `/beta` no longer finds them. Only what changes the look is needed there. Removing `spacing="none"` changes nothing, so leave it outside the unit.
4. **Set `SRC` to the unit** and run steps 1 and 5–7 on it. Step 6 is not optional here: moving the unit off the old components is the point. The global rules in step 7 live in the app's own stylesheets, outside the unit, so search for them with `SRC_ALL` instead. Handle them in the first unit, and check a page outside it too.
5. **Step 8** runs for the whole project: the type check, build and tests, and the browser check on the migrated pages.
6. **Report** what was migrated, and how much is left:

   ```bash
   grep -rlE "@entur/typography/legacy['\"]" "${CODE[@]}" "${SRC_ALL[@]}" | wc -l
   ```

   with `SRC_ALL` set to all source folders, as an array like `SRC`.

A file can import both generations while it is being migrated. Rename the clashing names on import, for example `import { Link as LegacyLink } from '@entur/typography/legacy'`.
