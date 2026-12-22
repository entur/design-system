# Plan: graduate the new typography and leave no package on 0.x

Epic ETU-82053, with ETU-82055 for the deprecation of the legacy typography. Temporary
document: delete it when the work is done. The decisions are recorded as ADRs 6–8 in
`doc/adr/`.

## Context

The new typography (`@entur/typography/beta`) is done: PRs 504–509 are merged, and the
migration skill is in `skills/migrate-typography/`. It is to become the official typography.
The legacy typography cannot simply be removed: consumers must be able to upgrade first and
migrate gradually.

In the same round we leave no package on 0.x and keep the number of majors as low as we can.
Other betas (layout `Flex`/`Grid`, menu `Footer`) are out of scope: they need no major and
change no 0.x package, so they can graduate later following ADR 6.

Earlier input: `packages/typography/src/beta/README.md` (checklist) and the plan in the
`<details>` block of PR 505.

Scanner data from 2026-12-02 (130 repos scanned):

- 78 repos (about 2 266 files) import legacy typography from the main entry.
- 58 of them (656 files) use a name the new typography also uses: `Label`, `Link`,
  `ListItem`, `UnorderedList` or `NumberedList`.

## Decisions

1. **New typography in the main entry.** In 4.0.0, the main entry of `@entur/typography`
   exports only the new typography.
2. **All legacy typography moves to `@entur/typography/legacy`,** shared names included.
   - Nothing is deprecated in 3.x: there is no stable replacement yet. The 3.3 changelog
     announces that the main entry's legacy exports are removed in 4.0.0.
   - In 4.0, every `/legacy` export becomes `@deprecated`, pointing to `Heading` and `Text`.
   - `/legacy` ships first, in 3.x, without breaking anything. Consumers can do the
     find-and-replace before 4.0 exists.
   - `/legacy` is documented only in the migration guide and the skill.
   - It is removed in the first typography major after whichever comes first: it is used
     in at most 5 active repos (pushed within 6 months), or 12 months have passed since 4.0.
     The date is announced with 4.0.
3. **`@entur/typography/beta` becomes a `@deprecated` alias** for the main entry in 4.x. It is
   removed together with `/legacy`.
4. **Two new modes in the migration skill.**
   - "Upgrade only": rewrites imports to `/legacy` and adds a `no-restricted-imports` warning.
   - Partial migration: one folder or screen at a time.
5. **Our own components switch to `/legacy`,** with no visual change. The real migration
   comes after 4.0. Dev console warnings wait until that is done.
6. **No other betas graduate in this round.** Flex, Grid and Footer need no major and change
   no 0.x package, so they can graduate any time as a minor.
7. **0.x packages go to 1.0.0:** a11y, alert, chip, fileupload, loader, tab and utils.
8. **`@entur/grid` is left as it is.** It stays on 0.x until layout `Grid` graduates, and is
   then removed and deprecated on npm.
9. **Deprecated APIs removed in this round.**
   - `useRandomId` (utils, 0 uses).
   - Not the alert variants `info`/`error`: they are used 465 times in 51 repos (scan from
     2026-12-02), and `error` is more common than `negative` in `BannerAlertBox`.
   - Nothing else. Layout's deprecations hit about 25 repos and would force a layout major.
10. **No external release candidate.**
    - The new typography is already in use through `/beta`.
    - Phase A tests the upgrade path.
    - We verify 4.0 locally with packed tarballs and two consumer repos, then release
      stable from main.
11. **Subpath imports between packages need no fallback.**
    - Our `.d.ts` files do not reference typography, and bundlers resolve `exports`
      regardless of `moduleResolution`.
    - The only known risk is Jest below 28. Tests need Jest 28+ or Vitest, and the
      changelog says so.
12. **The majors ship as two separate PRs:** one for typography 4.0 (phase B) and one for
    the 0.x packages (phase C).
    - They do not depend on each other, so either can be released first.
    - Typography 4.0 is not held back by the Lerna work the 0.x bumps need.
    - Each package still gets exactly one major. The cost is that dependent packages get
      a patch with new dependency ranges twice.
