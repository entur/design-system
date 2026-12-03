# Plan: graduate the new typography and other long-lived betas

Epic ETU-82053, with ETU-82055 for the deprecation of the legacy typography. Temporary
document: delete it when the work is done. The decisions are recorded as ADRs 6–8 in
`doc/adr/`.

## Context

The new typography (`@entur/typography/beta`) is done: PRs 504–509 are merged, and the
migration skill is in `skills/migrate-typography/`. It is to become the official typography.
The legacy typography cannot simply be removed: consumers must be able to upgrade first and
migrate gradually.

In the same round we leave no package on 0.x and keep the number of majors as low as we can.
Graduating layout `Flex`/`Grid` and menu `Footer` needs no major, so it is a separate task
(see the end of this document).

Earlier input: `packages/typography/src/beta/README.md` (checklist) and the plan in the
`<details>` block of PR 505.

Scanner data from 2026-12-02 (130 repos scanned):

- 78 repos (about 2 266 files) import legacy typography from the main entry.
- 58 of them (656 files) use a name the new typography also uses: `Label`, `Link`,
  `ListItem`, `UnorderedList` or `NumberedList`.

## Decisions

1. **New typography in the main entry.** In 4.0.0, the main entry of `@entur/typography`
   exports only the new typography.
2. **All legacy typography moves to `@entur/typography/legacy`,** shared names included. Every
   export is `@deprecated`.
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
6. **Flex, Grid and Footer are a separate task.** Their graduation is a minor and can happen
   any time, so it stays off this round's critical path. It is little used (Flex in 4 repos,
   Grid in 3, Footer in 2) and changes no 0.x package.
7. **0.x packages go to 1.0.0:** a11y, alert, chip, fileupload, loader, tab and utils.
8. **`@entur/grid` is left as it is in this round.** It is removed and deprecated on npm in the
   separate task, once layout `Grid` is stable to point to.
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

## Expected versions

| Phase | Package                                           | Version                       |
| ----- | ------------------------------------------------- | ----------------------------- |
| A     | typography                                        | 3.3.0 (`/legacy`)             |
| A     | packages using legacy typography                  | patch (import path)           |
| B     | typography                                        | 4.0.0                         |
| B     | a11y, alert, chip, fileupload, loader, tab, utils | 1.0.0                         |
| B     | other packages                                    | patch (new dependency ranges) |

Both phases are released stable from main.

## Phase A: non-breaking groundwork

Chained PRs, one commit per package.

### A1. typography 3.3.0: add `/legacy`

- **New entry.** Add `src/legacy/index.tsx`, which re-exports the legacy components. The main
  entry is unchanged in 3.x.
- **Build.** Build `/legacy` like `/beta` (`vite.config.beta.ts`, `vite.utils.ts:41`).
- **Exports.** `./legacy` and `"./dist/legacy": null`.
- **Deprecation.** `@deprecated` must reach consumers. Use `export const X = _X` and type
  aliases, not `export *`.
- **Verify.** Use a scratch app with Vite and Jest 29.
- **Commit.** `feat(typography): …`, telling consumers they can move legacy imports to
  `/legacy` now.

### A2. Our own components to `/legacy` (patch, one commit per package)

- About 17 files in alert, expand, fileupload, form, layout, loader, menu and modal.
- `Label` users: `FileUpload.tsx:15`, `SegmentedControl.tsx:3`, `MediaCard.tsx:2`,
  `Pagination.tsx:6`.
- datepicker has no typography import in `src`. Remove the unused dependency in its own
  commit.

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

## Phase B: majors

Merge the B PRs one after another without releasing in between, then release them together.

### B0. Release mechanics spike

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
- **Commit scopes.** Beta-scoped commits only produce a minor
  (`tools/conventional-changelog-entur/index.js:136-162`, ADR 5). Use the scope
  `typography` and a `BREAKING CHANGE` footer.

### B1. typography 4.0.0

- **Move the files.** Legacy `src/*.tsx` moves to `src/legacy/`, and `src/beta/*` moves to
  `src/`. `/beta` becomes a `@deprecated` re-export.
- **One stylesheet with both new and legacy CSS** while `/legacy` exists. It covers
  `./styles`, `./dist/styles.css`, `./styles/no-base-tokens`,
  `./dist/styles.no-base-tokens.css` and `./beta/styles`.
  - Pull the legacy SCSS in from the main `index.scss`.
  - Remove the duplicates: `@font-face`, normalize, and the `componentVariables` `:root`
    block.
  - Keep `--eds-typography` set, because `warnAboutMissingStyles` reads it.
  - Make the CSS self-contained (`beta/index.tsx:7-8`).
- **Paths.** Keep `./fonts/*` and `./dist/*`.
- **Cleanup.** Remove `@beta Experimental`. `lint:styles` covers only the new SCSS.
- **menu.** `src/beta/Footer/Footer.tsx:4` imports `Link` from `/beta`; switch it to the main
  entry.
- **Playground.** In `packages-scope.ts`, drop the `*Beta` aliases and expose the legacy
  names under their own aliases for the Sanity examples. Update `.design-sync/umbrella.mjs`.
