# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.2.5](https://github.com/entur/design-system/compare/@entur/button@5.2.4...@entur/button@5.2.5) (2026-12-22)

### Entur Dependency Updates

- **@entur/loader:** `^0.9.4` → `^0.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#095-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [5.2.4](https://github.com/entur/design-system/compare/@entur/button@5.2.3...@entur/button@5.2.4) (2026-12-11)

### Entur Dependency Updates

- **@entur/loader:** `^0.9.3` → `^0.9.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#094-2026-12-11))

## [5.2.3](https://github.com/entur/design-system/compare/@entur/button@5.2.2...@entur/button@5.2.3) (2026-11-27)

### Entur Dependency Updates

- **@entur/loader:** `^0.9.2` → `^0.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#093-2026-11-27))
- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

## [5.2.2](https://github.com/entur/design-system/compare/@entur/button@5.2.1...@entur/button@5.2.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/loader:** `^0.9.1` → `^0.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#092-2026-11-11))
- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [5.2.1](https://github.com/entur/design-system/compare/@entur/button@5.2.0...@entur/button@5.2.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/loader:** `^0.9.0` → `^0.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#091-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [5.2.0](https://github.com/entur/design-system/compare/@entur/button@5.1.1...@entur/button@5.2.0) (2026-10-28)

### Features

- **button:** add a stylesheet without base tokens ([8e6f6ca](https://github.com/entur/design-system/commit/8e6f6ca402a58901eb03487d650369dc0e8b0692)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/button/styles/no-base-tokens instead of @entur/button/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [5.1.1](https://github.com/entur/design-system/compare/@entur/button@5.1.0...@entur/button@5.1.1) (2026-09-18)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.6` → `^0.8.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#087-2026-09-18))

# [5.1.0](https://github.com/entur/design-system/compare/@entur/button@5.0.5...@entur/button@5.1.0) (2026-09-16)

### Features

- **tokens:** update the colour export and regularise component token names ([a14a5fd](https://github.com/entur/design-system/commit/a14a5fd400a5fe9bb5d68db3201ea87ffce080ed)) ([#479](https://github.com/entur/design-system/pull/479))

  Twelve colours changed. Ten tokens moved from `Fill/Negative/Transparent` to
  `Fill/Negative/Accent` — Button `negative` hover, TableRow `error` and two
  unused base-panel tokens — and the DatePicker selected date changed fill.
  Check contrast if you have styled on top of any of those.

  Tag gets a full set of colour and size tokens for its redesign.

  Several tokens were renamed to the Fill/Stroke/Text shape the rest of the
  export uses. Each keeps its previous value, so BaseMenu, Dropdown and
  SideNavigation look exactly as before; their stylesheets are updated here:

  - `--components-form-basemenu-{border,text}` gained a `-default` suffix
  - `--components-menu-sidenavigation-{standard,contrast}-` renamed
    `background` to `fill-background`, `divide` to `stroke-divide`, `icon` to
    `icon-default`, `label` to `text-label` and `text` to `text-default`

  `--components-form-basemenu-border` and
  `--components-menu-sidenavigation-standard-background` keep their old names
  alongside the new ones, so overrides that use them still work.

## [5.0.5](https://github.com/entur/design-system/compare/@entur/button@5.0.4...@entur/button@5.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.4` → `^0.8.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#085-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [5.0.4](https://github.com/entur/design-system/compare/@entur/button@5.0.3...@entur/button@5.0.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.3` → `^0.8.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#084-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))

## [5.0.3](https://github.com/entur/design-system/compare/@entur/button@5.0.2...@entur/button@5.0.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.2` → `^0.8.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#083-2026-08-20))

## [5.0.2](https://github.com/entur/design-system/compare/@entur/button@5.0.1...@entur/button@5.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.1` → `^0.8.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#082-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [5.0.1](https://github.com/entur/design-system/compare/@entur/button@5.0.0...@entur/button@5.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/loader:** `^0.8.0` → `^0.8.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#081-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [5.0.0](https://github.com/entur/design-system/compare/@entur/button@4.0.11...@entur/button@5.0.0) (2026-07-30)

### Bug Fixes

- **button:** remove React.FC in favor of typed function parameters ([2d324cb](https://github.com/entur/design-system/commit/2d324cb78a38a718727d1c2a34c349d8a1a95ec4)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **button:** add exports field for ESM-compatible module resolution ([adef8ac](https://github.com/entur/design-system/commit/adef8accfa3c1786b37fb9ebe86a602461a1fa85)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **button:** require React 18 as minimum peer dependency ([95efab1](https://github.com/entur/design-system/commit/95efab17430d567d678f776d856740daccfc2523)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **button:** undocumented deep imports into dist/ may break.
- **button:** require React 18 as minimum peer dependency

## [4.0.11](https://github.com/entur/design-system/compare/@entur/button@4.0.10...@entur/button@4.0.11) (2026-07-03)

### Entur Dependency Updates

- **@entur/loader:** `^0.7.3` → `^0.7.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#074-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [4.0.10](https://github.com/entur/design-system/compare/@entur/button@4.0.8...@entur/button@4.0.10) (2026-06-22)

### Entur Dependency Updates

- **@entur/loader:** `^0.7.2` → `^0.7.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#073-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [4.0.9](https://github.com/entur/design-system/compare/@entur/button@4.0.8...@entur/button@4.0.9) (2026-06-08)

### Entur Dependency Updates

- **@entur/loader:** `^0.7.1` → `^0.7.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#072-2026-06-08))

## [4.0.8](https://github.com/entur/design-system/compare/@entur/button@4.0.7...@entur/button@4.0.8) (2026-06-08)

### Entur Dependency Updates

- **@entur/loader:** `^0.7.0` → `^0.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#071-2026-06-08))

## [4.0.7](https://github.com/entur/design-system/compare/@entur/button@4.0.5...@entur/button@4.0.7) (2026-06-05)

### Entur Dependency Updates

- **@entur/loader:** `^0.6.7` → `^0.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#070-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [4.0.6](https://github.com/entur/design-system/compare/@entur/button@4.0.5...@entur/button@4.0.6) (2026-05-13)

### Entur Dependency Updates

- **@entur/loader:** `^0.6.5` → `^0.6.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#067-2026-05-13))
- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [4.0.4](https://github.com/entur/design-system/compare/@entur/button@4.0.3...@entur/button@4.0.4) (2026-03-16)

### Entur Dependency Updates

- **@entur/loader:** `^0.6.4` → `^0.6.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#065-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [4.0.3](https://github.com/entur/design-system/compare/@entur/button@4.0.2...@entur/button@4.0.3) (2026-02-20)

### Entur Dependency Updates

- **@entur/loader:** `^0.6.3` → `^0.6.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#064-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))

## [4.0.2](https://github.com/entur/design-system/compare/@entur/button@4.0.1...@entur/button@4.0.2) (2026-01-28)

### Entur Dependency Updates

- **@entur/loader:** `^0.6.2` → `^0.6.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#063-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [4.0.1](https://github.com/entur/design-system/compare/@entur/button@4.0.0...@entur/button@4.0.1) (2026-01-23)

### Bug Fixes

- **button/square button:** size and disabled styles were not applied correctly ([563a5e6](https://github.com/entur/design-system/commit/563a5e66c4c862ec457700e83d04608c37694b3b))

# [4.0.0](https://github.com/entur/design-system/compare/@entur/button@3.4.1...@entur/button@4.0.0) (2026-01-23)

### Bug Fixes

- **button/button:** button overflow now results in elipsis instead of visual overflow ([26b7f80](https://github.com/entur/design-system/commit/26b7f805a6a390f819d5861a714c5546af2dd3cc)) ([#216](https://github.com/entur/design-system/pull/216))

### Code Refactoring

- **button/square button:** reduce specificity for all square button classes to 0,1,0 ([659a2d6](https://github.com/entur/design-system/commit/659a2d6b8de293028fe0e28020b38355c8230863)) ([#216](https://github.com/entur/design-system/pull/216))

  This makes loading and overriding the component more predictable.

### Features

- **button/button:** add support for dynamic typography size ([5c276ba](https://github.com/entur/design-system/commit/5c276ba1c13e399981a4ee771e3c1e016861b611)) ([#216](https://github.com/entur/design-system/pull/216))

  Use typographyTokens from @entur/typography if available.

- **button/button:** add support for view mode in button ([f4977bb](https://github.com/entur/design-system/commit/f4977bb18f5c542b8a8164d166e185029a5fc991)) ([#216](https://github.com/entur/design-system/pull/216))

  Button component will adapt based on data-view-mode being set to standard, compact or display.

- **button/button:** change minimum width for button to the same as button height ([147db46](https://github.com/entur/design-system/commit/147db46b5e4af4686dc3bcc6909b6e671c343ab4)) ([#216](https://github.com/entur/design-system/pull/216))

  This change makes button more customisable, allowing more compact usage.

- **button/button:** reduce css specificity for all button classes to 0,1,0 ([fd30648](https://github.com/entur/design-system/commit/fd3064829de8f48379961f1b460c4b9b7e873cba)) ([#216](https://github.com/entur/design-system/pull/216))
- **button/square button:** add size prop to square button components ([2eecf46](https://github.com/entur/design-system/commit/2eecf46cb7c70dff2eecc8915e93722e33ec3b11)) ([#216](https://github.com/entur/design-system/pull/216))

  Sizes available are "small", "medium" and "large". "medium" is default.

- **button/square button:** add support for view-mode in square button ([f3874c7](https://github.com/entur/design-system/commit/f3874c7676fbb9d27189b2afe35d6699ca40efd7)) ([#216](https://github.com/entur/design-system/pull/216))

  Square button components sizes will adapt based on data-view-mode
  being set to standard, compact or display.
  Border radius is updated to give a more round and playful design.

- **button/tertiary square button:** deprecate TertiarySquareButton ([96fd529](https://github.com/entur/design-system/commit/96fd529b599d78498319fd381c51425cfa3a133c)) ([#216](https://github.com/entur/design-system/pull/216))

  Use SecondarySquareButton with size="small" instead.

### BREAKING CHANGES

- **button/square button:** New class specificities could lead to visual changes if you override these classes.
- **button/button:** New specificity for classes could lead to visual changes if you have overridden
  button classes
- **button/button:** Buttons with short text are likely to shrink in size. Set `min-width: 9.5rem;` to
  preserve old behaviour.
- **button/button:** The new architecture could include small visual changes.

# [3.4.0](https://github.com/entur/design-system/compare/@entur/button@3.3.19...@entur/button@3.4.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [3.3.19](https://github.com/entur/design-system/compare/@entur/button@3.3.18...@entur/button@3.3.19) (2025-11-24)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.35` → `^0.5.36` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0536-2025-11-24))

## [3.3.18](https://github.com/entur/design-system/compare/@entur/button@3.3.17...@entur/button@3.3.18) (2025-10-20)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.34` → `^0.5.35` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0535-2025-10-20))

## [3.3.17](https://github.com/entur/design-system/compare/@entur/button@3.3.16...@entur/button@3.3.17) (2025-10-17)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.33` → `^0.5.34` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0534-2025-10-17))

## [3.3.16](https://github.com/entur/design-system/compare/@entur/button@3.3.15...@entur/button@3.3.16) (2025-09-30)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.32` → `^0.5.33` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0533-2025-09-30))
- **@entur/tokens:** `^3.19.3` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))

## [3.3.15](https://github.com/entur/design-system/compare/@entur/button@3.3.14...@entur/button@3.3.15) (2025-09-24)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.30` → `^0.5.32` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0532-2025-09-24))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [3.3.13](https://github.com/entur/design-system/compare/@entur/button@3.3.12...@entur/button@3.3.13) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [3.3.12](https://github.com/entur/design-system/compare/@entur/button@3.3.11...@entur/button@3.3.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.28` → `^0.5.29` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0529-2025-06-27))

## [3.3.11](https://github.com/entur/design-system/compare/@entur/button@3.3.10...@entur/button@3.3.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.27` → `^0.5.28` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0528-2025-06-17))

## [3.3.10](https://github.com/entur/design-system/compare/@entur/button@3.3.10-beta.0...@entur/button@3.3.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.27-beta.0` → `^0.5.27` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0527-2025-06-06))

## [3.3.10-beta.0](https://github.com/entur/design-system/compare/@entur/button@3.3.9...@entur/button@3.3.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.26` → `^0.5.27-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0527-beta0-2025-06-06))

## [3.3.9](https://github.com/entur/design-system/compare/@entur/button@3.3.8...@entur/button@3.3.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.25` → `^0.5.26` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0526-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [3.3.8](https://github.com/entur/design-system/compare/@entur/button@3.3.7...@entur/button@3.3.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.24` → `^0.5.25` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0525-2025-04-29))

## [3.3.7](https://github.com/entur/design-system/compare/@entur/button@3.3.6...@entur/button@3.3.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.23` → `^0.5.24` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0524-2025-04-29))

## [3.3.6](https://github.com/entur/design-system/compare/@entur/button@3.3.5...@entur/button@3.3.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.22` → `^0.5.23` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0523-2025-04-23))

## [3.3.5](https://github.com/entur/design-system/compare/@entur/button@3.3.4...@entur/button@3.3.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.21` → `^0.5.22` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0522-2025-04-11))

## [3.3.4](https://github.com/entur/design-system/compare/@entur/button@3.3.3...@entur/button@3.3.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.20` → `^0.5.21` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0521-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [3.3.3](https://github.com/entur/design-system/compare/@entur/button@3.3.2...@entur/button@3.3.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.19` → `^0.5.20` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0520-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [3.3.2](https://github.com/entur/design-system/compare/@entur/button@3.3.1...@entur/button@3.3.2) (2025-02-25)

### Bug Fixes

- **button:** fix text not centered when button element is a link (anchor) ([66c2769](https://github.com/entur/design-system/commit/66c2769e7b85d6da1a8a1978ca7932e3f080d3ee)) ([#60](https://github.com/entur/design-system/pull/60))

## [3.3.1](https://github.com/entur/design-system/compare/@entur/button@3.3.0...@entur/button@3.3.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.17` → `^0.5.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0518-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

# [3.3.0](https://github.com/entur/design-system/compare/@entur/button@3.2.38...@entur/button@3.3.0) (2025-01-24)

### Features

- **form:** replace focus-within to focus-visible ([af46088](https://github.com/entur/design-system/commit/af46088512b9b6e7f5e1141321950b8c9c7e94f4)) ([#41](https://github.com/entur/design-system/pull/41))

## [3.2.38](https://github.com/entur/design-system/compare/@entur/button@3.2.37...@entur/button@3.2.38) (2025-01-15)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.15` → `^0.5.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0516-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [3.2.37](https://github.com/entur/design-system/compare/@entur/button@3.2.37-RC.0...@entur/button@3.2.37) (2025-01-14)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.15-RC.0` → `^0.5.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0515-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [3.2.37-RC.0](https://github.com/entur/design-system/compare/@entur/button@3.2.36...@entur/button@3.2.37-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/loader:** `^0.5.14` → `^0.5.15-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/loader/CHANGELOG.md#0515-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [3.2.36](https://github.com/entur/design-system/compare/@entur/button@3.2.35...@entur/button@3.2.36) (2024-11-20)

**Note:** Version bump only for package @entur/button

## [3.2.35](https://github.com/entur/design-system/compare/@entur/button@3.2.34...@entur/button@3.2.35) (2024-11-12)

**Note:** Version bump only for package @entur/button

## [3.2.34](https://github.com/entur/design-system/compare/@entur/button@3.2.33...@entur/button@3.2.34) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [3.2.33](https://github.com/entur/design-system/compare/@entur/button@3.2.32...@entur/button@3.2.33) (2024-10-03)

**Note:** Version bump only for package @entur/button

## [3.2.32](https://github.com/entur/design-system/compare/@entur/button@3.2.31...@entur/button@3.2.32) (2024-09-19)

**Note:** Version bump only for package @entur/button

## [3.2.31](https://github.com/entur/design-system/compare/@entur/button@3.2.30...@entur/button@3.2.31) (2024-09-10)

**Note:** Version bump only for package @entur/button

## [3.2.30](https://github.com/entur/design-system/compare/@entur/button@3.2.29...@entur/button@3.2.30) (2024-08-28)

**Note:** Version bump only for package @entur/button

## [3.2.29](https://github.com/entur/design-system/compare/@entur/button@3.2.28...@entur/button@3.2.29) (2024-08-12)

**Note:** Version bump only for package @entur/button

## [3.2.28](https://github.com/entur/design-system/compare/@entur/button@3.2.27...@entur/button@3.2.28) (2024-07-11)

**Note:** Version bump only for package @entur/button

## [3.2.27](https://github.com/entur/design-system/compare/@entur/button@3.2.26...@entur/button@3.2.27) (2024-07-11)

**Note:** Version bump only for package @entur/button

## [3.2.26](https://github.com/entur/design-system/compare/@entur/button@3.2.25...@entur/button@3.2.26) (2024-06-11)

**Note:** Version bump only for package @entur/button

## [3.2.25](https://github.com/entur/design-system/compare/@entur/button@3.2.24...@entur/button@3.2.25) (2024-05-29)

**Note:** Version bump only for package @entur/button

## [3.2.24](https://github.com/entur/design-system/compare/@entur/button@3.2.23...@entur/button@3.2.24) (2024-05-21)

**Note:** Version bump only for package @entur/button

## [3.2.23](https://github.com/entur/design-system/compare/@entur/button@3.2.22...@entur/button@3.2.23) (2024-05-13)

**Note:** Version bump only for package @entur/button

## [3.2.22](https://github.com/entur/design-system/compare/@entur/button@3.2.21...@entur/button@3.2.22) (2024-05-07)

**Note:** Version bump only for package @entur/button

## [3.2.21](https://github.com/entur/design-system/compare/@entur/button@3.2.20...@entur/button@3.2.21) (2024-04-24)

**Note:** Version bump only for package @entur/button

## [3.2.20](https://github.com/entur/design-system/compare/@entur/button@3.2.19...@entur/button@3.2.20) (2024-04-22)

**Note:** Version bump only for package @entur/button

## [3.2.19](https://github.com/entur/design-system/compare/@entur/button@3.2.18...@entur/button@3.2.19) (2024-04-18)

**Note:** Version bump only for package @entur/button

## [3.2.18](https://github.com/entur/design-system/compare/@entur/button@3.2.17...@entur/button@3.2.18) (2024-04-18)

**Note:** Version bump only for package @entur/button

## [3.2.17](https://github.com/entur/design-system/compare/@entur/button@3.2.16...@entur/button@3.2.17) (2024-04-12)

**Note:** Version bump only for package @entur/button

## [3.2.16](https://github.com/entur/design-system/compare/@entur/button@3.2.15...@entur/button@3.2.16) (2024-04-11)

**Note:** Version bump only for package @entur/button

## [3.2.15](https://github.com/entur/design-system/compare/@entur/button@3.2.14...@entur/button@3.2.15) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [3.2.14](https://github.com/entur/design-system/compare/@entur/button@3.2.13...@entur/button@3.2.14) (2024-03-27)

**Note:** Version bump only for package @entur/button

## [3.2.13](https://github.com/entur/design-system/compare/@entur/button@3.2.12...@entur/button@3.2.13) (2024-03-25)

**Note:** Version bump only for package @entur/button

## [3.2.12](https://github.com/entur/design-system/compare/@entur/button@3.2.11...@entur/button@3.2.12) (2024-03-21)

**Note:** Version bump only for package @entur/button

## [3.2.11](https://github.com/entur/design-system/compare/@entur/button@3.2.10...@entur/button@3.2.11) (2024-03-06)

**Note:** Version bump only for package @entur/button

## [3.2.10](https://github.com/entur/design-system/compare/@entur/button@3.2.9...@entur/button@3.2.10) (2024-02-22)

### Bug Fixes

- **icon button:** fix incorrect size for size='medium' ([2823c56](https://github.com/entur/design-system/commits/2823c5687611e91b42a865ee741a5598a9ce349a))

## [3.2.9](https://github.com/entur/design-system/compare/@entur/button@3.2.8...@entur/button@3.2.9) (2024-02-12)

**Note:** Version bump only for package @entur/button

## [3.2.8](https://github.com/entur/design-system/compare/@entur/button@3.2.7...@entur/button@3.2.8) (2024-02-01)

**Note:** Version bump only for package @entur/button

## [3.2.7](https://github.com/entur/design-system/compare/@entur/button@3.2.6...@entur/button@3.2.7) (2024-01-24)

**Note:** Version bump only for package @entur/button

## [3.2.6](https://github.com/entur/design-system/compare/@entur/button@3.2.5...@entur/button@3.2.6) (2024-01-08)

### Bug Fixes

- **button:** from 1px to 2px border on iconbutton ([0e8ba64](https://github.com/entur/design-system/commits/0e8ba649f910cd115e2efd7b6dd2385694243dad))
- **iconbutton:** replaces border with outline ([ad8a877](https://github.com/entur/design-system/commits/ad8a877400388e5983263397791d81afec5b2212))

## [3.2.5](https://github.com/entur/design-system/compare/@entur/button@3.2.4...@entur/button@3.2.5) (2023-12-22)

**Note:** Version bump only for package @entur/button

## [3.2.4](https://github.com/entur/design-system/compare/@entur/button@3.2.3...@entur/button@3.2.4) (2023-12-18)

**Note:** Version bump only for package @entur/button

## [3.2.3](https://github.com/entur/design-system/compare/@entur/button@3.2.2...@entur/button@3.2.3) (2023-12-11)

**Note:** Version bump only for package @entur/button

## [3.2.1](https://github.com/entur/design-system/compare/@entur/button@3.2.0...@entur/button@3.2.1) (2023-12-04)

### Bug Fixes

- **square button:** fix incorrect required props ([206acd6](https://github.com/entur/design-system/commits/206acd6569b81c79a3b7c616993cfbde5724e1c1))

# [3.2.0](https://github.com/entur/design-system/compare/@entur/button@3.1.10...@entur/button@3.2.0) (2023-11-16)

### Features

- **button:** add new size option small ([841dfa6](https://github.com/entur/design-system/commits/841dfa6c6b59ec40259e8bccdc6296497fe48d9d))

## [3.1.10](https://github.com/entur/design-system/compare/@entur/button@3.1.9...@entur/button@3.1.10) (2023-10-30)

**Note:** Version bump only for package @entur/button

## [3.1.9](https://github.com/entur/design-system/compare/@entur/button@3.1.8...@entur/button@3.1.9) (2023-10-23)

**Note:** Version bump only for package @entur/button

## [3.1.8](https://github.com/entur/design-system/compare/@entur/button@3.1.7...@entur/button@3.1.8) (2023-10-11)

**Note:** Version bump only for package @entur/button

## [3.1.7](https://github.com/entur/design-system/compare/@entur/button@3.1.6...@entur/button@3.1.7) (2023-10-11)

**Note:** Version bump only for package @entur/button

## [3.1.6](https://github.com/entur/design-system/compare/@entur/button@3.1.5...@entur/button@3.1.6) (2023-10-06)

**Note:** Version bump only for package @entur/button

## [3.1.5](https://github.com/entur/design-system/compare/@entur/button@3.1.4...@entur/button@3.1.5) (2023-10-06)

**Note:** Version bump only for package @entur/button

## [3.1.4](https://github.com/entur/design-system/compare/@entur/button@3.1.2...@entur/button@3.1.4) (2023-09-25)

**Note:** Version bump only for package @entur/button

## [3.1.3](https://github.com/entur/design-system/compare/@entur/button@3.1.2...@entur/button@3.1.3) (2023-09-25)

**Note:** Version bump only for package @entur/button

## [3.1.2](https://github.com/entur/design-system/compare/@entur/button@3.1.1...@entur/button@3.1.2) (2023-09-08)

**Note:** Version bump only for package @entur/button

## [3.1.1](https://github.com/entur/design-system/compare/@entur/button@3.1.0...@entur/button@3.1.1) (2023-08-28)

**Note:** Version bump only for package @entur/button

## [3.0.13](https://github.com/entur/design-system/compare/@entur/button@3.0.12...@entur/button@3.0.13) (2023-08-10)

**Note:** Version bump only for package @entur/button

## [3.0.12](https://github.com/entur/design-system/compare/@entur/button@3.0.11...@entur/button@3.0.12) (2023-08-09)

**Note:** Version bump only for package @entur/button

## [3.0.11](https://github.com/entur/design-system/compare/@entur/button@3.0.10...@entur/button@3.0.11) (2023-07-19)

**Note:** Version bump only for package @entur/button

## [3.0.10](https://github.com/entur/design-system/compare/@entur/button@3.0.9...@entur/button@3.0.10) (2023-07-19)

**Note:** Version bump only for package @entur/button

## [3.0.9](https://github.com/entur/design-system/compare/@entur/button@3.0.8...@entur/button@3.0.9) (2023-07-18)

**Note:** Version bump only for package @entur/button

## [3.0.8](https://github.com/entur/design-system/compare/@entur/button@3.0.7...@entur/button@3.0.8) (2023-05-11)

**Note:** Version bump only for package @entur/button

## [3.0.7](https://github.com/entur/design-system/compare/@entur/button@3.0.6...@entur/button@3.0.7) (2023-04-21)

**Note:** Version bump only for package @entur/button

## [3.0.6](https://github.com/entur/design-system/compare/@entur/button@3.0.5...@entur/button@3.0.6) (2023-04-17)

### Bug Fixes

- **icon button:** hide icon in icon buttton from screen readers ([97aa171](https://github.com/entur/design-system/commits/97aa17131eb31049b178fc5472dd89b03779d8d0))

## [3.0.5](https://github.com/entur/design-system/compare/@entur/button@3.0.2...@entur/button@3.0.5) (2023-04-13)

**Note:** Version bump only for package @entur/button

## [3.0.4](https://github.com/entur/design-system/compare/@entur/button@3.0.2...@entur/button@3.0.4) (2023-04-05)

**Note:** Version bump only for package @entur/button

## [3.0.3](https://github.com/entur/design-system/compare/@entur/button@3.0.2...@entur/button@3.0.3) (2023-04-04)

**Note:** Version bump only for package @entur/button

## [3.0.2](https://github.com/entur/design-system/compare/@entur/button@3.0.1...@entur/button@3.0.2) (2023-03-27)

**Note:** Version bump only for package @entur/button

## [3.0.1](https://github.com/entur/design-system/compare/@entur/button@3.0.0...@entur/button@3.0.1) (2023-03-13)

**Note:** Version bump only for package @entur/button

# [3.0.0](https://github.com/entur/design-system/compare/@entur/button@2.10.15...@entur/button@3.0.0) (2023-03-07)

### Features

- **travel components:** add missing transport types and change transport names to match tokens ([ea24598](https://github.com/entur/design-system/commits/ea2459832d39a0d625e2d2419c3b57a4c94d46fe))

### BREAKING CHANGES

- **travel components:** tranpsort types 'scooter', 'bike', 'car' and 'foot' are deprecated and replaced with 'mobility',
  'bicycle', 'taxi' and 'walk'

## [2.10.15](https://github.com/entur/design-system/compare/@entur/button@2.10.14...@entur/button@2.10.15) (2023-03-03)

**Note:** Version bump only for package @entur/button

## [2.10.14](https://github.com/entur/design-system/compare/@entur/button@2.10.10...@entur/button@2.10.14) (2023-02-17)

**Note:** Version bump only for package @entur/button

## [2.10.13](https://github.com/entur/design-system/compare/@entur/button@2.10.10...@entur/button@2.10.13) (2023-02-15)

**Note:** Version bump only for package @entur/button

## [2.10.12](https://github.com/entur/design-system/compare/@entur/button@2.10.10...@entur/button@2.10.12) (2023-02-15)

**Note:** Version bump only for package @entur/button

## [2.10.11](https://github.com/entur/design-system/compare/@entur/button@2.10.10...@entur/button@2.10.11) (2023-02-09)

**Note:** Version bump only for package @entur/button

## [2.10.10](https://github.com/entur/design-system/compare/@entur/button@2.10.9...@entur/button@2.10.10) (2023-02-02)

**Note:** Version bump only for package @entur/button

## [2.10.8](https://github.com/entur/design-system/compare/@entur/button@2.10.7...@entur/button@2.10.8) (2023-01-19)

### Performance Improvements

- **button:** remove usage of react-polymorphic-types in favor of own implementation in button packa ([d15d852](https://github.com/entur/design-system/commits/d15d85245d7f7273f0700fafcef3201d4fa2e0ff))

## [2.10.7](https://github.com/entur/design-system/compare/@entur/button@2.10.4...@entur/button@2.10.7) (2022-12-09)

**Note:** Version bump only for package @entur/button

## [2.10.6](https://github.com/entur/design-system/compare/@entur/button@2.10.5...@entur/button@2.10.6) (2022-11-24)

**Note:** Version bump only for package @entur/button

## [2.10.5](https://github.com/entur/design-system/compare/@entur/button@2.10.4...@entur/button@2.10.5) (2022-10-31)

**Note:** Version bump only for package @entur/button

## [2.10.3](https://github.com/entur/design-system/compare/@entur/button@2.10.2...@entur/button@2.10.3) (2022-08-31)

**Note:** Version bump only for package @entur/button

## [2.10.2](https://github.com/entur/design-system/compare/@entur/button@2.10.1...@entur/button@2.10.2) (2022-08-24)

**Note:** Version bump only for package @entur/button

## [2.10.1](https://github.com/entur/design-system/compare/@entur/button@2.10.0...@entur/button@2.10.1) (2022-08-09)

**Note:** Version bump only for package @entur/button

# [2.10.0](https://github.com/entur/design-system/compare/@entur/button@2.9.0...@entur/button@2.10.0) (2022-06-28)

### Features

- **button:** add aria-label to button when loading ([50f325b](https://github.com/entur/design-system/commits/50f325be55954b2d9411178d5430c202adc078c9))

# [2.9.0](https://github.com/entur/design-system/compare/@entur/button@2.8.3...@entur/button@2.9.0) (2022-06-24)

### Features

- **floating button:** add visual indication for active state ([c794e4f](https://github.com/entur/design-system/commits/c794e4f831096da1a9ab4e25e62f4329e25e48ff))
- **icon button:** add cursor not-allowed to disabled icon button and add aria-label prop descriptio ([d7ab051](https://github.com/entur/design-system/commits/d7ab051d9a32a2879e243aee9e4620f3e23cb525))

## [2.8.3](https://github.com/entur/design-system/compare/@entur/button@2.8.2...@entur/button@2.8.3) (2022-06-02)

**Note:** Version bump only for package @entur/button

## [2.8.2](https://github.com/entur/design-system/compare/@entur/button@2.8.1...@entur/button@2.8.2) (2022-05-13)

**Note:** Version bump only for package @entur/button

## [2.8.1](https://github.com/entur/design-system/compare/@entur/button@2.8.0...@entur/button@2.8.1) (2022-04-27)

**Note:** Version bump only for package @entur/button

# [2.8.0](https://github.com/entur/design-system/compare/@entur/button@2.7.4...@entur/button@2.8.0) (2022-02-09)

### Features

- **square button:** add tertiary square button style ([fe083e3](https://github.com/entur/design-system/commits/fe083e3603cb3e037456f9485d5c71d4364d20ee))

## [2.7.4](https://github.com/entur/design-system/compare/@entur/button@2.7.3...@entur/button@2.7.4) (2021-11-17)

**Note:** Version bump only for package @entur/button

## [2.7.3](https://github.com/entur/design-system/compare/@entur/button@2.7.2...@entur/button@2.7.3) (2021-09-23)

**Note:** Version bump only for package @entur/button

## [2.7.2](https://github.com/entur/design-system/compare/@entur/button@2.7.1...@entur/button@2.7.2) (2021-09-13)

### Bug Fixes

- **iconbutton:** fix loading dots in contrast ([f0e4a46](https://github.com/entur/design-system/commits/f0e4a462ddb1bbd7f022b7528feea68627fc8da9))
- **tertiary button:** reduce min width of button ([a241d93](https://github.com/entur/design-system/commits/a241d9308488eb8a9a1d95ff400c2afe09e11143))

## [2.7.1](https://github.com/entur/design-system/compare/@entur/button@2.7.0...@entur/button@2.7.1) (2021-09-07)

### Bug Fixes

- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))
- **button:** adjust styling for disabled buttons ([edbae0e](https://github.com/entur/design-system/commits/edbae0edc8285352c11e402ca9c0d78d0a91bcd8))
- **button:** fix styling on disabled buttons in contrast ([951ed83](https://github.com/entur/design-system/commits/951ed83b2ae0194179cf307f069b9588c68150ec))

# [2.7.0](https://github.com/entur/design-system/compare/@entur/button@2.6.1...@entur/button@2.7.0) (2021-08-13)

### Features

- **tertiary button:** add loading prop to button ([d52150e](https://github.com/entur/design-system/commits/d52150ee26bd5cf7044bd0edacc61f9f53569d60))

## [2.6.1](https://github.com/entur/design-system/compare/@entur/button@2.6.0...@entur/button@2.6.1) (2021-06-25)

### Bug Fixes

- update dependencies ([8b7e866](https://github.com/entur/design-system/commits/8b7e8667a99df305ecbaefb0daebf7b8074f86e7))

# [2.6.0](https://github.com/entur/design-system/compare/@entur/button@2.5.2...@entur/button@2.6.0) (2021-05-05)

### Features

- **iconbutton:** add loading prop to iconbutton ([1738d37](https://github.com/entur/design-system/commits/1738d375a18fbbabf818f5c612d1ab793eb87464))

## [2.5.2](https://github.com/entur/design-system/compare/@entur/button@2.5.1...@entur/button@2.5.2) (2021-04-23)

### Bug Fixes

- **button:** use loading dots component if button is loading ([ccf02da](https://github.com/entur/design-system/commits/ccf02daf48e97211151c214898910eaa6669bacc))
- **iconbutton:** fix focus style for iconbutton ([ebf0649](https://github.com/entur/design-system/commits/ebf0649246da39ca5390cfc61b1c445fb7ca2d34))
- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [2.5.1](https://github.com/entur/design-system/compare/@entur/button@2.5.0...@entur/button@2.5.1) (2021-02-17)

### Bug Fixes

- **polymorphism:** update polymorphism dependency ([dc4c31d](https://github.com/entur/design-system/commits/dc4c31d8e891a46c1f0c1fbd0a6a026c1638accc))

# [2.5.0](https://github.com/entur/design-system/compare/@entur/button@2.4.2...@entur/button@2.5.0) (2021-01-29)

### Features

- **iconbutton:** add size prop ([aa8b36a](https://github.com/entur/design-system/commits/aa8b36a2ef5d3188b283df6f3963414671f1e9a9))

## [2.4.2](https://github.com/entur/design-system/compare/@entur/button@2.4.1...@entur/button@2.4.2) (2021-01-20)

**Note:** Version bump only for package @entur/button

## [2.4.1](https://github.com/entur/design-system/compare/@entur/button@2.4.0...@entur/button@2.4.1) (2021-01-13)

**Note:** Version bump only for package @entur/button

# [2.4.0](https://github.com/entur/design-system/compare/@entur/button@2.3.7...@entur/button@2.4.0) (2020-12-04)

### Bug Fixes

- **basesquarebutton:** improve typings ([3f17a89](https://github.com/entur/design-system/commits/3f17a8988504ad88b73007b2e96bceda018aa3ee))
- **button:** improve typings ([4d16703](https://github.com/entur/design-system/commits/4d16703d58e7a64d731890c637248be108463c7b))
- **iconbutton:** improve typings ([0039ca4](https://github.com/entur/design-system/commits/0039ca4e9ec23a6cc98d497694c21e8a36c397f9))
- **negativebutton:** improve typings ([b91041f](https://github.com/entur/design-system/commits/b91041f071a05f53b3915d6ec748aa244ed963c2))
- **primarybutton:** improve typings ([d01819e](https://github.com/entur/design-system/commits/d01819ec82b0a4056c10a787ce3eff29ce44c520))
- **secondarybutton:** improve typings ([e5eff74](https://github.com/entur/design-system/commits/e5eff74afcc6657023641096813a1702bfe218e9))
- **secondarysquarebutton:** improve typings ([10c9765](https://github.com/entur/design-system/commits/10c97655dfb33f8aca553598a2956b0134ba1ffc))
- **successbutton:** improve typings ([06b297f](https://github.com/entur/design-system/commits/06b297ffaf35169bc201786521c110325c9b6121))
- **successsquarebutton:** improve typings ([7359728](https://github.com/entur/design-system/commits/73597283dbddf078df744c4e061e630a9dc4c05d))
- **tertiarybutton:** improve typings ([4ba1abd](https://github.com/entur/design-system/commits/4ba1abd61ba4f143c5ee39b195780abe2120bbc8))

### Features

- **buttons:** add support for polymorphic component typings ([ed3c66b](https://github.com/entur/design-system/commits/ed3c66b074a6afb39f7b32bef4f7aac9aa019325))

## [2.3.7](https://github.com/entur/design-system/compare/@entur/button@2.3.6...@entur/button@2.3.7) (2020-11-10)

### Bug Fixes

- **floating button:** adjust horizontal padding ([857bdee](https://github.com/entur/design-system/commits/857bdee64bbfcf13bd1ee6dc0eee39da1c4995d1))

## [2.3.6](https://github.com/entur/design-system/compare/@entur/button@2.3.5...@entur/button@2.3.6) (2020-10-28)

### Bug Fixes

- **floatingbutton:** adjust height of floating buttons ([6e983a9](https://github.com/entur/design-system/commits/6e983a99fd9650a60262e173e1fd785291bd7dc2))

## [2.3.5](https://github.com/entur/design-system/compare/@entur/button@2.3.4...@entur/button@2.3.5) (2020-10-23)

### Bug Fixes

- **iconbutton:** adjust size to 32px ([45dabc8](https://github.com/entur/design-system/commits/45dabc8670fd3420088de8c523686fde86298cfd))

## [2.3.4](https://github.com/entur/design-system/compare/@entur/button@2.3.3...@entur/button@2.3.4) (2020-10-09)

### Bug Fixes

- **button:** increase button height to accomodate for new inputs ([7ebd5a9](https://github.com/entur/design-system/commits/7ebd5a9f914a6306c88d1ac8273c31514e93c45b))

## [2.3.3](https://github.com/entur/design-system/compare/@entur/button@2.3.2...@entur/button@2.3.3) (2020-09-02)

### Bug Fixes

- **tertiary button:** fix padding when tertiary button is link ([670504d](https://github.com/entur/design-system/commits/670504ddcc55d1c33da59089339d2ff8856d224d))

## [2.3.2](https://github.com/entur/design-system/compare/@entur/button@2.3.1...@entur/button@2.3.2) (2020-08-11)

**Note:** Version bump only for package @entur/button

## [2.3.1](https://github.com/entur/design-system/compare/@entur/button@2.3.0...@entur/button@2.3.1) (2020-07-09)

### Bug Fixes

- lock height and width of icon button ([fa74a1b](https://github.com/entur/design-system/commits/fa74a1baaa1e9bbae7fb8a7758e405ae548e3f2e))

# [2.3.0](https://github.com/entur/design-system/compare/@entur/button@2.2.11...@entur/button@2.3.0) (2020-07-03)

### Features

- add forwardref for squarebuttons ([bb118a1](https://github.com/entur/design-system/commits/bb118a15f07706773273ca2009bb6e338d599d27))

## [2.2.11](https://github.com/entur/design-system/compare/@entur/button@2.2.10...@entur/button@2.2.11) (2020-06-17)

### Bug Fixes

- fix wrong definition of forward referencing ([e5cad92](https://github.com/entur/design-system/commits/e5cad92c59bc6453ab4dbe9a18c4c7e42dd7e00d))

## [2.2.10](https://github.com/entur/design-system/compare/@entur/button@2.2.9...@entur/button@2.2.10) (2020-05-27)

**Note:** Version bump only for package @entur/button

## [2.2.9](https://github.com/entur/design-system/compare/@entur/button@2.2.8...@entur/button@2.2.9) (2020-05-26)

### Bug Fixes

- new styling for iconbutton ([84fe6b8](https://github.com/entur/design-system/commits/84fe6b8bca8ecd76303995d0b9804cc1517845c5))

## [2.2.8](https://github.com/entur/design-system/compare/@entur/button@2.2.7...@entur/button@2.2.8) (2020-05-20)

### Bug Fixes

- fix padding bug for link buttons ([119e33a](https://github.com/entur/design-system/commits/119e33a8d2c9c649e16328378b7e95ce9aa7d3bb))

## [2.2.7](https://github.com/entur/design-system/compare/@entur/button@2.2.6...@entur/button@2.2.7) (2020-04-27)

**Note:** Version bump only for package @entur/button

## [2.2.6](https://github.com/entur/design-system/compare/@entur/button@2.2.5...@entur/button@2.2.6) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [2.2.5](https://github.com/entur/design-system/compare/@entur/button@2.2.4...@entur/button@2.2.5) (2020-04-08)

### Bug Fixes

- adding forward referencing for iconbutton ([472dac0](https://github.com/entur/design-system/commits/472dac0ad13b7e886cedec8a3a4fe8f88295d8b3))

## [2.2.4](https://github.com/entur/design-system/compare/@entur/button@2.2.2...@entur/button@2.2.4) (2020-03-25)

### Bug Fixes

- fix for disability state for iconbutton ([2550062](https://github.com/entur/design-system/commits/2550062988a0deb5ea2dfccddabbd6202fa5be66))

## [2.2.3](https://github.com/entur/design-system/compare/@entur/button@2.2.2...@entur/button@2.2.3) (2020-03-25)

### Bug Fixes

- fix for disability state for iconbutton ([2550062](https://github.com/entur/design-system/commits/2550062988a0deb5ea2dfccddabbd6202fa5be66))

## [2.2.2](https://github.com/entur/design-system/compare/@entur/button@2.2.1...@entur/button@2.2.2) (2020-03-20)

### Bug Fixes

- improving disabled functionality of iconbutton ([bc76650](https://github.com/entur/design-system/commits/bc76650c2c9c368b03c94e892f60c34b6d84a7c4))

## [2.2.1](https://github.com/entur/design-system/compare/@entur/button@2.2.0...@entur/button@2.2.1) (2020-03-18)

### Bug Fixes

- add support for loading and disabled to square buttons ([b25ffa0](https://github.com/entur/design-system/commits/b25ffa0d9e692e8c7e0d3ba961fa67a0a840835a))
- update to use new shadow tokens ([37dfe1c](https://github.com/entur/design-system/commits/37dfe1c887cbb0357609bbc482ee8a306ba91d20))

# [2.2.0](https://github.com/entur/design-system/compare/@entur/button@2.1.4...@entur/button@2.2.0) (2020-03-05)

### Bug Fixes

- fix square button focus styling ([803ffd1](https://github.com/entur/design-system/commits/803ffd139faaea4cc222cf0a6ae163f1d646c7d6))

### Features

- **iconbutton:** add iconbutton component ([81e966f](https://github.com/entur/design-system/commits/81e966f3be5cac8605a26abe7f558aeb3682aa1c))

## [2.1.4](https://github.com/entur/design-system/compare/@entur/button@2.1.3...@entur/button@2.1.4) (2020-02-20)

**Note:** Version bump only for package @entur/button

## [2.1.3](https://github.com/entur/design-system/compare/@entur/button@2.1.2...@entur/button@2.1.3) (2020-02-14)

### Bug Fixes

- fix padding for button as link as size=large ([4b6757b](https://github.com/entur/design-system/commits/4b6757b0dd6fce0e5e7f12629849e4f5ce8ea561))

## [2.1.2](https://github.com/entur/design-system/compare/@entur/button@2.1.1...@entur/button@2.1.2) (2020-02-10)

### Bug Fixes

- update styling for tertiary buttons ([e55f0fb](https://github.com/entur/design-system/commits/e55f0fba0ae4a6ad7f73968f769735ae2c50efb4))

## [2.1.1](https://github.com/entur/design-system/compare/@entur/button@2.1.0...@entur/button@2.1.1) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/button@2.0.0...@entur/button@2.1.0) (2020-01-31)

### Bug Fixes

- **Bugfiks: let square buttons accept "as":** let square buttons accept "as" ([a94eec1](https://github.com/entur/design-system/commits/a94eec11e3e6a65361df2d1087a52afc792051dc))

### Features

- **Add types for as in square button:** add types for as in square button ([2a71ee3](https://github.com/entur/design-system/commits/2a71ee3af96214a5a92957d4d1dd348ec4bc5255))

# [2.0.0](https://github.com/entur/design-system/compare/@entur/button@1.6.1...@entur/button@2.0.0) (2020-01-28)

### Code Refactoring

- **Button:** remove size="square" as a valid prop from regular buttons ([7fb1f95](https://github.com/entur/design-system/commits/7fb1f95c9dfa56155be762258d59eba7210e6dbc))

### Features

- **square buttons:** new components \`SecondarySquareButton\`, \`SuccessSquareButton\` ([2e92897](https://github.com/entur/design-system/commits/2e92897f22acacdc649e03dc145db6b589751454))

### BREAKING CHANGES

- **Button:** Square buttons are now their own components.

## [1.6.1](https://github.com/entur/design-system/compare/@entur/button@1.6.0...@entur/button@1.6.1) (2020-01-27)

### Bug Fixes

- reduce padding for icons in tertiary buttons ([31491b6](https://github.com/entur/design-system/commits/31491b6e979a208430199607ff85f0b6fc7a06f8))
- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

# [1.6.0](https://github.com/entur/design-system/compare/@entur/button@1.5.2...@entur/button@1.6.0) (2020-01-20)

### Bug Fixes

- fix transparent styling for secondary buttons ([79640f6](https://github.com/entur/design-system/commits/79640f6fd7b9679b7cb958d3b39e181c70bcb67c))
- **FloatingButton:** add hover effect to the floating buttons ([998ad0b](https://github.com/entur/design-system/commits/998ad0b1275af64eb83025195b6b9b0f1d46ff88))
- **FloatingButton:** fix issue with docs ([a1c7879](https://github.com/entur/design-system/commits/a1c7879e4363476541d43f76b9cc3fba17e2d290))

### Features

- **FloatingButton:** add new prop "size" to FloatingButotn ([8fc534d](https://github.com/entur/design-system/commits/8fc534d59e1d03a35a465affc2a98bc91c1fab56))

## [1.5.2](https://github.com/entur/design-system/compare/@entur/button@1.5.1...@entur/button@1.5.2) (2020-01-14)

**Note:** Version bump only for package @entur/button

## [1.5.1](https://github.com/entur/design-system/compare/@entur/button@1.5.0...@entur/button@1.5.1) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

# [1.5.0](https://github.com/entur/design-system/compare/@entur/button@1.4.1...@entur/button@1.5.0) (2020-01-06)

### Features

- **FloatingButton:** add new component: FloatingButton ([2f38bc5](https://github.com/entur/design-system/commits/2f38bc53cb1b4a357126ca35d6548b7a6e36b3dc))

## [1.4.1](https://github.com/entur/design-system/compare/@entur/button@1.4.0...@entur/button@1.4.1) (2019-12-17)

### Bug Fixes

- fix styling for disabled buttons for higher contrast ([7b6b6ce](https://github.com/entur/design-system/commits/7b6b6cec62fe5801c538d3db4bf8d76714d64395))

# [1.4.0](https://github.com/entur/design-system/compare/@entur/button@1.3.0...@entur/button@1.4.0) (2019-12-10)

### Bug Fixes

- **All buttons:** set button props explicitly for each prop ([2bb306e](https://github.com/entur/design-system/commits/2bb306e676df094a12d3b41e78006350322d4261))

### Features

- **Button:** introduce new components for the different button variants ([26cdb6e](https://github.com/entur/design-system/commits/26cdb6e0b70a11254f8902357fc3da8ae9ef8b4a))

# [1.3.0](https://github.com/entur/design-system/compare/@entur/button@1.2.2...@entur/button@1.3.0) (2019-12-10)

### Bug Fixes

- adding aria-disabled to disabled state ([c048c0e](https://github.com/entur/design-system/commits/c048c0e335ea97dd0989cc98515b5e3262887357))
- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))
- **styling:** fixing contrast styling for secondary and negative button ([d0ebaa1](https://github.com/entur/design-system/commits/d0ebaa18ff2b0c5bd69668934399db1d47747e07))

### Features

- adding the tertiary button as a new variant ([808e129](https://github.com/entur/design-system/commits/808e129be233ae6ff47d4d8a0add1524138041ad))

## [1.2.2](https://github.com/entur/design-system/compare/@entur/button@1.2.1...@entur/button@1.2.2) (2019-11-29)

### Bug Fixes

- using new box shadow tokens ([9ff30bd](https://github.com/entur/design-system/commits/9ff30bd52ad2b6e6d770565684a05e15f0b0ba9a))

## [1.2.1](https://github.com/entur/design-system/compare/@entur/button@1.2.0...@entur/button@1.2.1) (2019-11-28)

### Bug Fixes

- **Button:** add disabled styles to buttons ([745acca](https://github.com/entur/design-system/commits/745acca56cf245cc21af3d7f6ae73a675571f82d))

# [1.2.0](https://github.com/entur/design-system/compare/@entur/button@1.1.0...@entur/button@1.2.0) (2019-11-25)

### Features

- **ButtonGroup:** add new component ButtonGroup ([ae87ffd](https://github.com/entur/design-system/commits/ae87ffd137cc6ef6466f7842d69413f4738cda41))

# [1.1.0](https://github.com/entur/design-system/compare/@entur/button@1.0.4...@entur/button@1.1.0) (2019-11-22)

### Bug Fixes

- **spinner:** fixes styling on the spinner for all variants ([a0322cd](https://github.com/entur/design-system/commits/a0322cd3c95e94ed9a4ba9af15a2a2b4c205b1b0))
- **styling:** fixing styling of loading spinner on all button variants ([74f79f4](https://github.com/entur/design-system/commits/74f79f4dc6150d9759f430055ff295a94edd4751))

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [1.0.4](https://github.com/entur/design-system/compare/@entur/button@1.0.3...@entur/button@1.0.4) (2019-11-18)

### Bug Fixes

- add consistent spacing for icons inside buttons ([2c55c15](https://github.com/entur/design-system/commits/2c55c1539260d3983ddb82f1a05e369d94425d28))
- **button:** fixing paddings issue with button as link ([48fcd82](https://github.com/entur/design-system/commits/48fcd82835a4bde7c97d8461e5385f39552a92b9))
- **buttons:** updating all buttons to new border radius ([e1cbc88](https://github.com/entur/design-system/commits/e1cbc888723c305333e1b56a1e26898c4a070c2d))
- **secondary styling:** applying new styling for secondary button ([8fbcc6d](https://github.com/entur/design-system/commits/8fbcc6df62552486520391c05f44fcfcaafecf29))
- **square button:** fixing new styling for square buttons ([430c6f3](https://github.com/entur/design-system/commits/430c6f3d7ecc2ba058f38b06e8b0f499c1f212cf))

## [1.0.3](https://github.com/entur/design-system/compare/@entur/button@1.0.2...@entur/button@1.0.3) (2019-11-14)

### Bug Fixes

- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/button@1.0.1...@entur/button@1.0.2) (2019-10-30)

### Bug Fixes

- migrate to latest version of space tokens ([4330496](https://github.com/entur/design-system/commits/4330496e269bf628f7b9b7aec75f704800201101))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/button@1.0.0...@entur/button@1.0.1) (2019-10-22)

### Bug Fixes

- **icons:** upgrade tsdx to avoid custom config for icons ([712f1cc](https://github.com/entur/design-system/commits/712f1cccfd3f0242f3287c21b45c8d5c9ad92084))

# [1.0.0](https://github.com/entur/design-system/compare/@entur/button@0.2.1...@entur/button@1.0.0) (2019-10-11)

### Bug Fixes

- size property is proper height ([b8d88d2](https://github.com/entur/design-system/commits/b8d88d2))

### BREAKING CHANGES

- Width=medium|large removed

## [0.2.1](https://github.com/entur/design-system/compare/@entur/button@0.2.0...@entur/button@0.2.1) (2019-10-07)

**Note:** Version bump only for package @entur/button

# 0.2.0 (2019-09-25)

### Bug Fixes

- **LinkButton:** fixed disabled property bug on LinkButton ([985d8ff](https://github.com/entur/design-system/commits/985d8ff))

### Features

- **Button:** button component implementation ([22dae96](https://github.com/entur/design-system/commits/22dae96))