13. **Proposed, needs ADR 9: the typography CSS moves to one `eds` cascade layer in 4.0.0.**
    - Today the beta CSS uses the generic layer names `core`, `components`, `utilities` and
      `app`. They merge with layers of the same name in the app and in Tailwind v4, and the
      order depends on which file loads first. A consumer's `@layer base, components.primitives;`
      put `core` above `components`, and `weight` on `Text` stopped working.
    - The legacy CSS has only its reset in a layer (`core.reset`). Its rules are unlayered, so
      they beat every layer in the app.
    - In 4.0, all typography CSS, new and legacy, sits in `eds.reset`, `eds.base` and
      `eds.components`. The app places it with one name, for example
      `@layer theme, base, eds, components, utilities;` with Tailwind v4.
    - `@entur/utils/styles/layers` is deprecated. Its order gets `eds` until it is removed in
      `@entur/utils` 1.0.0 (C2).
    - The other packages stay unlayered in this round (see "Afterwards").
    - 4.0 is a major anyway, so this adds no extra break.

## Expected versions

| Phase | Package                                           | Version                       |
| ----- | ------------------------------------------------- | ----------------------------- |
| A     | typography                                        | 3.3.0 (`/legacy`)             |
| A     | packages using legacy typography                  | patch (import path)           |
| B     | typography                                        | 4.0.0                         |
| B     | other packages                                    | patch (new dependency ranges) |
| C     | a11y, alert, chip, fileupload, loader, tab, utils | 1.0.0                         |
| C     | other packages                                    | patch (new dependency ranges) |

All phases are released stable from main.

## Phase A: non-breaking groundwork

Chained PRs, one commit per package.

### A1. typography 3.3.0: add `/legacy`

- **New entry.** Add `src/legacy/index.tsx`, which re-exports the legacy components. The main
  entry is unchanged in 3.x.
- **Build.** A separate `vite.config.legacy.ts` that keeps the package's own name external, so
  `/legacy` re-exports the main entry: one copy of code and CSS. `vite.utils.ts` keeps
  `src/legacy/**` out of the main entry's types.
- **Exports.** `./legacy` and `"./dist/legacy": null`.
- **No deprecation yet.** `/legacy` re-exports the main entry by name, with no `@deprecated`
  notes. The commit has a `DEPRECATED` footer for the main entry's removal in 4.0.0.
- **Verify.** Use a scratch app with Vite and Jest 29.
- **Commit.** `feat(typography): …`, telling consumers they can move legacy imports to
  `/legacy` now.

### A2. Our own components to `/legacy` (patch, one commit per package)

- About 17 files in alert, expand, fileupload, form, layout, loader, menu and modal.
- `Label` users: `FileUpload.tsx:15`, `SegmentedControl.tsx:3`, `MediaCard.tsx:2`,
  `Pagination.tsx:6`.
- datepicker has no typography import in `src`. Remove the unused dependency in its own
  commit.
- **Commit bodies.** Each package's `fix` commit says that the package now imports
  `@entur/typography/legacy`, so tests need Jest 28 or newer, or Vitest. Consumers get this
  through a patch, not through the typography changelog.
- Add a `start:legacy` watch script. `yarn start` empties `dist`, which removes
  `dist/legacy` while the docs site imports from it.

### A3. Docs site and code playground on `/legacy`

Legacy imports in `apps/documentation` and `apps/code-playground` move to `/legacy`. Where
the docs site already uses the new components, keep them.

### A4. Migration skill

- **"Upgrade only" mode** covers:
  - imports
  - `jest.mock`
  - re-exports
  - Sass `@use`
  - the style paths (including `./dist/styles.css`)
  - the lint rule
- **Partial migration,** per folder or screen.
- **Advice:** upgrade all `@entur/*` packages together.
- **Compatibility.** The skill works against both 3.3 and 4.0, and `tools/verify-skills`
  passes.

### A5. Release phase A

Normal stable release, followed by the heads-up on Slack (see "Communication").

## Phase B: typography 4.0 (one PR)

One PR with one commit per package. It needs nothing from phase C.

Steps marked **non-blocking** run in parallel or after the release. They never hold back 4.0.

### B1. typography 4.0.0

- **Move the files.** Legacy `src/*.tsx` moves to `src/legacy/`, and `src/beta/*` moves to
  `src/`. `/beta` becomes a `@deprecated` re-export.
