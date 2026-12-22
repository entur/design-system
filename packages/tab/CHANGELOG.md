# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.10.4](https://github.com/entur/design-system/compare/@entur/tab@0.10.3...@entur/tab@0.10.4) (2026-12-22)

### Entur Dependency Updates

- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [0.10.3](https://github.com/entur/design-system/compare/@entur/tab@0.10.2...@entur/tab@0.10.3) (2026-11-27)

### Entur Dependency Updates

- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

## [0.10.2](https://github.com/entur/design-system/compare/@entur/tab@0.10.1...@entur/tab@0.10.2) (2026-11-11)

### Bug Fixes

- **tab:** keep component types working with React 19 types ([fe7e411](https://github.com/entur/design-system/commit/fe7e411f50133cdadb7c38b36a489b64266c5bd0)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

## [0.10.1](https://github.com/entur/design-system/compare/@entur/tab@0.10.0...@entur/tab@0.10.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [0.10.0](https://github.com/entur/design-system/compare/@entur/tab@0.9.3...@entur/tab@0.10.0) (2026-10-28)

### Features

- **tab:** add a stylesheet without base tokens ([5042a94](https://github.com/entur/design-system/commit/5042a9400c8a65ee4a5c0f2b6a83361d3e6aaa60)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/tab/styles/no-base-tokens instead of @entur/tab/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [0.9.3](https://github.com/entur/design-system/compare/@entur/tab@0.9.2...@entur/tab@0.9.3) (2026-09-16)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [0.9.2](https://github.com/entur/design-system/compare/@entur/tab@0.9.1...@entur/tab@0.9.2) (2026-09-08)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [0.9.1](https://github.com/entur/design-system/compare/@entur/tab@0.9.0...@entur/tab@0.9.1) (2026-08-28)

### Bug Fixes

- **tab:** warn about mismatched indices when panels load lazily ([b8f354c](https://github.com/entur/design-system/commit/b8f354c79e45bd9a6bcb665a0e08e506fa4768a3)) ([#465](https://github.com/entur/design-system/pull/465))

  Tabs and panels that mount behind a Suspense boundary now trigger the
  index warnings right away. Before, the warning only showed up after
  switching tab, so markup that renders every panel at once looked fine
  in the console on load.

# [0.9.0](https://github.com/entur/design-system/compare/@entur/tab@0.8.2...@entur/tab@0.9.0) (2026-08-20)

### Features

- **tab:** let Tab and TabPanel take an explicit index ([72a1661](https://github.com/entur/design-system/commit/72a1661e902d75e0187e86c90a1e1ff916eabb42)) ([#450](https://github.com/entur/design-system/pull/450))

  Tabs and panels nested in fragments, wrapper elements or Suspense now get the
  index their position implies, instead of all belonging to the first tab. A
  panel that lives inside a component of your own takes an index prop.

  When the indices cannot line up, the console explains why and how to fix it:
  several tabs or panels on one index, a selected tab without a panel, or a
  panel no tab can reach.

## [0.8.2](https://github.com/entur/design-system/compare/@entur/tab@0.8.1...@entur/tab@0.8.2) (2026-08-13)

### Bug Fixes

- **tab/tab list:** keep arrow key navigation working inside shadow DOM ([db1bf7e](https://github.com/entur/design-system/commit/db1bf7ee93517f8ee02cc25e0f5381d45e76e021)) ([#446](https://github.com/entur/design-system/pull/446))

  Arrow keys, Home and End now move between tabs when the tab list is rendered inside a shadow root.

## [0.8.1](https://github.com/entur/design-system/compare/@entur/tab@0.8.0...@entur/tab@0.8.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [0.8.0](https://github.com/entur/design-system/compare/@entur/tab@0.7.2...@entur/tab@0.8.0) (2026-07-30)

### Bug Fixes

- **tab, expand, modal, utils:** fix React 18 type errors and clean up [@reach](https://github.com/reach) leftovers ([d29bedc](https://github.com/entur/design-system/commit/d29bedcdc2701a192e0cf39587a2928cae55191e)) ([#276](https://github.com/entur/design-system/pull/276))

  - Fix cloneElement TS errors in TabList and TabPanels by casting to `ReactElement<any>`
  - Suppress react-collapse type incompatibility with React 18 in BaseExpand
  - Remove dead --reach-tabs and --reach-dialog CSS custom properties
  - Update @types/react@18 and @types/react-dom@18 resolutions to match devDependencies
  - Remove unused React import in ConditionalWrapper (react-jsx handles it)

- **tab:** add Tab as prop test and fix type attribute for as='button' edge case ([2d79281](https://github.com/entur/design-system/commit/2d79281f6b224a425c57607e9579324bda9f867a)) ([#276](https://github.com/entur/design-system/pull/276))
- **tab:** remove React.FC in favor of typed function parameters ([6460121](https://github.com/entur/design-system/commit/6460121c7c9092c48d272e09bbf83fbc109d5f08)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

- **tab:** restore functional as prop in all tab components ([3590760](https://github.com/entur/design-system/commit/3590760b5104a09afd1a04498a450ce3a7d3b1a8)) ([#276](https://github.com/entur/design-system/pull/276))

  The as prop was previously accepted but silently ignored (\_as variable
  was never used). Now all 5 tab components (Tabs, TabList, Tab, TabPanel,
  TabPanels) properly render with the specified element type, consistent
  with 50+ other components in the design system that use the as prop.

  For Tab, type="button" is only set when rendering as the default button
  element to avoid invalid HTML attributes on non-button elements.

### Features

- **tab:** add exports field for ESM-compatible module resolution ([2138b30](https://github.com/entur/design-system/commit/2138b30c46a0272542a55bda52939f56bcc7fb76)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **tab:** replace @reach/tabs with native ARIA implementation ([9c28573](https://github.com/entur/design-system/commit/9c2857395510ffcb22cbd2b825c96c61f26d9f92)) ([#276](https://github.com/entur/design-system/pull/276))

  Replace @reach/tabs with zero-dependency implementation using React
  Context and WAI-ARIA tabs pattern. SSR-compatible via React useId().

  New features: keepMounted prop on TabPanels, aria-label/aria-labelledby
  on TabList, disabled tab support for polymorphic as prop.

- **tab:** require React 18, replace @reach/tabs with custom ARIA implementation ([987efe0](https://github.com/entur/design-system/commit/987efe0a3a50dda8a1d20d40767e1e45bd24becd)) ([#276](https://github.com/entur/design-system/pull/276))

  Removes @reach/tabs and replaces it with a custom accessible tab implementation
  using ARIA roles. All existing props and keyboard navigation are preserved.

### BREAKING CHANGES

- **tab:** undocumented deep imports into dist/ may break.
- **tab:** Stricter TypeScript types replace [key: string]: any.
  data-reach-\* attributes removed from DOM. Generated element IDs use new
  format.
- **tab:** Tab and TabPanel now get their index from their position among the
  children of TabList and TabPanels, instead of registering themselves in
  document order. Fragments, Suspense boundaries and plain elements are
  transparent, but a component of your own counts as one child whether it
  renders one tab or panel, several, or none — so panels behind a wrapper
  component share an index and open together, and a non-panel component next to
  the panels shifts every panel after it. Render each Tab and TabPanel directly
  from TabList and TabPanels, and put conditionals on a tab and its panel
  together. Development builds warn when the indices cannot line up.

- **tab:** require React 18, replace @reach/tabs with custom ARIA implementation

## [0.7.2](https://github.com/entur/design-system/compare/@entur/tab@0.7.1...@entur/tab@0.7.2) (2026-07-03)

### Entur Dependency Updates

- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [0.7.1](https://github.com/entur/design-system/compare/@entur/tab@0.7.0...@entur/tab@0.7.1) (2026-06-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

# [0.7.0](https://github.com/entur/design-system/compare/@entur/tab@0.6.6...@entur/tab@0.7.0) (2026-06-05)

### Features

- **tokens:** update primitive, semantic, base and component color tokens ([3ef6220](https://github.com/entur/design-system/commit/3ef622059143f24dcf7c94b19d4b7337fbac3508)) ([#349](https://github.com/entur/design-system/pull/349))

  Updates primitive, semantic, base and component-level color tokens.
  Visual changes affect alert, datepicker, loader, menu, tab, and travel
  components.

## [0.6.7](https://github.com/entur/design-system/compare/@entur/tab@0.6.6...@entur/tab@0.6.7) (2026-05-13)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [0.6.5](https://github.com/entur/design-system/compare/@entur/tab@0.6.4...@entur/tab@0.6.5) (2026-03-16)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [0.6.4](https://github.com/entur/design-system/compare/@entur/tab@0.6.3...@entur/tab@0.6.4) (2026-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))

## [0.6.3](https://github.com/entur/design-system/compare/@entur/tab@0.6.2...@entur/tab@0.6.3) (2026-01-28)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [0.6.2](https://github.com/entur/design-system/compare/@entur/tab@0.6.1...@entur/tab@0.6.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [0.6.0](https://github.com/entur/design-system/compare/@entur/tab@0.5.7...@entur/tab@0.6.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [0.5.7](https://github.com/entur/design-system/compare/@entur/tab@0.5.6...@entur/tab@0.5.7) (2025-09-30)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.2` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.5.5](https://github.com/entur/design-system/compare/@entur/tab@0.5.4...@entur/tab@0.5.5) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.5.4](https://github.com/entur/design-system/compare/@entur/tab@0.5.3...@entur/tab@0.5.4) (2025-05-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [0.5.3](https://github.com/entur/design-system/compare/@entur/tab@0.5.2...@entur/tab@0.5.3) (2025-03-24)

### Entur Dependency Updates

- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [0.5.2](https://github.com/entur/design-system/compare/@entur/tab@0.5.1...@entur/tab@0.5.2) (2025-03-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [0.5.1](https://github.com/entur/design-system/compare/@entur/tab@0.5.0...@entur/tab@0.5.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

# [0.5.0](https://github.com/entur/design-system/compare/@entur/tab@0.4.78...@entur/tab@0.5.0) (2025-01-24)

### Features

- **tab:** replace focus with focus-visible ([d746177](https://github.com/entur/design-system/commit/d746177dbcbcf442da61709bb27c54fcddf0adda)) ([#41](https://github.com/entur/design-system/pull/41))

## [0.4.78](https://github.com/entur/design-system/compare/@entur/tab@0.4.77...@entur/tab@0.4.78) (2025-01-15)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [0.4.77](https://github.com/entur/design-system/compare/@entur/tab@0.4.77-RC.0...@entur/tab@0.4.77) (2025-01-14)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [0.4.77-RC.0](https://github.com/entur/design-system/compare/@entur/tab@0.4.76...@entur/tab@0.4.77-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [0.4.76](https://github.com/entur/design-system/compare/@entur/tab@0.4.75...@entur/tab@0.4.76) (2024-11-12)

**Note:** Version bump only for package @entur/tab

## [0.4.75](https://github.com/entur/design-system/compare/@entur/tab@0.4.74...@entur/tab@0.4.75) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [0.4.74](https://github.com/entur/design-system/compare/@entur/tab@0.4.73...@entur/tab@0.4.74) (2024-10-03)

**Note:** Version bump only for package @entur/tab

## [0.4.73](https://github.com/entur/design-system/compare/@entur/tab@0.4.72...@entur/tab@0.4.73) (2024-09-10)

**Note:** Version bump only for package @entur/tab

## [0.4.72](https://github.com/entur/design-system/compare/@entur/tab@0.4.71...@entur/tab@0.4.72) (2024-08-28)

**Note:** Version bump only for package @entur/tab

## [0.4.71](https://github.com/entur/design-system/compare/@entur/tab@0.4.70...@entur/tab@0.4.71) (2024-08-12)

**Note:** Version bump only for package @entur/tab

## [0.4.70](https://github.com/entur/design-system/compare/@entur/tab@0.4.69...@entur/tab@0.4.70) (2024-07-11)

**Note:** Version bump only for package @entur/tab

## [0.4.69](https://github.com/entur/design-system/compare/@entur/tab@0.4.68...@entur/tab@0.4.69) (2024-06-11)

**Note:** Version bump only for package @entur/tab

## [0.4.68](https://github.com/entur/design-system/compare/@entur/tab@0.4.67...@entur/tab@0.4.68) (2024-05-07)

**Note:** Version bump only for package @entur/tab

## [0.4.67](https://github.com/entur/design-system/compare/@entur/tab@0.4.66...@entur/tab@0.4.67) (2024-04-22)

**Note:** Version bump only for package @entur/tab

## [0.4.66](https://github.com/entur/design-system/compare/@entur/tab@0.4.65...@entur/tab@0.4.66) (2024-04-18)

**Note:** Version bump only for package @entur/tab

## [0.4.65](https://github.com/entur/design-system/compare/@entur/tab@0.4.64...@entur/tab@0.4.65) (2024-04-18)

**Note:** Version bump only for package @entur/tab

## [0.4.64](https://github.com/entur/design-system/compare/@entur/tab@0.4.63...@entur/tab@0.4.64) (2024-04-12)

**Note:** Version bump only for package @entur/tab

## [0.4.63](https://github.com/entur/design-system/compare/@entur/tab@0.4.62...@entur/tab@0.4.63) (2024-04-11)

**Note:** Version bump only for package @entur/tab

## [0.4.62](https://github.com/entur/design-system/compare/@entur/tab@0.4.61...@entur/tab@0.4.62) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [0.4.61](https://github.com/entur/design-system/compare/@entur/tab@0.4.60...@entur/tab@0.4.61) (2024-03-27)

**Note:** Version bump only for package @entur/tab

## [0.4.60](https://github.com/entur/design-system/compare/@entur/tab@0.4.59...@entur/tab@0.4.60) (2024-03-21)

**Note:** Version bump only for package @entur/tab

## [0.4.59](https://github.com/entur/design-system/compare/@entur/tab@0.4.58...@entur/tab@0.4.59) (2024-03-06)

**Note:** Version bump only for package @entur/tab

## [0.4.58](https://github.com/entur/design-system/compare/@entur/tab@0.4.57...@entur/tab@0.4.58) (2024-01-24)

**Note:** Version bump only for package @entur/tab

## [0.4.57](https://github.com/entur/design-system/compare/@entur/tab@0.4.56...@entur/tab@0.4.57) (2023-12-22)

**Note:** Version bump only for package @entur/tab

## [0.4.56](https://github.com/entur/design-system/compare/@entur/tab@0.4.55...@entur/tab@0.4.56) (2023-12-18)

**Note:** Version bump only for package @entur/tab

## [0.4.54](https://github.com/entur/design-system/compare/@entur/tab@0.4.53...@entur/tab@0.4.54) (2023-10-23)

**Note:** Version bump only for package @entur/tab

## [0.4.53](https://github.com/entur/design-system/compare/@entur/tab@0.4.52...@entur/tab@0.4.53) (2023-09-08)

**Note:** Version bump only for package @entur/tab

## [0.4.52](https://github.com/entur/design-system/compare/@entur/tab@0.4.51...@entur/tab@0.4.52) (2023-08-28)

**Note:** Version bump only for package @entur/tab

## [0.4.51](https://github.com/entur/design-system/compare/@entur/tab@0.4.50...@entur/tab@0.4.51) (2023-07-19)

**Note:** Version bump only for package @entur/tab

## [0.4.50](https://github.com/entur/design-system/compare/@entur/tab@0.4.49...@entur/tab@0.4.50) (2023-07-19)

**Note:** Version bump only for package @entur/tab

## [0.4.49](https://github.com/entur/design-system/compare/@entur/tab@0.4.48...@entur/tab@0.4.49) (2023-07-18)

**Note:** Version bump only for package @entur/tab

## [0.4.48](https://github.com/entur/design-system/compare/@entur/tab@0.4.47...@entur/tab@0.4.48) (2023-04-21)

**Note:** Version bump only for package @entur/tab

## [0.4.47](https://github.com/entur/design-system/compare/@entur/tab@0.4.44...@entur/tab@0.4.47) (2023-04-13)

**Note:** Version bump only for package @entur/tab

## [0.4.46](https://github.com/entur/design-system/compare/@entur/tab@0.4.44...@entur/tab@0.4.46) (2023-04-05)

**Note:** Version bump only for package @entur/tab

## [0.4.45](https://github.com/entur/design-system/compare/@entur/tab@0.4.44...@entur/tab@0.4.45) (2023-04-04)

**Note:** Version bump only for package @entur/tab

## [0.4.44](https://github.com/entur/design-system/compare/@entur/tab@0.4.43...@entur/tab@0.4.44) (2023-03-27)

**Note:** Version bump only for package @entur/tab

## [0.4.43](https://github.com/entur/design-system/compare/@entur/tab@0.4.42...@entur/tab@0.4.43) (2023-03-13)

**Note:** Version bump only for package @entur/tab

## [0.4.42](https://github.com/entur/design-system/compare/@entur/tab@0.4.38...@entur/tab@0.4.42) (2023-02-17)

**Note:** Version bump only for package @entur/tab

## [0.4.41](https://github.com/entur/design-system/compare/@entur/tab@0.4.38...@entur/tab@0.4.41) (2023-02-15)

**Note:** Version bump only for package @entur/tab

## [0.4.40](https://github.com/entur/design-system/compare/@entur/tab@0.4.38...@entur/tab@0.4.40) (2023-02-15)

**Note:** Version bump only for package @entur/tab

## [0.4.39](https://github.com/entur/design-system/compare/@entur/tab@0.4.38...@entur/tab@0.4.39) (2023-02-09)

**Note:** Version bump only for package @entur/tab

## [0.4.38](https://github.com/entur/design-system/compare/@entur/tab@0.4.37...@entur/tab@0.4.38) (2023-02-02)

**Note:** Version bump only for package @entur/tab

## [0.4.36](https://github.com/entur/design-system/compare/@entur/tab@0.4.35...@entur/tab@0.4.36) (2023-01-19)

**Note:** Version bump only for package @entur/tab

## [0.4.35](https://github.com/entur/design-system/compare/@entur/tab@0.4.32...@entur/tab@0.4.35) (2022-12-09)

**Note:** Version bump only for package @entur/tab

## [0.4.34](https://github.com/entur/design-system/compare/@entur/tab@0.4.33...@entur/tab@0.4.34) (2022-11-24)

**Note:** Version bump only for package @entur/tab

## [0.4.33](https://github.com/entur/design-system/compare/@entur/tab@0.4.32...@entur/tab@0.4.33) (2022-10-31)

**Note:** Version bump only for package @entur/tab

## [0.4.32](https://github.com/entur/design-system/compare/@entur/tab@0.4.31...@entur/tab@0.4.32) (2022-08-31)

**Note:** Version bump only for package @entur/tab

## [0.4.31](https://github.com/entur/design-system/compare/@entur/tab@0.4.30...@entur/tab@0.4.31) (2022-08-24)

### Bug Fixes

- **tab panel:** remove unwanted tabindex=0 from tab panel ([21dc2ff](https://github.com/entur/design-system/commits/21dc2ffa96e1e8569fa36e6635e31db033089b58))

## [0.4.30](https://github.com/entur/design-system/compare/@entur/tab@0.4.29...@entur/tab@0.4.30) (2022-08-09)

**Note:** Version bump only for package @entur/tab

## [0.4.29](https://github.com/entur/design-system/compare/@entur/tab@0.4.28...@entur/tab@0.4.29) (2022-04-27)

**Note:** Version bump only for package @entur/tab

## [0.4.28](https://github.com/entur/design-system/compare/@entur/tab@0.4.27...@entur/tab@0.4.28) (2022-02-09)

**Note:** Version bump only for package @entur/tab

## [0.4.27](https://github.com/entur/design-system/compare/@entur/tab@0.4.26...@entur/tab@0.4.27) (2021-11-17)

**Note:** Version bump only for package @entur/tab

## [0.4.26](https://github.com/entur/design-system/compare/@entur/tab@0.4.25...@entur/tab@0.4.26) (2021-09-23)

### Bug Fixes

- **tab:** fix focus styling for tab ([463bf3f](https://github.com/entur/design-system/commits/463bf3f2fb5ff36b7ba7cae76eac6bc926b10d3b))

## [0.4.25](https://github.com/entur/design-system/compare/@entur/tab@0.4.24...@entur/tab@0.4.25) (2021-09-07)

### Bug Fixes

- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [0.4.24](https://github.com/entur/design-system/compare/@entur/tab@0.4.23...@entur/tab@0.4.24) (2021-06-25)

### Bug Fixes

- update dependencies ([39a9664](https://github.com/entur/design-system/commits/39a9664e0fa8f91bf15b35065af6550cd899950d))

## [0.4.23](https://github.com/entur/design-system/compare/@entur/tab@0.4.22...@entur/tab@0.4.23) (2021-06-04)

### Bug Fixes

- **tab:** fix tab panel focus styling in contrast ([001db19](https://github.com/entur/design-system/commits/001db19c15d641a42cd5995b17005399acda513b))

## [0.4.22](https://github.com/entur/design-system/compare/@entur/tab@0.4.21...@entur/tab@0.4.22) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [0.4.21](https://github.com/entur/design-system/compare/@entur/tab@0.4.20...@entur/tab@0.4.21) (2021-02-17)

**Note:** Version bump only for package @entur/tab

## [0.4.20](https://github.com/entur/design-system/compare/@entur/tab@0.4.19...@entur/tab@0.4.20) (2021-01-20)

**Note:** Version bump only for package @entur/tab

## [0.4.19](https://github.com/entur/design-system/compare/@entur/tab@0.4.18...@entur/tab@0.4.19) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))
- update dependencies ([89d385f](https://github.com/entur/design-system/commits/89d385f0900fd8dee36f46098620dc03d4ef998c))

## [0.4.18](https://github.com/entur/design-system/compare/@entur/tab@0.4.17...@entur/tab@0.4.18) (2020-12-04)

**Note:** Version bump only for package @entur/tab

## [0.4.17](https://github.com/entur/design-system/compare/@entur/tab@0.4.16...@entur/tab@0.4.17) (2020-11-26)

### Bug Fixes

- **tabs:** export typings for tab-components ([e245963](https://github.com/entur/design-system/commits/e2459634af621c3d2af90c0ecabdeb6d4b9eecb5))

## [0.4.16](https://github.com/entur/design-system/compare/@entur/tab@0.4.15...@entur/tab@0.4.16) (2020-10-16)

### Bug Fixes

- **tabs:** adjust height of tab buttons ([bc744f1](https://github.com/entur/design-system/commits/bc744f14d259ebf0bbd4a063f3350d90d7e6730b))

## [0.4.15](https://github.com/entur/design-system/compare/@entur/tab@0.4.14...@entur/tab@0.4.15) (2020-10-09)

**Note:** Version bump only for package @entur/tab

## [0.4.14](https://github.com/entur/design-system/compare/@entur/tab@0.4.13...@entur/tab@0.4.14) (2020-09-02)

**Note:** Version bump only for package @entur/tab

## [0.4.13](https://github.com/entur/design-system/compare/@entur/tab@0.4.12...@entur/tab@0.4.13) (2020-08-11)

**Note:** Version bump only for package @entur/tab

## [0.4.12](https://github.com/entur/design-system/compare/@entur/tab@0.4.11...@entur/tab@0.4.12) (2020-07-03)

**Note:** Version bump only for package @entur/tab

## [0.4.11](https://github.com/entur/design-system/compare/@entur/tab@0.4.10...@entur/tab@0.4.11) (2020-06-17)

**Note:** Version bump only for package @entur/tab

## [0.4.10](https://github.com/entur/design-system/compare/@entur/tab@0.4.9...@entur/tab@0.4.10) (2020-05-27)

**Note:** Version bump only for package @entur/tab

## [0.4.9](https://github.com/entur/design-system/compare/@entur/tab@0.4.8...@entur/tab@0.4.9) (2020-05-26)

### Bug Fixes

- fix insufficient prop in Tabs ([53fbecd](https://github.com/entur/design-system/commits/53fbecd33569294b09c4f57a0254a59e171a59f0))

## [0.4.8](https://github.com/entur/design-system/compare/@entur/tab@0.4.7...@entur/tab@0.4.8) (2020-05-20)

### Bug Fixes

- prop to remove active line, and min width adjustments for tab ([45e4e1b](https://github.com/entur/design-system/commits/45e4e1b4c60e0e94828c0144b9c16473e315eb54))

## [0.4.7](https://github.com/entur/design-system/compare/@entur/tab@0.4.6...@entur/tab@0.4.7) (2020-04-27)

**Note:** Version bump only for package @entur/tab

## [0.4.6](https://github.com/entur/design-system/compare/@entur/tab@0.4.5...@entur/tab@0.4.6) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [0.4.5](https://github.com/entur/design-system/compare/@entur/tab@0.4.4...@entur/tab@0.4.5) (2020-03-20)

**Note:** Version bump only for package @entur/tab

## [0.4.4](https://github.com/entur/design-system/compare/@entur/tab@0.4.3...@entur/tab@0.4.4) (2020-03-18)

**Note:** Version bump only for package @entur/tab

## [0.4.3](https://github.com/entur/design-system/compare/@entur/tab@0.4.2...@entur/tab@0.4.3) (2020-03-05)

### Bug Fixes

- fix focus bug inside tabpanel ([f09a866](https://github.com/entur/design-system/commits/f09a866393d3a60aadfd793f4a0f22d186bbeb30))

## [0.4.2](https://github.com/entur/design-system/compare/@entur/tab@0.4.1...@entur/tab@0.4.2) (2020-02-20)

**Note:** Version bump only for package @entur/tab

## [0.4.1](https://github.com/entur/design-system/compare/@entur/tab@0.4.0...@entur/tab@0.4.1) (2020-02-14)

### Bug Fixes

- decrease padding in tabpanels ([dbcdbfc](https://github.com/entur/design-system/commits/dbcdbfc04e22222a0a6cd3661f057928641ec586))
- remove focus styling on tabpanel click ([a87b2b5](https://github.com/entur/design-system/commits/a87b2b57f5718eeffe74ed53fff9a4d859818b21))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/tab@0.3.2...@entur/tab@0.4.0) (2020-02-12)

### Bug Fixes

- increase visibility of tabs in contrast ([c440679](https://github.com/entur/design-system/commits/c440679644d539d9cb06f1fb841635bfb792cc7d))

### Features

- fluid width spreading for tabslist ([1ebd20c](https://github.com/entur/design-system/commits/1ebd20cbbf63d166877cf993247a5fba51a2db10))

## [0.3.2](https://github.com/entur/design-system/compare/@entur/tab@0.3.1...@entur/tab@0.3.2) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.3.1](https://github.com/entur/design-system/compare/@entur/tab@0.3.0...@entur/tab@0.3.1) (2020-01-28)

**Note:** Version bump only for package @entur/tab

# [0.3.0](https://github.com/entur/design-system/compare/@entur/tab@0.2.5...@entur/tab@0.3.0) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

### Features

- new and improved styling, with added support for contrast ([9597fe2](https://github.com/entur/design-system/commits/9597fe2ae5cc1c6be4e30e7850e8cad6e6caf0c8))

## [0.2.5](https://github.com/entur/design-system/compare/@entur/tab@0.2.4...@entur/tab@0.2.5) (2020-01-14)

**Note:** Version bump only for package @entur/tab

## [0.2.4](https://github.com/entur/design-system/compare/@entur/tab@0.2.3...@entur/tab@0.2.4) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [0.2.3](https://github.com/entur/design-system/compare/@entur/tab@0.2.2...@entur/tab@0.2.3) (2020-01-06)

**Note:** Version bump only for package @entur/tab

## [0.2.2](https://github.com/entur/design-system/compare/@entur/tab@0.2.1...@entur/tab@0.2.2) (2019-11-29)

### Bug Fixes

- **TabPanels:** add slightly more horizontal padding to TabPanels ([e14b7ca](https://github.com/entur/design-system/commits/e14b7caafc92d119e80585aaaf92a83910a6d687))
- using new box shadow tokens ([9ff30bd](https://github.com/entur/design-system/commits/9ff30bd52ad2b6e6d770565684a05e15f0b0ba9a))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/tab@0.2.0...@entur/tab@0.2.1) (2019-11-28)

### Bug Fixes

- **Tab:** tweak design of selected tabs ([4420310](https://github.com/entur/design-system/commits/4420310e8710508a5615e481a88216fbca2239fa))

# 0.2.0 (2019-11-27)

### Bug Fixes

- **Tab:** fix issue with implicit margin in Safari ([da949cd](https://github.com/entur/design-system/commits/da949cd49904eadabc7c0241231fefe4cba148ee))

### Features

- **Tab:** new package - @entur/tab ([e2b0c87](https://github.com/entur/design-system/commits/e2b0c87893842daaf2e5a8979e65930384bf26ae))
