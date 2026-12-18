# AGENTS.md

Entur Linje — a React component library and design system monorepo. Published as scoped `@entur/*` npm packages with independent versioning.

## Entur Standards

Read and follow: https://github.com/entur/ai/blob/main/AGENTS.md

## Tech Stack

- **Monorepo:** Lerna (independent versioning) + Yarn 4.9.3 workspaces + Nx (task caching)
- **Build:** Vite (packages), Gatsby 5 (docs), Playroom (playground)
- **Language:** TypeScript 5.9, React 18, SCSS
- **Test:** Jest 29 + React Testing Library, Playwright (Chromium, Firefox, WebKit) for browser tests
- **Node:** 24.22.1 required

## Common Commands

```bash
yarn setup                    # Install deps + build all packages
yarn start:package [name]     # Watch mode for a package
yarn start:documentation      # Gatsby dev server
yarn build:packages           # Build all npm packages
yarn build:package [name]     # Build single package
yarn test                     # Run all tests (TZ=UTC)
yarn test:package [name]      # Test single package
yarn typecheck:packages       # Typecheck all packages but icons, tests included (after build:packages)
yarn typecheck:browser        # Typecheck browser tests and fixtures
yarn test:browser             # Run the browser accessibility suite
yarn lint                     # Lint all packages
yarn lint:fix                 # Auto-fix lint issues
```

## Testing Conventions

- Query by accessible role, label or text and assert consumer-visible behavior. Use `userEvent` for interactions; when `fireEvent` is needed, comment why.
- Cover the consumer prop contract (`className` merge, `style`, rest props, `ref`, `as`) with `describeComponentContract` from `tests/jest/componentContract.tsx`. In a CSS-based design system the class is the contract between props and styling, so assert modifier classes for props that only change styling.
- Keep regression tests for fixed bugs, even when they assert classes.
- Mark a reproduced component bug with `test.failing` and a comment linking its Jira issue, so CI reports when the bug is fixed. Never classify a jsdom limitation as a component bug.

Browser tests (Playwright, in Chromium, Firefox and WebKit) live in `tests/browser/` with a `.browser.ts` suffix so Jest does not collect them. They cover only what jsdom cannot: native dialog focus trapping and restoration, skip-link focus transfer, `inert`, and the B2B app template inside a shadow root. Do not mock native dialog or `inert` behavior. The fixture consumes built packages, so run `yarn build:packages` first. Install the browsers once with `yarn playwright install chromium firefox webkit`.

## Architecture

```
packages/       # 22 published @entur/* npm packages
  button/       # Example: @entur/button
  tokens/       # Design tokens (JS + SCSS generation)
  utils/        # Shared utilities and types
  icons/        # Icon components
  styles/       # Base styles
  ...           # alert, chip, datepicker, dropdown, expand, fileupload,
                # form, grid, layout, loader, menu, modal, tab, table,
                # tooltip, travel, typography, a11y
apps/
  documentation/    # Gatsby docs site (linje.entur.no)
  code-playground/  # Playroom for local component testing
  studio-linje/     # Sanity CMS studio
```

## Package Structure Convention

Each package under `packages/[name]/` follows this pattern:

```
src/
  [Component].tsx          # Main component
  [Component].test.tsx     # Co-located tests
  [Component].scss         # Styles (BEM with eds- prefix)
  [Variant].tsx            # Variant components (e.g. PrimaryButton.tsx)
  componentVariables.scss  # Token-to-CSS-variable mappings
  index.tsx                # Barrel exports
  index.scss               # Style barrel
vite.config.ts
jest.config.js
tsconfig.json
package.json
```

## HTML & Markup Principles

- **Minimize wrappers:** Avoid unnecessary wrapper elements. Prefer composing via the `as` prop (e.g. `<GridItem as={Footer}>`) over adding wrapping `<div>`s.
- **Semantic HTML5:** Use the correct element for the job — `<header>`, `<footer>`, `<nav>`, `<main>`, `<section>`, `<aside>`, etc. — rather than generic `<div>`s wherever semantics apply.