- **Docs files.** Delete `src/beta/README.md` and update `README.md`.
- **Commit.** `feat(typography)!: …`, with the replace command in the BREAKING body.

### B2. 0.x to 1.0.0

- **utils.** Remove `useRandomId`.
- **a11y, chip, fileupload, loader, tab.** One commit per package, each with a `BREAKING
CHANGE` footer and a file change in the package (for example its README: "Stable API from
  1.0.0").

### B3. Docs and Sanity (published with the release)

- **Typography.** There are two published `componentDoc` documents named "Typography"
  (`3bb3e5cd…` legacy, `6aa8883a…` beta). Unpublish or redirect the legacy one, then remove
  `tag: "beta"` from the new one.
- **Live examples in Sanity:** about 26 `Heading1`–`6`, 49 `Paragraph`, 88 `Link` and 11
  `Label`, plus 39 `/beta` imports.
- **Typography docs.** Rewrite them (see the "To document" list in PR 505).
- **Migration guide:**
  - the replace command and its edge cases
  - the lint rule
  - "upgrade all `@entur/*` together"
  - Jest 28+ or Vitest
  - the removal criteria and date

### B4. Skills for 4.0

- **Consumer skills.** Update `entur-web-development`, `entur-linje`,
  `entur-accessibility` and `entur-brand-design` to the main entry.
- **Migration skill.** Update the import paths in `migrate-typography`.
- **Plugin marketplace.** Add `migrate-typography` to it, and move the pin when 4.0 is
  released (ADR 4).

### B5. Scanner

- **Subpaths after the move.** `generate-catalog.ts:165-199` finds subpaths through
  `src/<subpath>/index.tsx`. Check that it still finds `/legacy` and `/beta`, and give
  `/beta` an `src/beta/index.tsx`.
- **Legacy counts.** Check that 3.x consumers' legacy names are still counted.
- **`scanner-data` skill.** Update its rule "filter beta on `/beta`".

### B6. Release phase B

1. **Verify locally.** Use packed tarballs in a scratch app and in two consumer repos: one
   heavy legacy user and one beta user.
2. **Release stable,** using the method from B0.
3. **The same day:**
   - publish the docs and Sanity changes
   - move the skills pin
   - post on Slack

## Communication (Slack)

Drafts are written in Norwegian (Bokmål).

- **With phase A:**
  - what is coming, and when
  - `/legacy` exists now, so the replace can be done today with no visual change
  - the migration skill with partial migration
  - there are no more 0.x packages
  - upgrade all `@entur/*` together
  - Jest 28+ or Vitest
  - where to ask questions
- **With 4.0:**
  - the changelog and migration guide
  - the removal criteria and date for `/legacy` and `/beta`

## Figma (each change approved first, done before 4.0)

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

## Separate task: graduate Flex, Grid and Footer (minor, any time)

Follows ADR 6. Needs no major, so it is not tied to this round.

- **Move the files.** Move `Flex`, `FlexSpacer`, `Grid`, `GridItem` and `Footer` out of
  `src/beta/`. `MAIN_DECLARATION_EXCLUDE` excludes `src/beta/**`, so without the move the
  main entry ships without types.
- **Main entry.** Export them from the package's main entry.
- **`/beta`.** It re-exports from the package itself (`@entur/layout`, `@entur/menu`), using
  `@deprecated` aliases. This avoids duplicate modules and CSS.
- **Code playground.** `apps/code-playground/src/components.ts:14-15` uses `export *` from
  both layout and layout/beta. Check for TS2308 and silently dropped names.
- **Commits.** `feat(layout): …`, `feat(menu): …`.

- **Docs and Sanity.** Remove `tag: "beta"` and redirect the `/beta` URLs. Point the old
  Footer redirect (`gatsby-node.js:381-384`) at the new URL.
- **Figma.** Remove the beta mark in Figma if it has one. Flex and Grid have no component
  in Figma, so nothing to change there.

- **Remove `@entur/grid`** afterwards. Delete `packages/grid` and update its users:
  - `apps/documentation/package.json`
  - `packages-scope.ts`
  - `apps/code-playground` (`package.json` and `src/index.scss:9`)
  - the skills
  - `tools/verify-skills`
  - `.design-sync`
- **Scanner.** It keeps `@entur/grid` so it can track consumers moving off it.
- **npm.** After the release, run `npm deprecate @entur/grid "…"`.

## Data notes

- **alert `info`/`error` stay.** They are used 465 times in 51 repos (`repo_prop_values`,
  2026-12-02). Revisit with a migration skill or a console warning before removing them.
- **The other deprecated values are also in use:** about 30 in form (`FeedbackText`,
  `TextField`) and about 20 in layout `Badge` (`info`/`danger`).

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
  is set.
- **Lerna.** A dry run gives the versions in the table, and the changelog for the stable
  version contains the BREAKING notes.
- **Docs site.** Check the typography pages, the old `/beta` URL and
  the Sanity examples in Chrome, once per phase.
- **Visual check.** FileUpload, SegmentedControl, MediaCard and Pagination are unchanged
  after A2.
- **Migration skill.** Run it in both modes on a consumer repo in a worktree.