- **Deprecate `/legacy`.** Mark every export `@deprecated`, naming its replacement in the new
  typography. Use `export const X = _X` and type aliases, not `export *`, so the note
  reaches consumers.
- **One stylesheet with both new and legacy CSS** while `/legacy` exists. It covers
  `./styles`, `./dist/styles.css`, `./styles/no-base-tokens`,
  `./dist/styles.no-base-tokens.css` and `./beta/styles`.
  - Pull the legacy SCSS in from the main `index.scss`.
  - Remove the duplicates: `@font-face`, normalize, and the `componentVariables` `:root`
    block.
  - Keep `--eds-typography` set, because `warnAboutMissingStyles` reads it.
  - Make the CSS self-contained (`beta/index.tsx:7-8`).
- **Cascade layer (decision 13).** Wrap all typography CSS, legacy included, in `eds.reset`,
  `eds.base` and `eds.components`, and declare only that order. Token blocks stay unlayered.
  - Keep `font-weight: inherit` in the `*` reset. An app's element styles below `eds`, such
    as `h2 { font-weight: 700 }`, lose to it and need a class (ADR 18).
  - Deprecate `@entur/utils/styles/layers` with a Sass warning and add `eds` to its order.
    Update the layer names in the message of `warnAboutGlobalStyles.ts`.
- **Paths.** Keep `./fonts/*`, `./dist/styles.css` and `./dist/styles.no-base-tokens.css`.
- **Cleanup.** Remove `@beta Experimental`. `lint:styles` covers only the new SCSS.
- **menu.** `src/beta/Footer/Footer.tsx:4` imports `Link` from `/beta`; switch it to the main
  entry.
- **Playground.** In `packages-scope.ts`, drop the `*Beta` aliases and expose the legacy
  names under their own aliases for the Sanity examples. Update `.design-sync/umbrella.mjs`.
- **Docs files.** Delete `src/beta/README.md` and update `README.md`.
- **Commit.** `feat(typography)!: …`, with the replace command in the BREAKING body.
  Beta-scoped commits only produce a minor (`tools/conventional-changelog-entur/index.js:136-162`,
  ADR 5), so use the scope `typography`.

### B2. Docs and Sanity (published with the release)

- **Typography.** There are two published `componentDoc` documents named "Typography"
  (`3bb3e5cd…` legacy, `6aa8883a…` beta). Unpublish or redirect the legacy one, then remove
  `tag: "beta"` from the new one. Do both, and the migration guide, in one Sanity Content
  Release: each publish rebuilds the site, and in between two pages claim the same path or
  `/typography` gives a 404.
- **Redirect.** `/typography/beta` needs an entry in `firebase.json`. Firebase Hosting does
  not serve Gatsby's `createRedirect`.
- **Live examples in Sanity (non-blocking):** about 26 `Heading1`–`6`, 49 `Paragraph`,
  88 `Link` and 11 `Label`, plus 39 `/beta` imports. The playground's legacy aliases keep
  the old examples rendering, so they can be migrated after the release. Only examples
  that pass legacy-only props to `Link` or `Label` must be fixed before it: `Label as` on
  RadioPanel, CheckboxPanel and Popover, as of 2026-12-18.
- **Typography docs.** Rewrite them (see the "To document" list in PR 505).
- **Migration guide:**
  - the replace command and its edge cases
  - the lint rule
  - "upgrade all `@entur/*` together"
  - Jest 28+ or Vitest
  - the removal criteria and date
  - apps with their own layers: add `eds` to the order, below their overrides and above
    their resets. Apps without layers need to do nothing to upgrade.
  - an order line with our old names and no `eds` puts `eds` above every layer, so the
    reset beats the app's layered CSS, Tailwind utilities included
  - a host and micro frontends on 3.x and 4.x break each other's components: upgrade
    together, or the host declares `@layer core, eds, components;` first
  - internal libraries that peer on `@entur/typography` must import from `/legacy` first
  - global CSS and Tailwind 3 preflight beat the new components, also without layers, so
    they matter when the app moves to the new components

### B3. Skills for 4.0

- **Consumer skills.** Update `entur-web-development`, `entur-linje`,
  `entur-accessibility` and `entur-brand-design` to the main entry.