## Architecture & Patterns

- **Polymorphic components:** Many components accept an `as` prop for element composition (e.g. Button can render as `<a>`)
- **Forward refs:** Components that forward refs and have an `as` prop use `forwardRefPolymorphic` ([ADR 1](doc/adr/0001-polymorphic-forwardref.adoc))
- **CSS:** BEM naming with `eds-` prefix, SCSS modules, cascade layers via `@entur/utils/styles/layers`
- **Dual output:** Each package builds to ESM + CJS with separate CSS bundle and `.d.ts` files
- **Design tokens:** `@entur/tokens` provides shared tokens as CSS custom properties, SCSS variables, and JS exports
- **Internal exports:** A building block only other `@entur/*` packages use starts its JSDoc with `Internal: only for @entur/* packages, no semver guarantee.` Don't use `@internal` for it: `stripInternal` hides it from our other packages too ([ADR 3](doc/adr/0003-internal-exports.adoc))
- **Skill links:** Skill files link to each other with relative paths only, never to a branch on GitHub or to `llms-full.txt`. After a merge that changes `skills/`, move the `entur-linje` pin in entur/ai ([ADR 4](doc/adr/0004-skills-pinned-plugin.adoc))
- **Beta graduation:** A graduating component moves out of `src/beta/` into the main entry, and `/beta` keeps it as a `@deprecated` re-export until the next major ([ADR 6](doc/adr/0006-beta-graduation.adoc))
- **Legacy typography:** Our packages and apps import the old typography components from `@entur/typography/legacy`, never from the main entry ([ADR 7](doc/adr/0007-legacy-typography-entry.adoc))
- **Shadow DOM:** Components should keep working when an app renders them and their styles inside a shadow root. Read state from the component's own element or an ancestor, not from `<html>` alone, find elements through `getRootNode()`, and keep portals inside the root ([ADR 19](doc/adr/0019-components-work-in-a-shadow-root.adoc))
- **No 0.x versions:** Packages are published from 1.0.0. Put unstable components in the `/beta` entry instead of a 0.x version ([ADR 17](doc/adr/0017-no-zero-major.adoc))
- **Screen reader announcements:** A change is announced once, by the part that has focus. A button that changes a field without moving focus announces the new value in a `role="status"` region, only once the controlled value has that value. A mouse click on the button while the field has focus can still be read twice ([ADR 21](doc/adr/0021-announce-changes-once.adoc))
- **Screen reader text:** Text only screen readers hear has a Norwegian default and its own `*AriaLabel` prop to override it. `locale` changes formats, not this text. Exception: where React Aria already ships translated text, such as the calendar's month buttons, it may be used for other locales ([ADR 22](doc/adr/0022-norwegian-default-screen-reader-text.adoc))
- **Prop unions stay inline:** Write literal unions directly in the props type. `react-docgen-typescript` does not expand named aliases, so the props table on the docs site would show the alias name instead of the values. Derive the alias from the props type afterwards: `type TagVariant = NonNullable<TagOwnProps['variant']>`

## Formatting

Prettier: single quotes, trailing commas, semicolons, `arrowParens: avoid`, 80 char width (160 for SCSS). ESLint extends recommended + React + TypeScript rules.

## Code Comments

- **Default to none.** Comment only what the code cannot say itself: a non-obvious reason, a subtle bug being avoided, a spec or browser behaviour being worked around
- **Two lines at most**, and clear on first read. Short but vague is no better than long
- **Name the mechanism**, not the consequence: "removes the 4rem column the menu would have filled", not "or the content stays pushed aside"
- **Refer to identifiers, not positions.** `doSomething and doSomethingElse both save first`, never "these two" or "the call above"
- **Keep the register neutral and technical.** No figurative or conversational phrasing
- Never restate what the code does, or describe how it used to work

## Norwegian Text

Norwegian text — docs, JSDoc, error messages, PR descriptions, Jira issues — is Bokmål. Never Nynorsk.

