# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.17.1](https://github.com/entur/design-system/compare/@entur/utils@0.17.0...@entur/utils@0.17.1) (2026-12-22)

### Deprecations

- **utils:** `@entur/utils/styles/layers` will be removed in 1.0.0 of `@entur/utils`. Declare your own `@layer` order as the first statement of your first stylesheet, with `eds` above your resets and base styles and below your components and utilities, for example `@layer reset, base, eds, components, utilities;`. See https://github.com/entur/design-system/tree/main/skills/entur-web-development/references/css-layers.md

### Bug Fixes

- **utils:** put eds in the order of the deprecated styles/layers ([d3b6204](https://github.com/entur/design-system/commit/d3b6204e4a8e4697529ad101ee2a00b37769fdee)) ([#612](https://github.com/entur/design-system/pull/612))

  `@entur/utils/styles/layers` now has `eds` between `core` and
  `components`, so the typography 4.0 reset stays below your components.
  Sass prints a deprecation warning when you load it.

# [0.17.0](https://github.com/entur/design-system/compare/@entur/utils@0.16.0...@entur/utils@0.17.0) (2026-11-27)

### Features

- **utils:** add an enabled option to useOnEscape and keep surrounding modals open ([b8a6faa](https://github.com/entur/design-system/commit/b8a6faa849b8075d9ce971bd1263801d274863e8)) ([#580](https://github.com/entur/design-system/pull/580))

  `useOnEscape` now takes `{ enabled }` (default `true`). While disabled, it ignores Escape, so the key reaches a surrounding `Modal` or `<dialog>`.
  When it handles Escape, it now calls `preventDefault()`, so a surrounding `<dialog>` no longer closes on the same keypress. It ignores an Escape that an element inside has already default-prevented. No visual changes.

# [0.16.0](https://github.com/entur/design-system/compare/@entur/utils@0.15.4...@entur/utils@0.16.0) (2026-11-11)

### Bug Fixes

- **utils:** keep polymorphic prop types working with React 19 types ([4768ce6](https://github.com/entur/design-system/commit/4768ce63100dc9b78bb7d247a60b1014f63e3078)) ([#550](https://github.com/entur/design-system/pull/550))

  `PropsOf` and the polymorphic prop types built on it no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. On React 19 these types used to fail to compile or quietly turn into `any`, so invalid props on components with an `as` prop went unnoticed. They now type-check on both React 18 and 19.

  Requires `@types/react` 18.2.7 or newer. No runtime changes.

### Features

- **utils:** add forwardRefPolymorphic for components with an as prop ([79c9ee9](https://github.com/entur/design-system/commit/79c9ee9ab5dcf26941e4dc18f2b6da872a8e05be)) ([#555](https://github.com/entur/design-system/pull/555))

  `forwardRefPolymorphic` works like `React.forwardRef`, but lets you type the
  result with the component's own polymorphic call signature, so the `as` element
  type and its props are kept. Runtime behaviour is the same as `React.forwardRef`.
  The Entur packages now use it internally; their published types are unchanged.

## [0.15.4](https://github.com/entur/design-system/compare/@entur/utils@0.15.3...@entur/utils@0.15.4) (2026-11-02)

**Note:** Version bump only for package @entur/utils

## [0.15.3](https://github.com/entur/design-system/compare/@entur/utils@0.15.2...@entur/utils@0.15.3) (2026-10-28)

**Note:** Version bump only for package @entur/utils

## [0.15.2](https://github.com/entur/design-system/compare/@entur/utils@0.15.1...@entur/utils@0.15.2) (2026-09-16)

**Note:** Version bump only for package @entur/utils

## [0.15.1](https://github.com/entur/design-system/compare/@entur/utils@0.15.0...@entur/utils@0.15.1) (2026-09-08)

**Note:** Version bump only for package @entur/utils

# [0.15.0](https://github.com/entur/design-system/compare/@entur/utils@0.14.1...@entur/utils@0.15.0) (2026-08-13)

### Features

- **utils:** add getActiveElement for finding focus inside shadow DOM ([f67e2a3](https://github.com/entur/design-system/commit/f67e2a30ec772833911c0fd1b0cb29cc3aebd670)) ([#446](https://github.com/entur/design-system/pull/446))

  Comparing against document.activeElement fails inside shadow DOM, where
  it stops at the shadow host. This helper follows the chain into nested
  shadow roots and behaves identically outside shadow DOM. It returns null
  when there is no DOM, so it is safe to call during server rendering.

## [0.14.1](https://github.com/entur/design-system/compare/@entur/utils@0.14.0...@entur/utils@0.14.1) (2026-08-06)

**Note:** Version bump only for package @entur/utils

# [0.14.0](https://github.com/entur/design-system/compare/@entur/utils@0.13.6...@entur/utils@0.14.0) (2026-07-30)

### Bug Fixes

- **tab, expand, modal, utils:** fix React 18 type errors and clean up [@reach](https://github.com/reach) leftovers ([d29bedc](https://github.com/entur/design-system/commit/d29bedcdc2701a192e0cf39587a2928cae55191e)) ([#276](https://github.com/entur/design-system/pull/276))

  - Fix cloneElement TS errors in TabList and TabPanels by casting to `ReactElement<any>`
  - Suppress react-collapse type incompatibility with React 18 in BaseExpand
  - Remove dead --reach-tabs and --reach-dialog CSS custom properties
  - Update @types/react@18 and @types/react-dom@18 resolutions to match devDependencies
  - Remove unused React import in ConditionalWrapper (react-jsx handles it)

- **utils:** deprecate useRandomId in favor of React useId ([15dbaa4](https://github.com/entur/design-system/commit/15dbaa4e3636e33b8a3e698326593e25d8d266c9)) ([#276](https://github.com/entur/design-system/pull/276))
- **utils:** use React 18 useId() and useSyncExternalStore ([410887a](https://github.com/entur/design-system/commit/410887ae87a97269e936db42f4b2500ad25393e5)) ([#276](https://github.com/entur/design-system/pull/276))

  useRandomId now wraps useId() instead of Math.random(), which
  eliminates SSR hydration mismatches for all components generating
  HTML IDs (datepicker, dropdown, expand, form, menu, table, tooltip).

  useWindowDimensions now uses useSyncExternalStore with a server
  snapshot, making it concurrent-rendering safe and SSR-compatible.

### Features

- **utils:** require React 18 as minimum peer dependency ([0e96e91](https://github.com/entur/design-system/commit/0e96e9149904a394e8f02004c2065679872d3f98)) ([#276](https://github.com/entur/design-system/pull/276))
- **utils:** tighten exports field and remove dist/\* wildcard ([90dde47](https://github.com/entur/design-system/commit/90dde470681d6332982272c3e742a03d6614c8f4)) ([#276](https://github.com/entur/design-system/pull/276))

  Replaces ./dist/\* wildcard with explicit SCSS subpath entries.
  Adds ./styles/breakpoints and ./styles/color-utils as clean imports.
  Removes phantom ./styles export (no styles.css exists).
  Consumers no longer need bundler aliases for ESM resolution.

### BREAKING CHANGES

- **utils:** undocumented deep imports into dist/ may break.
- **utils:** require React 18 as minimum peer dependency

## [0.13.6](https://github.com/entur/design-system/compare/@entur/utils@0.13.5...@entur/utils@0.13.6) (2026-07-03)

**Note:** Version bump only for package @entur/utils

## [0.13.5](https://github.com/entur/design-system/compare/@entur/utils@0.13.3...@entur/utils@0.13.5) (2026-06-05)

**Note:** Version bump only for package @entur/utils

## [0.13.4](https://github.com/entur/design-system/compare/@entur/utils@0.13.3...@entur/utils@0.13.4) (2026-05-13)

**Note:** Version bump only for package @entur/utils

## [0.13.2](https://github.com/entur/design-system/compare/@entur/utils@0.13.1...@entur/utils@0.13.2) (2026-03-16)

**Note:** Version bump only for package @entur/utils

# [0.13.0](https://github.com/entur/design-system/compare/@entur/utils@0.12.5...@entur/utils@0.13.0) (2025-12-05)

### Features

- **utils:** add style util for css layers ([a3a04fc](https://github.com/entur/design-system/commit/a3a04fc636eaab2cc1727328b347ffecd49d8bb7)) ([#188](https://github.com/entur/design-system/pull/188))

## [0.12.4](https://github.com/entur/design-system/compare/@entur/utils@0.12.3...@entur/utils@0.12.4) (2025-08-29)

### Bug Fixes

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.12.3](https://github.com/entur/design-system/compare/@entur/utils@0.12.2...@entur/utils@0.12.3) (2025-03-24)

**Note:** Version bump only for package @entur/utils

## [0.12.2](https://github.com/entur/design-system/compare/@entur/utils@0.12.2-RC.0...@entur/utils@0.12.2) (2025-01-14)

**Note:** Version bump only for package @entur/utils

## [0.12.2-RC.0](https://github.com/entur/design-system/compare/@entur/utils@0.12.1...@entur/utils@0.12.2-RC.0) (2025-01-09)

**Note:** Version bump only for package @entur/utils

## [0.12.1](https://github.com/entur/design-system/compare/@entur/utils@0.12.0...@entur/utils@0.12.1) (2024-11-12)

**Note:** Version bump only for package @entur/utils

# [0.12.0](https://github.com/entur/design-system/compare/@entur/utils@0.11.2...@entur/utils@0.12.0) (2024-10-03)

### Features

- **utils:** add getNodeText utility function ([2be0a75](https://github.com/entur/design-system/commits/2be0a750eb1d07c841f2f0ddd49f68d2c6d95cea))

### Performance Improvements

- **overflow menu:** switch from @reach/menu to floating-ui for overflow menu functionality ([eebc701](https://github.com/entur/design-system/commits/eebc701c1683db6b2981d851b0832fa101c9e529))

### BREAKING CHANGES

- **overflow menu:** - position is deprecated in favor of placement. This is done to improve naming consistency

* onSelect is deprecated in overflowMenuLink, href should be used.
* as is removed from overflowMenuItem. Element is now based only on if item is an action or a link
* change from @reach/menu to floating-ui may lead to unknown changes, check where component is used

## [0.11.2](https://github.com/entur/design-system/compare/@entur/utils@0.11.1...@entur/utils@0.11.2) (2024-09-10)

### Performance Improvements

- **popover:** use floating-ui in popover instead of popper-js ([408b0f7](https://github.com/entur/design-system/commits/408b0f70d8ff0174dcdeedba9a228e3700bd6acb))

## [0.11.1](https://github.com/entur/design-system/compare/@entur/utils@0.11.0...@entur/utils@0.11.1) (2024-04-18)

**Note:** Version bump only for package @entur/utils

# [0.11.0](https://github.com/entur/design-system/compare/@entur/utils@0.10.1...@entur/utils@0.11.0) (2024-04-11)

### Features

- **utils:** add type variants to utils ([f215cc7](https://github.com/entur/design-system/commits/f215cc7fe306b1e6262c0cb55bd4296ab3d0be17))

## [0.10.1](https://github.com/entur/design-system/compare/@entur/utils@0.10.0...@entur/utils@0.10.1) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

# [0.10.0](https://github.com/entur/design-system/compare/@entur/utils@0.9.5...@entur/utils@0.10.0) (2024-01-24)

### Features

- **debounce util:** turn debounce into hook useDebounce which fixes incorrect behaviour ([72b1332](https://github.com/entur/design-system/commits/72b1332a41c918297280cc3fa61f9a5fa7e2a52e))

### BREAKING CHANGES

- **debounce util:** debounce is now named useDebounce

## [0.9.5](https://github.com/entur/design-system/compare/@entur/utils@0.9.4...@entur/utils@0.9.5) (2023-09-08)

**Note:** Version bump only for package @entur/utils

## [0.9.4](https://github.com/entur/design-system/compare/@entur/utils@0.9.3...@entur/utils@0.9.4) (2023-08-28)

### Bug Fixes

- **utils:** check for undefined window in useWindowDimensions ([5514833](https://github.com/entur/design-system/commits/551483389dd6ff675351004035e7e45320e5f4b2))

## [0.9.3](https://github.com/entur/design-system/compare/@entur/utils@0.9.2...@entur/utils@0.9.3) (2023-07-19)

### Reverts

- Revert "fix(style warnings): fix process is undefined bug" ([56d10cf](https://github.com/entur/design-system/commits/56d10cf984a445afbf629c9bdbfbfecd6dd600f4))

## [0.9.2](https://github.com/entur/design-system/compare/@entur/utils@0.9.1...@entur/utils@0.9.2) (2023-07-19)

### Bug Fixes

- **style warnings:** fix process is undefined bug ([c2d2192](https://github.com/entur/design-system/commits/c2d2192d398acad4df5724f1dcc92e50ef86fc3b))

## [0.9.1](https://github.com/entur/design-system/compare/@entur/utils@0.9.0...@entur/utils@0.9.1) (2023-07-18)

### Performance Improvements

- **style warnings:** disable warning about missing styles when running Jest tests ([986be3f](https://github.com/entur/design-system/commits/986be3f406082b3a19a4b9e4df4c66aecf51712d))

# [0.9.0](https://github.com/entur/design-system/compare/@entur/utils@0.6.0...@entur/utils@0.9.0) (2023-04-13)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([5c247f9](https://github.com/entur/design-system/commits/5c247f952d8dc00b2a17bc7a1ef83dcbcc4c7c71))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

# [0.8.0](https://github.com/entur/design-system/compare/@entur/utils@0.6.0...@entur/utils@0.8.0) (2023-04-05)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([5c247f9](https://github.com/entur/design-system/commits/5c247f952d8dc00b2a17bc7a1ef83dcbcc4c7c71))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

# [0.7.0](https://github.com/entur/design-system/compare/@entur/utils@0.6.0...@entur/utils@0.7.0) (2023-04-04)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([a29cd4c](https://github.com/entur/design-system/commits/a29cd4c9f8ac0115a48fac1ff85a072d3a3393d5))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

# [0.6.0](https://github.com/entur/design-system/compare/@entur/utils@0.5.5...@entur/utils@0.6.0) (2023-03-27)

### Features

- add useForceUpdate-hook ([02ddebf](https://github.com/entur/design-system/commits/02ddebf6bdd744132fd701b26b13b17dade9ff7c))

## [0.5.5](https://github.com/entur/design-system/compare/@entur/utils@0.5.1...@entur/utils@0.5.5) (2023-02-17)

### Bug Fixes

- **color utils:** fix scss function warning due to deprecation ([9b12004](https://github.com/entur/design-system/commits/9b1200409667e0a70a0b841867f2f06258ade61e))

## [0.5.4](https://github.com/entur/design-system/compare/@entur/utils@0.5.1...@entur/utils@0.5.4) (2023-02-15)

### Bug Fixes

- **color utils:** fix scss function warning due to deprecation ([9b12004](https://github.com/entur/design-system/commits/9b1200409667e0a70a0b841867f2f06258ade61e))

## [0.5.3](https://github.com/entur/design-system/compare/@entur/utils@0.5.1...@entur/utils@0.5.3) (2023-02-15)

### Bug Fixes

- **color utils:** fix scss function warning due to deprecation ([9b12004](https://github.com/entur/design-system/commits/9b1200409667e0a70a0b841867f2f06258ade61e))

## [0.5.2](https://github.com/entur/design-system/compare/@entur/utils@0.5.1...@entur/utils@0.5.2) (2023-02-09)

**Note:** Version bump only for package @entur/utils

## [0.5.1](https://github.com/entur/design-system/compare/@entur/utils@0.5.0...@entur/utils@0.5.1) (2023-02-02)

**Note:** Version bump only for package @entur/utils

## [0.4.9](https://github.com/entur/design-system/compare/@entur/utils@0.4.8...@entur/utils@0.4.9) (2023-01-19)

### Performance Improvements

- **button:** remove usage of react-polymorphic-types in favor of own implementation in button packa ([d15d852](https://github.com/entur/design-system/commits/d15d85245d7f7273f0700fafcef3201d4fa2e0ff))
- **layout:** remove usage of react-polymorphic-types in favor of own implementation in layout packa ([b7ada6d](https://github.com/entur/design-system/commits/b7ada6d7b9776cce86dea51f58c4b7ea0300451b))
- **packages:** remove all referenves to react-polymorphic-types npm-package ([e47a304](https://github.com/entur/design-system/commits/e47a304d87eb77adae5dd002e89f03026c7eadce))

## [0.4.8](https://github.com/entur/design-system/compare/@entur/utils@0.4.5...@entur/utils@0.4.8) (2022-12-09)

### Bug Fixes

- **style import warning:** remove ~ from import warning since it is deprecated ([c6a25fd](https://github.com/entur/design-system/commits/c6a25fde98ec2f2821f678c6175c797ad10b7185))

## [0.4.7](https://github.com/entur/design-system/compare/@entur/utils@0.4.6...@entur/utils@0.4.7) (2022-11-24)

**Note:** Version bump only for package @entur/utils

## [0.4.6](https://github.com/entur/design-system/compare/@entur/utils@0.4.5...@entur/utils@0.4.6) (2022-10-31)

### Bug Fixes

- **style import warning:** remove ~ from import warning since it is deprecated ([c6a25fd](https://github.com/entur/design-system/commits/c6a25fde98ec2f2821f678c6175c797ad10b7185))

# [0.5.0-RC.2](https://github.com/entur/design-system/compare/@entur/utils@0.5.0-RC.1...@entur/utils@0.5.0-RC.2) (2022-11-22)

### Bug Fixes

- **useOnEscape:** commit for force updating utils-packages for publishing ([4c1082c](https://github.com/entur/design-system/commits/4c1082c872a546c6c848aed2e2ae80e2d4599d11))

# [0.5.0-RC.1](https://github.com/entur/design-system/compare/@entur/utils@0.5.0-RC.0...@entur/utils@0.5.0-RC.1) (2022-11-21)

**Note:** Version bump only for package @entur/utils

# [0.5.0-RC.0](https://github.com/entur/design-system/compare/@entur/utils@0.5.0-alpha.0...@entur/utils@0.5.0-RC.0) (2022-11-21)

**Note:** Version bump only for package @entur/utils

# [0.5.0-alpha.0](https://github.com/entur/design-system/compare/@entur/utils@0.4.6-alpha.0...@entur/utils@0.5.0-alpha.0) (2022-10-26)

### Features

- **datepicker:** add i18y-wrapper to components for locale ([aed14fb](https://github.com/entur/design-system/commits/aed14fb32e789159b4021c8b740a8101b83228fa))
- **datepicker:** add modal view for calendar when using small screen widths ([05d9325](https://github.com/entur/design-system/commits/05d9325a83dbc8d7d2e62050e7d6bbecbe2f665e))

## [0.4.6-alpha.0](https://github.com/entur/design-system/compare/@entur/utils@0.4.5...@entur/utils@0.4.6-alpha.0) (2022-10-20)

### Bug Fixes

- **locale:** fix for locale not working ([0ff0912](https://github.com/entur/design-system/commits/0ff0912405e015abb50c9cb6103c5f9827d8bd7b))

## [0.4.5](https://github.com/entur/design-system/compare/@entur/utils@0.4.4...@entur/utils@0.4.5) (2022-08-31)

**Note:** Version bump only for package @entur/utils

## [0.4.4](https://github.com/entur/design-system/compare/@entur/utils@0.4.3...@entur/utils@0.4.4) (2022-08-24)

### Bug Fixes

- add parameter and return types ([861b878](https://github.com/entur/design-system/commits/861b8782b1fae34242d64371a8af7887ac545df6))

## [0.4.3](https://github.com/entur/design-system/compare/@entur/utils@0.4.2...@entur/utils@0.4.3) (2022-02-09)

**Note:** Version bump only for package @entur/utils

## [0.4.2](https://github.com/entur/design-system/compare/@entur/utils@0.4.1...@entur/utils@0.4.2) (2021-06-25)

### Bug Fixes

- update dependencies ([80b9175](https://github.com/entur/design-system/commits/80b9175b193d1154aa4ee6977c765e2c19b73415))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/utils@0.4.0...@entur/utils@0.4.1) (2021-02-17)

### Bug Fixes

- **dependency:** remove old polymorphism from dependencies ([c170645](https://github.com/entur/design-system/commits/c1706459b36048952e9ca14cc51148054bf12bdc))
- **polymorphic:** add new polymorphism dependency ([7bf79cc](https://github.com/entur/design-system/commits/7bf79cca1feccf7cfee11fc9f8ff1e5f1025a47f))
- **polymorphic:** remove old dependency as exports ([eb5f431](https://github.com/entur/design-system/commits/eb5f43171cdc8099f9479bd6a7210c0a5fa2daa4))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/utils@0.3.0...@entur/utils@0.4.0) (2020-12-04)

### Features

- add polymorphic component dependecy as export ([5384642](https://github.com/entur/design-system/commits/53846421f66f4b6193238d0d6cced8b09658d3b6))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/utils@0.2.9...@entur/utils@0.3.0) (2020-10-09)

### Features

- add useOnMount hook ([0f1fc26](https://github.com/entur/design-system/commits/0f1fc2658a1263179be80b656828cf6373834702))

## [0.2.9](https://github.com/entur/design-system/compare/@entur/utils@0.2.8...@entur/utils@0.2.9) (2020-06-17)

**Note:** Version bump only for package @entur/utils

## [0.2.8](https://github.com/entur/design-system/compare/@entur/utils@0.2.7...@entur/utils@0.2.8) (2020-05-27)

**Note:** Version bump only for package @entur/utils

## [0.2.7](https://github.com/entur/design-system/compare/@entur/utils@0.2.6...@entur/utils@0.2.7) (2020-05-26)

**Note:** Version bump only for package @entur/utils

## [0.2.6](https://github.com/entur/design-system/compare/@entur/utils@0.2.5...@entur/utils@0.2.6) (2020-05-20)

**Note:** Version bump only for package @entur/utils

## [0.2.5](https://github.com/entur/design-system/compare/@entur/utils@0.2.4...@entur/utils@0.2.5) (2020-04-27)

**Note:** Version bump only for package @entur/utils

## [0.2.4](https://github.com/entur/design-system/compare/@entur/utils@0.2.3...@entur/utils@0.2.4) (2020-04-23)

**Note:** Version bump only for package @entur/utils

## [0.2.3](https://github.com/entur/design-system/compare/@entur/utils@0.2.2...@entur/utils@0.2.3) (2020-02-05)

### Bug Fixes

- add new breakpoint mixin for new breakpoint token ([eb6cc7a](https://github.com/entur/design-system/commits/eb6cc7a63ff345e9835ab209f035dd2d615d20f8))
- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.2.2](https://github.com/entur/design-system/compare/@entur/utils@0.2.1...@entur/utils@0.2.2) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/utils@0.2.0...@entur/utils@0.2.1) (2020-01-14)

**Note:** Version bump only for package @entur/utils

# 0.2.0 (2020-01-08)

### Features

- add function to warn about missing style imports ([535e06c](https://github.com/entur/design-system/commits/535e06c627708c3c69b002ceacaeba36950915be))