- **Migration skill.** Update the import paths in `migrate-typography`. Add a step that
  finds `@layer` declarations and `layer(…)` imports that use our old names, and adds `eds`
  to the order.
- **CSS layers reference.** Rewrite `entur-web-development/references/css-layers.md` for
  the `eds` layer, including the Tailwind v4 order.
- **Plugin marketplace.** Add `migrate-typography` to it, and move the pin when 4.0 is
  released (ADR 4).

### B4. Scanner (non-blocking)

Needed before we track the `/legacy` removal criteria, not before the release.

- **Subpaths after the move.** `generate-catalog.ts:165-199` finds subpaths through
  `src/<subpath>/index.tsx`. Check that it still finds `/legacy` and `/beta`, and give
  `/beta` an `src/beta/index.tsx`.
- **Legacy counts.** Check that 3.x consumers' legacy names are still counted.
- **`scanner-data` skill.** Update its rule "filter beta on `/beta`".

### B5. Release phase B

1. **Verify locally.** Use packed tarballs in a scratch app and in two consumer repos: one
   heavy legacy user and one beta user.
2. **Before the merge:** tell the owners of the repos that copied our old layer names, and
   of the host that loads micro frontends, what 4.0 does to their layer order.
3. **Release stable.** 3 to 4 is a normal major for Lerna. The merge deploys the docs site
   at once, so until step 4 the `/typography/beta` redirect leads to the old page.
4. **When the deploy of `main` is green and 4.0 is on npm,** publish the Sanity Content
   Release from B2. Publishing it before the deploy breaks the new page's examples, since
   the playground on the old `main` maps `@entur/typography` to the legacy components.
5. **After the rebuild:** check the redirect and Sandkasse on the published site.
6. **The same day:**
   - move the skills pin. Until it moves, the plugin's CSS layers guide still teaches the
     old order without `eds`.
   - post on Slack

## Phase C: no 0.x packages (one PR)

One PR with one commit per package. It can be released before or after phase B.

### C1. Release mechanics spike

**What we know:**

- On the stable path, Lerna turns a major on a 0.x package into a minor
  (`node_modules/lerna/dist/index.js:3858-3862`).
- An empty commit does not count as a change. Each 0.x package needs a commit that changes
  a file in its folder.

**What a dry run must settle** (`--no-git-tag-version --no-push`, in a scratch worktree):

- **How the 0.x packages reach 1.0.0, with a changelog.** The options:
  - a small script after `lerna version`
  - a `patch-package` patch of Lerna's 0.x rule
  - a one-off prerelease plus graduate
- **Documentation.** Write the chosen method into `.claude/commands/publish.md`. Align or
  remove the `prerelease-packages*` scripts.

### C2. 0.x to 1.0.0

- **utils.** Remove `useRandomId` and `@entur/utils/styles/layers` (deprecated in phase B: the
  `DEPRECATED` footer promises removal in 1.0.0). Remove the `./styles/layers` export too.