Do not translate technical terms. Keep the English word when it is:

- the name of a prop, function, keyword, type, HTML element, or CSS feature (`children`, `ref`, `disabled`, `useEffect`, `aria-live`, `cascade layer`)
- a framework or platform concept a Norwegian developer would say in English anyway (`parent`, `state`, `hook`, `callback`, `default`, `token`, `wrapper`, `live region`)

Translate only ordinary words: component → komponent, page → side, button → knapp, width → bredde.

Inflect around the English term instead of Norwegianising it: `props`-ene, `prop`-en, `children`-en, `items`-prop-en. Never `proppene`, never a made-up Norwegian noun for something the API calls something else — the reader has to map the word back to the code.

Rule of thumb: if a Norwegian developer would say the English word out loud, keep the English word.

## Browser Testing

Jest runs in jsdom, which does no layout. Positioning, overflow, clipping, scrolling, focus and anything viewport-related can only be verified in a real browser. Verify UI changes in all three engines with [Playwright](https://playwright.dev): **Chromium, Firefox and WebKit** (the engine behind Safari).

**Setup, once per machine:**

```bash
npx playwright@1.48.2 install chromium firefox webkit
```

Playwright is not a dependency of this repo. Write test scripts outside the repo (e.g. a scratch directory) and install `playwright` there; they are throwaway and are not committed.

**Workflow:**

1. Build the changed packages with `yarn build:package [name]`. The code-playground imports packages from `dist`, not `src`.
2. Put the scenarios in `apps/code-playground/src/TestBench.tsx` and start `yarn start:code-playground` (port 9000).
3. Open `http://localhost:9000/preview/?code=<data>`, where `<data>` is `compressToEncodedURIComponent(JSON.stringify({ code: '<></>' }))` from `lz-string` (in `node_modules`). Use `<></>` as the code: `FrameComponent` already renders `TestBench`, so `<TestBench />` renders it twice.
4. Run the same script against `chromium`, `firefox` and `webkit` from `playwright`.
5. For bug fixes, run it against both the old and the fixed build. If the bug does not reproduce on the old build, the scenario does not cover the bug.
6. Check a mobile width (320px) as well as desktop.

**Gotchas:**

- Wait about 800ms after load before screenshots. The Playroom splash screen fades out over the page and dims it.
- `yarn build:package` empties `dist` while it builds, so the running playground can fail to compile in between. Touch `TestBench.tsx` to make it recompile, sometimes twice.
- `overflow` only clips an absolutely positioned descendant when the overflowing element is its containing block. Give clipping containers in scenarios `position: relative`, as real apps usually do, or the scenario passes even with the bug.

In the PR's Testing section, say which engines were tested. WebKit covers Safari's layout engine but is not the Safari app, so say so when real Safari was not used.

## Pull Requests

- Follow the template in [.github/pull_request_template.md](.github/pull_request_template.md).
- Read Copilot's review comments. Fix the valid ones and reply to each thread with the fix or why not, before asking for review.
- Copilot reviews a PR once by itself. After pushing fixes, request a new review with `gh pr edit <number> --add-reviewer @copilot` and repeat.

## Tasks and Plans

Jira is the source of truth for what to do and in which order. Plan documents in the repo and local plan files can be out of date.

- Before starting a step, read its Jira issue, and for a step in an epic, the epic's child issues. Read Jira as "Jira data" in [.claude/skills/uu-audit/SKILL.md](.claude/skills/uu-audit/SKILL.md) describes. Without Jira access, ask the maintainer. If a plan document disagrees with Jira, follow Jira and say so.
- Work needs a Jira issue. If there is none, draft one and say so. If a maintainer asked for the work, continue while they create it.
- When a plan changes or gains a step, draft the issue in Norwegian, and put its prefilled create link in the reply, built as "Jira links" in the uu-audit skill describes, so a maintainer can create it in one click.
- When a step's scope changes, say which Jira issue needs updating, and how.
- When drafting a new issue, say which status it should get: Analyse for requests from users, Backlog for work the team plans but will not start now, and Under arbeid for work the team starts right away or has already started.
- An issue that changes what consumers get from npm is done when the package is published, not when its PR is merged. Until then it stays in its current status. Changes that need no npm release, such as skills, repo setup, tooling, internal docs, the documentation site and the code playground, are done when merged.

## Decisions

Decisions are recorded as ADRs in [doc/adr/](doc/adr/), and repo terms in [doc/glossary.adoc](doc/glossary.adoc). What accessibility reviews got wrong is in [doc/accessibility-review-notes.adoc](doc/accessibility-review-notes.adoc): read it before reviewing accessibility, and add a line when a finding is rejected or corrected. The keys and screen reader output to expect per component are in [doc/accessibility-component-checks.adoc](doc/accessibility-component-checks.adoc), a recommendation, never a WCAG verdict.

- Before changing code an ADR applies to (see its **Applies to**), read the ADR. If the change goes against it, replace it with a new ADR in the same PR.
- Before a decision that spans packages, sets or changes a code pattern, changes the public API or is hard to reverse, suggest running `/grill-with-adr`.
- The repo is public: ADRs must not name consumers or people, link to internal systems or describe security details.

## Commit Conventions

Uses conventional-commits enforced by Commitizen + commitlint (Husky lints on push).

`yarn gc:format` is the standard way to commit (interactive Commitizen prompt). AI agents that cannot use interactive input should manually craft commit messages following this format:

```
type(scope): short description in imperative form

optional longer description

optional BREAKING CHANGE: and DEPRECATED: footers
```

- **type**: `fix`, `feat`, `chore`, `docs`, `refactor`, etc. Drives version bumps: `fix` → patch, `feat` → minor, `BREAKING CHANGE` → major. `fix` and `feat` are ONLY for code that affects consumers (i.e. within `packages/` or `skills/`). Use `test`, `refactor`, `chore`, etc. for non-consumer-facing changes.
- **scope**: `package/component` format in lowercase. For components inside a `beta/` directory, use `package/beta/component` (e.g. `layout/beta/sidebar`). Single component: `travel/travel tag`. Beta component: `layout/beta/sidebar`. Entire package: `travel`. Entire repo: `root`. Documentation site: `website`. Skills: `skills`. Multiple: `travel/travel tag, travel/travel header`.
- **short description**: one sentence, imperative form (e.g. "add new variant", not "added new variant").
- **Descriptions for `feat` and `fix`**: These end up in the changelog and are read by consumers. Keep them **consumer-focused** — explain what the change means for them and how to use it. Avoid internal technical details.
- **The longer description also lands in `CHANGELOG.md`**, indented under the entry, so write it for consumers too. Metadata trailers (`AI-assistant`, `Co-authored-by`, `Signed-off-by`, …) are stripped out.
- **Scopes with a `beta` segment get their own changelog sections** ("Features (beta)", "Bug Fixes (beta)", …), placed after the stable ones, so getting the scope right keeps beta changes out of the stable list.
- **Keep history granular.** One commit per logical step, so `git log` and `git blame` show how a change came about. Don't squash or rewrite `chore`, `refactor`, `test` or docs-site commits to tidy the history. Commits that land in the changelog are the exception, see [Changelogs](#changelogs).

Branch naming: start with Jira issue ID, e.g. `ETU-38373-branch-name`.

### Changelogs

`CHANGELOG.md` is generated at release time — never edit one by hand. Only `packages/*` is versioned; the private apps and tools are not, so they have no changelog. [tools/conventional-changelog-entur](tools/conventional-changelog-entur) is the preset, and [tools/changelog-dependency-updates](tools/changelog-dependency-updates) fills in the entries Lerna would leave as `**Note:** Version bump only for package …`. Skills have no versions either: the documentation site builds their changelog from the `feat(skills)` and `fix(skills)` commits on `main`, so those bodies are read by consumers too. Two rules for commit bodies follow from them:

- **Backtick every tag name.** `<dialog>`, `<details>`, `<Logo />` and type parameters such as `ReactElement<any>` are read as markdown wherever the changelog is: bare, `<details>` becomes an empty disclosure widget and everything after a `<dialog>` disappears into it.
- **Explain a shared change in that package's own commit.** A dependent package's entry links to the change and claims nothing about it, so which token moved, what it looks like now, and what a consumer should check belong in the `feat(tokens)`/`fix(tokens)` body that fifteen packages will point at. The same holds for `@entur/utils`, `@entur/icons` and anything else half the repo depends on. That includes saying so when a change is visually neutral — the generator never writes "No visual changes" itself.

The changelogs follow [Entur's changelog guidelines](https://entur.github.io/api-guidelines/changelogs.html) for installed interfaces. What that means here:

- **What is breaking is decided in [ADR 5](doc/adr/0005-public-interface.adoc).** Changing the public interface (exports, props, tokens, CSS variables listed in the docs, stylesheet entries, consumer `data-*` attributes, specificity and layers, prerequisites) is breaking. A public CSS variable is only read, with its default as fallback, never set by the component ([ADR 16](doc/adr/0016-documented-css-variables-are-public.adoc)). Changing `eds-*` classes or DOM structure is not, but the body names what moved. A visual change that can lower contrast, shift layout or change meaning gets a verdict in the PR.
- **Consumer-relevant is wider than breaking.** Class names, DOM structure, how a component looks (colour, size, spacing, radius) and accessibility behaviour (focus, keyboard, ARIA, what a screen reader announces) all go in the changelog. Tests, refactors, stories and the docs site do not; they use `test`, `refactor` or `chore`.
- **Be specific.** Name the component and the exact prop, class, token or value. Write the old behaviour in past tense and the new in present tense: "The field was cleared on blur. It now keeps its value." No "some", "might", "improved" or "updated styling".
- **A `BREAKING CHANGE` footer says what breaks, what to do, and what replaces it**, so a consumer can act without asking. "Structural changes might be breaking" tells them nothing. One footer per change. Link the migration skill or migration guide when there is one, and when the change was deprecated earlier, say in which version. commitlint warns about vague words such as "might" and "some".
- **Deprecate with a `DEPRECATED` footer that names the removal version**, for example `DEPRECATED: The small prop on TextField will be removed in 10.0.0. Use size="small" instead.` (backtick the names in the real footer). Removal happens in a major release ([ADR 5](doc/adr/0005-public-interface.adoc)). commitlint rejects a footer without "removed in" and a version, so a version that only says when the API was deprecated is not enough. The footer gets its own "Deprecations" section, so the deprecation is not hidden in a feature description. Commitizen has no prompt for it, so add it to the long description on its own line, or write the commit by hand.
- **The changelog lists what needs action first**: "BREAKING CHANGES", then "Deprecations", then fixes and features. That order comes from the preset; no need to put them first in the commit.
- **Fixing a bug, say when it was introduced** if you know: "since 9.1.0".
- **A published entry is never corrected by hand.** If it can mislead consumers, such as a wrong removal version or a missing breaking change, correct it in a new commit whose description links the version it corrects.
- **Fold changelog commits before merge.** While changelogs are generated from commits, a `feat`, `fix` or breaking change says only what ships: never add something in one commit and remove or rewrite it in a later one in the same PR. Everything else stays granular, see [Commit Conventions](#commit-conventions).

### AI Attribution

Do NOT use `Co-authored-by` trailers for AI tools — reserved for human collaborators.

When the majority of a commit's changes were produced by an AI tool, add:

```
AI-assistant: <tool> (<model>)
```

No trailer needed for minor AI assistance.

## Further Reading

Packages carry their own `AGENTS.md` where they need one:

- [packages/icons/AGENTS.md](packages/icons/AGENTS.md) — icon build pipeline, adding/renaming icons, SVG format
- [tools/changelog-dependency-updates/README.md](tools/changelog-dependency-updates/README.md) — how dependency-only changelog entries are generated, and what they deliberately do not claim