- **a11y, alert, chip, fileupload, loader, tab.** One commit per package, each with a `BREAKING
CHANGE` footer and a file change in the package (for example its README: "Stable API from
  1.0.0").

### C3. Release phase C

1. **Dry run.** It gives 1.0.0 for every package in the table.
2. **Release stable,** using the method from C1.
3. **Post on Slack.**

## Communication (Slack)

Drafts are written in Norwegian (Bokmål).

- **With phase A:**
  - what is coming, and when
  - `/legacy` exists now, so the replace can be done today with no visual change
  - the migration skill with partial migration
  - upgrade all `@entur/*` together
  - Jest 28+ or Vitest
  - where to ask questions
- **With 4.0:**
  - the changelog and migration guide
  - the removal criteria and date for `/legacy` and `/beta`
  - the `eds` layer, for teams with their own layers or Tailwind v4, and what happens when
    an order line with our old names leaves `eds` out
  - a host and its micro frontends move to 4.0 together
  - internal libraries that peer on `@entur/typography` first
  - Jest 28+ or Vitest, and `moduleResolution` `bundler`, `node16` or `nodenext`
- **With 1.0.0:** no packages are left on 0.x, and `useRandomId` and
  `@entur/utils/styles/layers` are gone.

## Figma (non-blocking, each change approved first)

Runs in parallel with phase B. Figma may lag behind the code for a while.

- **Variables file.** Rename "Βeta Typography variables" (it starts with a Greek Β).
- **"Beta" in names.** Remove it from Text, Heading, Body text, Label text and the page
  names.
- **Library updates.** Publish Tokens-Component, the typography variables and UI Beta, and
  accept the updates in the UI library.

## Afterwards (separate tasks)

- **Our own components.** Migrate them to the new typography, one PR per package. The
  inner-edge margins need a design decision.
- **Dev console warnings** for `/legacy`, once our own components are migrated.
- **Teams with CSS overrides.** Contact them.
- **New-app template.** Update it.
- **`/legacy` usage.** Track it in the scanner.
- **Next typography major.** Remove `/legacy` and `/beta`.
- **The other packages into `eds.components`.** Ship them layered, each with its next
  major. Until then, apps can wrap them with `layer(eds.components)`.

## Data notes

- **alert `info`/`error` stay.** They are used 465 times in 51 repos (`repo_prop_values`,
  2026-12-02). Revisit with a migration skill or a console warning before removing them.
- **The other deprecated values are also in use:** about 30 in form (`FeedbackText`,
  `TextField`) and about 20 in layout `Badge` (`info`/`danger`).
- **Who the `eds` layer affects.** 12 repos render the beta typography. Code search on
  their default branches, 2026-12-04:
  - 9 declare no `@layer`, so nothing changes for them.
  - 1 declares our full order and puts its reset in `core.reset`. Its own reset still
    sits below `eds`, but `eds` lands above all its declared layers, so the typography
    reset would beat anything it puts in `components`, `utilities` or `app`. It keeps
    working only while it has nothing there.
  - 1 uses Tailwind v4 and puts preflight in `core.reset`. It works only while the legacy
    CSS still creates `core` first. When the legacy reset moves to `eds`, the app must
    declare `core` before `eds`, or preflight beats the typography and Tailwind utilities.
  - 1 uses Tailwind v4 and its own `components` layer, but loads no beta CSS.
  - Not covered: `layer(…)` imports in 7 of the 9 repos (the search was rate-limited), and
    global styles from CSS-in-JS.
- **Legacy repos with our old order (2026-12-18).** Repos that don't render the beta
  typography can still declare our full order. One uses Tailwind 4 utilities in its
  `utilities` layer and no preflight. On 4.0, `eds` lands above `utilities`, so
  `* { font-weight: inherit }` and modern-normalize beat the utilities until it adds `eds`.
  It is also a micro frontend in a host on 3.3.
- **Shared names change without errors.** 60 of the 79 repos that import from the main
  entry use `Label`, `Link` or the lists (1,891 uses, latest scan). Without `margin`,
  `external` or `as` on `Label`, they still type-check on 4.0. That is almost every list.

## Verification

- **Every PR:**
  - `yarn build:packages`
  - `yarn typecheck`
  - `yarn test:single-run`
  - `yarn lint`
  - `lint:styles`
  - `tools/verify-skills`
  - main stays green between the chained PRs
- **Exports.** In a scratch app with packed tarballs (Vite and Jest 29):
  - `@entur/typography`, `/legacy`, `/beta`, `/styles`, `/dist/styles.css` and `/fonts/*`
    resolve
  - 3.x to 3.3 with the replace looks identical
  - 3.3 to 4.0 looks identical
- **CSS.** `./styles` has one `@font-face` set and one `:root` block, and `--eds-typography`
  is set. Every rule except the token blocks sits in an `eds.*` layer, and no other layer
  name appears.
- **Layers.** In a scratch app with Tailwind v4, `weight` on `Text` and a utility such as
  `mt-4` on `Text` both work, whichever file loads first.
- **Lerna (phase C).** A dry run gives the versions in the table, and the changelog for the stable
  version contains the BREAKING notes.
- **Docs site.** Check the typography pages, the old `/beta` URL and
  the Sanity examples in Chrome, after phases A and B.
- **Visual check.** FileUpload, SegmentedControl, MediaCard and Pagination are unchanged
  after A2.
- **Migration skill.** Run it in both modes on a consumer repo in a worktree.
