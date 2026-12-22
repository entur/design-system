# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.7](https://github.com/entur/design-system/compare/@entur/modal@2.1.6...@entur/modal@2.1.7) (2026-12-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.3` → `^0.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#044-2026-12-22))
- **@entur/button:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#525-2026-12-22))
- **@entur/layout:** `^5.3.0` → `^5.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#531-2026-12-22))
- **@entur/typography:** `^3.3.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#400-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [2.1.6](https://github.com/entur/design-system/compare/@entur/modal@2.1.5...@entur/modal@2.1.6) (2026-12-15)

### Entur Dependency Updates

- **@entur/layout:** `^5.2.0` → `^5.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#530-2026-12-15))

## [2.1.5](https://github.com/entur/design-system/compare/@entur/modal@2.1.4...@entur/modal@2.1.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/layout:** `^5.1.4` → `^5.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#520-2026-12-15))

## [2.1.4](https://github.com/entur/design-system/compare/@entur/modal@2.1.3...@entur/modal@2.1.4) (2026-12-11)

### Bug Fixes

- **modal:** type headingsMap as React.ElementType ([9f44501](https://github.com/entur/design-system/commit/9f44501c8baabcd3330eede6a2956432902ff1ad)) ([#597](https://github.com/entur/design-system/pull/597))

  `headingsMap` is now typed `Record<size, React.ElementType>`, so the
  types of `@entur/modal` no longer refer to `@entur/typography`. Code that
  uses `headingsMap` keeps working, without prop checking on its entries.

## [2.1.3](https://github.com/entur/design-system/compare/@entur/modal@2.1.2...@entur/modal@2.1.3) (2026-11-27)

### Bug Fixes

- **modal/drawer:** close only the drawer, or the component inside it, on Escape ([9380421](https://github.com/entur/design-system/commit/9380421c66f6bf263946044716eed7bb02941dc4)) ([#580](https://github.com/entur/design-system/pull/580))

  Escape in an open `Drawer` without overlay inside a `Modal` closed both the drawer and the modal. It now closes only the drawer, and the next Escape closes the modal.
  Escape that closed an open `Dropdown`, `DatePicker`, `Tooltip`, `Popover` or `OverflowMenu` inside a `Drawer` without overlay also closed the drawer. The drawer now stays open, and the next Escape closes it. This needs the versions of those packages released together with this one.

- **modal:** keep the modal open when a file picker inside it is cancelled ([bd85a4b](https://github.com/entur/design-system/commit/bd85a4b1b25f5f35165f902f6660c9cc05521769)) ([#573](https://github.com/entur/design-system/pull/573))

  Pressing Cancel or Esc in the browser's file picker no longer closes the
  surrounding modal. Esc, the close button and clicking outside still close it.

## [2.1.2](https://github.com/entur/design-system/compare/@entur/modal@2.1.1...@entur/modal@2.1.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.1` → `^0.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#042-2026-11-11))
- **@entur/button:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#522-2026-11-11))
- **@entur/icons:** `^10.1.1` → `^10.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1012-2026-11-11))
- **@entur/layout:** `^5.1.1` → `^5.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#512-2026-11-11))
- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/typography:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#321-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [2.1.1](https://github.com/entur/design-system/compare/@entur/modal@2.1.0...@entur/modal@2.1.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.0` → `^0.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#041-2026-11-02))
- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/layout:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#511-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/modal@2.0.7...@entur/modal@2.1.0) (2026-10-28)

### Features

- **modal:** add a stylesheet without base tokens ([a0992a9](https://github.com/entur/design-system/commit/a0992a90ce0e7856f7e846be6e9da22627ecd76b)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/modal/styles/no-base-tokens instead of @entur/modal/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [2.0.7](https://github.com/entur/design-system/compare/@entur/modal@2.0.6...@entur/modal@2.0.7) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/layout:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#501-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

## [2.0.6](https://github.com/entur/design-system/compare/@entur/modal@2.0.5...@entur/modal@2.0.6) (2026-09-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.4` → `^0.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#035-2026-09-16))
- **@entur/button:** `^5.0.5` → `^5.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#510-2026-09-16))
- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/layout:** `^4.0.5` → `^5.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#500-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/typography:** `^3.0.5` → `^3.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#306-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [2.0.5](https://github.com/entur/design-system/compare/@entur/modal@2.0.4...@entur/modal@2.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.3` → `^0.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#034-2026-09-08))
- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/layout:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#405-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [2.0.4](https://github.com/entur/design-system/compare/@entur/modal@2.0.3...@entur/modal@2.0.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.2` → `^0.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#033-2026-08-28))
- **@entur/button:** `^5.0.3` → `^5.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#504-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/layout:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#404-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))
- **@entur/typography:** `^3.0.3` → `^3.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#304-2026-08-28))

## [2.0.3](https://github.com/entur/design-system/compare/@entur/modal@2.0.2...@entur/modal@2.0.3) (2026-08-20)

### Bug Fixes

- **modal:** keep the modal centered when a CSS reset zeroes out margins ([9003c10](https://github.com/entur/design-system/commit/9003c1018d718892f949e008de8e01bd6b4f5fc0)) ([#459](https://github.com/entur/design-system/pull/459))

  The native dialog was relying on the browser's own margin rule for
  centering, which resets like Tailwind Preflight override. Centering is now
  set in the modal's own styles, so no local override is needed.

## [2.0.2](https://github.com/entur/design-system/compare/@entur/modal@2.0.1...@entur/modal@2.0.2) (2026-08-13)

### Bug Fixes

- **modal/drawer:** return focus to the element that opened the drawer inside shadow DOM ([62fa004](https://github.com/entur/design-system/commit/62fa004e23e3c0ede6dea80b35ea0908b26fa4ae)) ([#446](https://github.com/entur/design-system/pull/446))

  Focus previously returned to the shadow host instead of the element that had focus before the drawer opened.

## [2.0.1](https://github.com/entur/design-system/compare/@entur/modal@2.0.0...@entur/modal@2.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.0` → `^0.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#031-2026-08-06))
- **@entur/button:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#501-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/layout:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#401-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/typography:** `^3.0.0` → `^3.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#301-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [2.0.0](https://github.com/entur/design-system/compare/@entur/modal@1.8.16...@entur/modal@2.0.0) (2026-07-30)

### Bug Fixes

- **modal:** give Drawer dialog an accessible name ([da7460a](https://github.com/entur/design-system/commit/da7460a0e7ac962ad463a707df3e1dd254fa1763)) ([#276](https://github.com/entur/design-system/pull/276))

  The Drawer title is now exposed as the dialog's accessible name via
  aria-labelledby, so screen readers announce the drawer correctly when
  it opens.

- **modal:** remove React.FC in favor of typed function parameters ([abc098b](https://github.com/entur/design-system/commit/abc098b24b4cd883c0f47ed0f1270f4af5a03a6e)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

- **tab, expand, modal, utils:** fix React 18 type errors and clean up [@reach](https://github.com/reach) leftovers ([d29bedc](https://github.com/entur/design-system/commit/d29bedcdc2701a192e0cf39587a2928cae55191e)) ([#276](https://github.com/entur/design-system/pull/276))

  - Fix cloneElement TS errors in TabList and TabPanels by casting to `ReactElement<any>`
  - Suppress react-collapse type incompatibility with React 18 in BaseExpand
  - Remove dead --reach-tabs and --reach-dialog CSS custom properties
  - Update @types/react@18 and @types/react-dom@18 resolutions to match devDependencies
  - Remove unused React import in ConditionalWrapper (react-jsx handles it)

### Features

- **modal:** add exports field for ESM-compatible module resolution ([01c75e1](https://github.com/entur/design-system/commit/01c75e1b583100f5ea920fb541e31edbc23e51c4)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **modal:** replace @reach/dialog with native `<dialog>` element ([0de754e](https://github.com/entur/design-system/commit/0de754e5a63f6b4d4ea7223f293d439fae8ac49d)) ([#276](https://github.com/entur/design-system/pull/276))

  The Modal and Drawer components now use the native HTML `<dialog>`
  element under the hood. Behaviour is broadly the same, but a few
  things differ:

  - The backdrop is now a ::backdrop pseudo-element. CSS overrides that
    targeted a backdrop DOM node need to be updated.
  - The overlay DOM is a `<dialog>` element. Selectors targeting
    @reach/dialog's [data-reach-dialog-*] attributes no longer apply.
  - Focus management now uses the browser's built-in top layer and
    sibling inert behaviour. Tab can leave the modal to browser chrome
    (address bar) by design.

- **modal:** require onDismiss and add showCloseButton prop ([3b3f85e](https://github.com/entur/design-system/commit/3b3f85e1ea331bdc9bc5b2ca7eca3a3fccfe17d9)) ([#276](https://github.com/entur/design-system/pull/276))

  - onDismiss is now required. Esc and clicking outside the modal always
    close it — the dismiss callback wires React state to that.
  - New showCloseButton prop (default true) hides the close button.
    Useful for command palette / cmd-K style modals.
  - The modal title receives focus when the modal opens.
  - Keep the modal mounted between opens; toggle visibility with the
    open prop. Avoid `{open && <Modal>}`, which prevents focus from
    returning to the trigger on close.
  - Smaller bundle: react-focus-lock is no longer used.

- **modal:** require React 18 as minimum peer dependency ([bdcfb0f](https://github.com/entur/design-system/commit/bdcfb0f117cb77be801f0586ee515dc084cf185a)) ([#276](https://github.com/entur/design-system/pull/276))
- **modal:** respect prefers-reduced-motion ([c0427df](https://github.com/entur/design-system/commit/c0427df257fe4ae68b7d1abf255e2cda2615f69b)) ([#276](https://github.com/entur/design-system/pull/276))

  The slide and fade animations on open are disabled for users who have
  requested reduced motion in their operating system.

### BREAKING CHANGES

- **modal:** undocumented deep imports into dist/ may break.
- **modal:** require onDismiss and add showCloseButton prop
- **modal:** replace @reach/dialog with native `<dialog>` element
- **modal:** require React 18 as minimum peer dependency

## [1.8.16](https://github.com/entur/design-system/compare/@entur/modal@1.8.15...@entur/modal@1.8.16) (2026-07-03)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.112` → `^0.2.113` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02113-2026-07-03))
- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/layout:** `^3.7.4` → `^3.7.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#375-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [1.8.15](https://github.com/entur/design-system/compare/@entur/modal@1.8.13...@entur/modal@1.8.15) (2026-06-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.111` → `^0.2.112` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02112-2026-06-22))
- **@entur/button:** `^4.0.9` → `^4.0.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4010-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/layout:** `^3.7.3` → `^3.7.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#374-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))
- **@entur/typography:** `^2.1.10` → `^2.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2111-2026-06-22))

## [1.8.14](https://github.com/entur/design-system/compare/@entur/modal@1.8.13...@entur/modal@1.8.14) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/layout:** `^3.7.2` → `^3.7.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#373-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [1.8.13](https://github.com/entur/design-system/compare/@entur/modal@1.8.12...@entur/modal@1.8.13) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/layout:** `^3.7.1` → `^3.7.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#372-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

## [1.8.12](https://github.com/entur/design-system/compare/@entur/modal@1.8.10...@entur/modal@1.8.12) (2026-06-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.110` → `^0.2.111` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02111-2026-06-05))
- **@entur/button:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#407-2026-06-05))
- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/layout:** `^3.7.0` → `^3.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#371-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/typography:** `^2.1.7` → `^2.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#218-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [1.8.11](https://github.com/entur/design-system/compare/@entur/modal@1.8.10...@entur/modal@1.8.11) (2026-05-13)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.109` → `^0.2.110` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02110-2026-05-13))
- **@entur/button:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/layout:** `^3.6.1` → `^3.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#370-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/typography:** `^2.1.6` → `^2.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#217-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [1.8.10](https://github.com/entur/design-system/compare/@entur/modal@1.8.9...@entur/modal@1.8.10) (2026-04-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.108` → `^0.2.109` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.5.0` → `^3.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#361-2026-04-16))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/typography:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [1.8.8](https://github.com/entur/design-system/compare/@entur/modal@1.8.7...@entur/modal@1.8.8) (2026-03-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.107` → `^0.2.108` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02108-2026-03-16))
- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/layout:** `^3.4.1` → `^3.5.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#350-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/typography:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#215-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [1.8.6](https://github.com/entur/design-system/compare/@entur/modal@1.8.5...@entur/modal@1.8.6) (2026-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.106` → `^0.2.107` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02107-2026-02-20))
- **@entur/button:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#403-2026-02-20))
- **@entur/icons:** `^8.4.2` → `^8.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#843-2026-02-20))
- **@entur/layout:** `^3.4.0` → `^3.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#341-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))
- **@entur/typography:** `^2.1.3` → `^2.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#214-2026-02-20))

## [1.8.5](https://github.com/entur/design-system/compare/@entur/modal@1.8.4...@entur/modal@1.8.5) (2026-02-05)

### Entur Dependency Updates

- **@entur/layout:** `^3.3.3` → `^3.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#340-2026-02-05))

## [1.8.4](https://github.com/entur/design-system/compare/@entur/modal@1.8.3...@entur/modal@1.8.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.105` → `^0.2.106` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02106-2026-01-28))
- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/layout:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#333-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [1.8.3](https://github.com/entur/design-system/compare/@entur/modal@1.8.2...@entur/modal@1.8.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))

## [1.8.2](https://github.com/entur/design-system/compare/@entur/modal@1.8.1...@entur/modal@1.8.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.103` → `^0.2.105` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02105-2026-01-23))
- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/layout:** `^3.3.0` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#332-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [1.8.0](https://github.com/entur/design-system/compare/@entur/modal@1.7.79...@entur/modal@1.8.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [1.7.79](https://github.com/entur/design-system/compare/@entur/modal@1.7.78...@entur/modal@1.7.79) (2025-11-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.18` → `^3.3.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3319-2025-11-24))
- **@entur/icons:** `^8.2.0` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#830-2025-11-24))
- **@entur/layout:** `^3.2.2` → `^3.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#323-2025-11-24))
- **@entur/typography:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#204-2025-11-24))

## [1.7.78](https://github.com/entur/design-system/compare/@entur/modal@1.7.77...@entur/modal@1.7.78) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/layout:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#322-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [1.7.77](https://github.com/entur/design-system/compare/@entur/modal@1.7.76...@entur/modal@1.7.77) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/layout:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#321-2025-10-17))
- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

## [1.7.76](https://github.com/entur/design-system/compare/@entur/modal@1.7.75...@entur/modal@1.7.76) (2025-09-30)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.101` → `^0.2.102` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02102-2025-09-30))
- **@entur/button:** `^3.3.15` → `^3.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3316-2025-09-30))
- **@entur/icons:** `^8.0.2` → `^8.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#810-2025-09-30))
- **@entur/layout:** `^3.1.11` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#320-2025-09-30))
- **@entur/tokens:** `^3.19.3` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/typography:** `^2.0.0` → `^2.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#201-2025-09-30))

## [1.7.75](https://github.com/entur/design-system/compare/@entur/modal@1.7.74...@entur/modal@1.7.75) (2025-09-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.100` → `^0.2.101` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.1.9` → `^3.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#3111-2025-09-24))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [1.7.73](https://github.com/entur/design-system/compare/@entur/modal@1.7.72...@entur/modal@1.7.73) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [1.7.72](https://github.com/entur/design-system/compare/@entur/modal@1.7.71...@entur/modal@1.7.72) (2025-06-27)

### Entur Dependency Updates

- **@entur/button:** `^3.3.11` → `^3.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3312-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/layout:** `^3.1.7` → `^3.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#318-2025-06-27))
- **@entur/typography:** `^1.9.11` → `^1.9.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1912-2025-06-27))

## [1.7.71](https://github.com/entur/design-system/compare/@entur/modal@1.7.70...@entur/modal@1.7.71) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/layout:** `^3.1.6` → `^3.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#317-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [1.7.70](https://github.com/entur/design-system/compare/@entur/modal@1.7.70-beta.0...@entur/modal@1.7.70) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/layout:** `^3.1.6-beta.0` → `^3.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [1.7.70-beta.0](https://github.com/entur/design-system/compare/@entur/modal@1.7.69...@entur/modal@1.7.70-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/layout:** `^3.1.5` → `^3.1.6-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [1.7.69](https://github.com/entur/design-system/compare/@entur/modal@1.7.68...@entur/modal@1.7.69) (2025-05-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.98` → `^0.2.99` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0299-2025-05-22))
- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/layout:** `^3.1.4` → `^3.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#315-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [1.7.68](https://github.com/entur/design-system/compare/@entur/modal@1.7.67...@entur/modal@1.7.68) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/layout:** `^3.1.3` → `^3.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#314-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [1.7.67](https://github.com/entur/design-system/compare/@entur/modal@1.7.66...@entur/modal@1.7.67) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/layout:** `^3.1.2` → `^3.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#313-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [1.7.66](https://github.com/entur/design-system/compare/@entur/modal@1.7.65...@entur/modal@1.7.66) (2025-04-23)

### Entur Dependency Updates

- **@entur/button:** `^3.3.5` → `^3.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#336-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/layout:** `^3.1.1` → `^3.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#312-2025-04-23))
- **@entur/typography:** `^1.9.5` → `^1.9.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#196-2025-04-23))

## [1.7.65](https://github.com/entur/design-system/compare/@entur/modal@1.7.64...@entur/modal@1.7.65) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/layout:** `^3.1.0` → `^3.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#311-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

## [1.7.64](https://github.com/entur/design-system/compare/@entur/modal@1.7.63...@entur/modal@1.7.64) (2025-03-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.97` → `^0.2.98` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0298-2025-03-24))
- **@entur/button:** `^3.3.3` → `^3.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#334-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/layout:** `^3.0.0` → `^3.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#310-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/typography:** `^1.9.3` → `^1.9.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#194-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [1.7.63](https://github.com/entur/design-system/compare/@entur/modal@1.7.62...@entur/modal@1.7.63) (2025-03-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.96` → `^0.2.97` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0297-2025-03-05))
- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/layout:** `^2.4.2` → `^3.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#300-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))
- **@entur/typography:** `^1.9.2` → `^1.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#193-2025-03-05))

## [1.7.62](https://github.com/entur/design-system/compare/@entur/modal@1.7.61...@entur/modal@1.7.62) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/layout:** `^2.4.1` → `^2.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#242-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [1.7.61](https://github.com/entur/design-system/compare/@entur/modal@1.7.60...@entur/modal@1.7.61) (2025-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.95` → `^0.2.96` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0296-2025-02-20))
- **@entur/button:** `^3.3.0` → `^3.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#331-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/layout:** `^2.4.0` → `^2.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#241-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))
- **@entur/typography:** `^1.9.0` → `^1.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#191-2025-02-20))

## [1.7.60](https://github.com/entur/design-system/compare/@entur/modal@1.7.59...@entur/modal@1.7.60) (2025-01-24)

### Bug Fixes

- **modal:** etu-44429 change focus-order on close-button in drawer ([ac9a754](https://github.com/entur/design-system/commit/ac9a7549dfaf25416124e4e796cdd8e3e2331b44)) ([#41](https://github.com/entur/design-system/pull/41))

## [1.7.59](https://github.com/entur/design-system/compare/@entur/modal@1.7.58...@entur/modal@1.7.59) (2025-01-15)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94` → `^0.2.95` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0295-2025-01-15))
- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/layout:** `^2.3.21` → `^2.3.22` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2322-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [1.7.58](https://github.com/entur/design-system/compare/@entur/modal@1.7.58-RC.0...@entur/modal@1.7.58) (2025-01-14)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94-RC.0` → `^0.2.94` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-2025-01-14))
- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/layout:** `^2.3.21-RC.0` → `^2.3.21` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [1.7.58-RC.0](https://github.com/entur/design-system/compare/@entur/modal@1.7.57...@entur/modal@1.7.58-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.93` → `^0.2.94-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-rc0-2025-01-09))
- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/layout:** `^2.3.20` → `^2.3.21-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [1.7.57](https://github.com/entur/design-system/compare/@entur/modal@1.7.56...@entur/modal@1.7.57) (2024-11-20)

**Note:** Version bump only for package @entur/modal

## [1.7.56](https://github.com/entur/design-system/compare/@entur/modal@1.7.55...@entur/modal@1.7.56) (2024-11-12)

**Note:** Version bump only for package @entur/modal

## [1.7.55](https://github.com/entur/design-system/compare/@entur/modal@1.7.54...@entur/modal@1.7.55) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [1.7.54](https://github.com/entur/design-system/compare/@entur/modal@1.7.53...@entur/modal@1.7.54) (2024-10-03)

**Note:** Version bump only for package @entur/modal

## [1.7.53](https://github.com/entur/design-system/compare/@entur/modal@1.7.52...@entur/modal@1.7.53) (2024-09-19)

**Note:** Version bump only for package @entur/modal

## [1.7.52](https://github.com/entur/design-system/compare/@entur/modal@1.7.51...@entur/modal@1.7.52) (2024-09-10)

**Note:** Version bump only for package @entur/modal

## [1.7.51](https://github.com/entur/design-system/compare/@entur/modal@1.7.50...@entur/modal@1.7.51) (2024-08-28)

**Note:** Version bump only for package @entur/modal

## [1.7.50](https://github.com/entur/design-system/compare/@entur/modal@1.7.49...@entur/modal@1.7.50) (2024-08-12)

**Note:** Version bump only for package @entur/modal

## [1.7.49](https://github.com/entur/design-system/compare/@entur/modal@1.7.48...@entur/modal@1.7.49) (2024-07-11)

**Note:** Version bump only for package @entur/modal

## [1.7.48](https://github.com/entur/design-system/compare/@entur/modal@1.7.47...@entur/modal@1.7.48) (2024-07-11)

**Note:** Version bump only for package @entur/modal

## [1.7.47](https://github.com/entur/design-system/compare/@entur/modal@1.7.46...@entur/modal@1.7.47) (2024-06-11)

**Note:** Version bump only for package @entur/modal

## [1.7.46](https://github.com/entur/design-system/compare/@entur/modal@1.7.45...@entur/modal@1.7.46) (2024-05-29)

**Note:** Version bump only for package @entur/modal

## [1.7.45](https://github.com/entur/design-system/compare/@entur/modal@1.7.44...@entur/modal@1.7.45) (2024-05-21)

**Note:** Version bump only for package @entur/modal

## [1.7.44](https://github.com/entur/design-system/compare/@entur/modal@1.7.43...@entur/modal@1.7.44) (2024-05-13)

**Note:** Version bump only for package @entur/modal

## [1.7.43](https://github.com/entur/design-system/compare/@entur/modal@1.7.42...@entur/modal@1.7.43) (2024-05-07)

**Note:** Version bump only for package @entur/modal

## [1.7.42](https://github.com/entur/design-system/compare/@entur/modal@1.7.41...@entur/modal@1.7.42) (2024-04-24)

**Note:** Version bump only for package @entur/modal

## [1.7.41](https://github.com/entur/design-system/compare/@entur/modal@1.7.40...@entur/modal@1.7.41) (2024-04-22)

**Note:** Version bump only for package @entur/modal

## [1.7.40](https://github.com/entur/design-system/compare/@entur/modal@1.7.39...@entur/modal@1.7.40) (2024-04-18)

**Note:** Version bump only for package @entur/modal

## [1.7.39](https://github.com/entur/design-system/compare/@entur/modal@1.7.38...@entur/modal@1.7.39) (2024-04-18)

**Note:** Version bump only for package @entur/modal

## [1.7.38](https://github.com/entur/design-system/compare/@entur/modal@1.7.37...@entur/modal@1.7.38) (2024-04-12)

**Note:** Version bump only for package @entur/modal

## [1.7.37](https://github.com/entur/design-system/compare/@entur/modal@1.7.36...@entur/modal@1.7.37) (2024-04-11)

**Note:** Version bump only for package @entur/modal

## [1.7.36](https://github.com/entur/design-system/compare/@entur/modal@1.7.35...@entur/modal@1.7.36) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [1.7.35](https://github.com/entur/design-system/compare/@entur/modal@1.7.34...@entur/modal@1.7.35) (2024-03-27)

**Note:** Version bump only for package @entur/modal

## [1.7.34](https://github.com/entur/design-system/compare/@entur/modal@1.7.33...@entur/modal@1.7.34) (2024-03-25)

**Note:** Version bump only for package @entur/modal

## [1.7.33](https://github.com/entur/design-system/compare/@entur/modal@1.7.32...@entur/modal@1.7.33) (2024-03-21)

**Note:** Version bump only for package @entur/modal

## [1.7.32](https://github.com/entur/design-system/compare/@entur/modal@1.7.31...@entur/modal@1.7.32) (2024-03-15)

**Note:** Version bump only for package @entur/modal

## [1.7.31](https://github.com/entur/design-system/compare/@entur/modal@1.7.30...@entur/modal@1.7.31) (2024-03-06)

**Note:** Version bump only for package @entur/modal

## [1.7.30](https://github.com/entur/design-system/compare/@entur/modal@1.7.29...@entur/modal@1.7.30) (2024-02-22)

**Note:** Version bump only for package @entur/modal

## [1.7.29](https://github.com/entur/design-system/compare/@entur/modal@1.7.28...@entur/modal@1.7.29) (2024-02-12)

**Note:** Version bump only for package @entur/modal

## [1.7.28](https://github.com/entur/design-system/compare/@entur/modal@1.7.27...@entur/modal@1.7.28) (2024-02-01)

**Note:** Version bump only for package @entur/modal

## [1.7.27](https://github.com/entur/design-system/compare/@entur/modal@1.7.26...@entur/modal@1.7.27) (2024-01-24)

**Note:** Version bump only for package @entur/modal

## [1.7.26](https://github.com/entur/design-system/compare/@entur/modal@1.7.25...@entur/modal@1.7.26) (2024-01-08)

**Note:** Version bump only for package @entur/modal

## [1.7.25](https://github.com/entur/design-system/compare/@entur/modal@1.7.24...@entur/modal@1.7.25) (2023-12-22)

### Bug Fixes

- add missing type="button" to several buttons ([c5ddbac](https://github.com/entur/design-system/commits/c5ddbac0ec3043694708fe146df77619218cb240))

## [1.7.24](https://github.com/entur/design-system/compare/@entur/modal@1.7.23...@entur/modal@1.7.24) (2023-12-18)

**Note:** Version bump only for package @entur/modal

## [1.7.23](https://github.com/entur/design-system/compare/@entur/modal@1.7.22...@entur/modal@1.7.23) (2023-12-11)

**Note:** Version bump only for package @entur/modal

## [1.7.21](https://github.com/entur/design-system/compare/@entur/modal@1.7.20...@entur/modal@1.7.21) (2023-12-04)

**Note:** Version bump only for package @entur/modal

## [1.7.20](https://github.com/entur/design-system/compare/@entur/modal@1.7.19...@entur/modal@1.7.20) (2023-11-16)

**Note:** Version bump only for package @entur/modal

## [1.7.19](https://github.com/entur/design-system/compare/@entur/modal@1.7.18...@entur/modal@1.7.19) (2023-10-30)

**Note:** Version bump only for package @entur/modal

## [1.7.18](https://github.com/entur/design-system/compare/@entur/modal@1.7.17...@entur/modal@1.7.18) (2023-10-23)

**Note:** Version bump only for package @entur/modal

## [1.7.17](https://github.com/entur/design-system/compare/@entur/modal@1.7.16...@entur/modal@1.7.17) (2023-10-11)

**Note:** Version bump only for package @entur/modal

## [1.7.16](https://github.com/entur/design-system/compare/@entur/modal@1.7.15...@entur/modal@1.7.16) (2023-10-11)

**Note:** Version bump only for package @entur/modal

## [1.7.15](https://github.com/entur/design-system/compare/@entur/modal@1.7.14...@entur/modal@1.7.15) (2023-10-06)

**Note:** Version bump only for package @entur/modal

## [1.7.14](https://github.com/entur/design-system/compare/@entur/modal@1.7.13...@entur/modal@1.7.14) (2023-10-06)

**Note:** Version bump only for package @entur/modal

## [1.7.13](https://github.com/entur/design-system/compare/@entur/modal@1.7.11...@entur/modal@1.7.13) (2023-09-25)

**Note:** Version bump only for package @entur/modal

## [1.7.12](https://github.com/entur/design-system/compare/@entur/modal@1.7.11...@entur/modal@1.7.12) (2023-09-25)

**Note:** Version bump only for package @entur/modal

## [1.7.11](https://github.com/entur/design-system/compare/@entur/modal@1.7.10...@entur/modal@1.7.11) (2023-09-08)

**Note:** Version bump only for package @entur/modal

## [1.7.10](https://github.com/entur/design-system/compare/@entur/modal@1.7.9...@entur/modal@1.7.10) (2023-08-28)

**Note:** Version bump only for package @entur/modal

## [1.7.8](https://github.com/entur/design-system/compare/@entur/modal@1.7.7...@entur/modal@1.7.8) (2023-08-10)

**Note:** Version bump only for package @entur/modal

## [1.7.7](https://github.com/entur/design-system/compare/@entur/modal@1.7.6...@entur/modal@1.7.7) (2023-08-09)

**Note:** Version bump only for package @entur/modal

## [1.7.6](https://github.com/entur/design-system/compare/@entur/modal@1.7.5...@entur/modal@1.7.6) (2023-07-19)

**Note:** Version bump only for package @entur/modal

## [1.7.5](https://github.com/entur/design-system/compare/@entur/modal@1.7.4...@entur/modal@1.7.5) (2023-07-19)

**Note:** Version bump only for package @entur/modal

## [1.7.4](https://github.com/entur/design-system/compare/@entur/modal@1.7.3...@entur/modal@1.7.4) (2023-07-18)

**Note:** Version bump only for package @entur/modal

## [1.7.3](https://github.com/entur/design-system/compare/@entur/modal@1.7.2...@entur/modal@1.7.3) (2023-05-11)

**Note:** Version bump only for package @entur/modal

## [1.7.2](https://github.com/entur/design-system/compare/@entur/modal@1.7.1...@entur/modal@1.7.2) (2023-04-28)

### Bug Fixes

- **modal:** fix text not center aligned when align="center" is set ([cc9fa96](https://github.com/entur/design-system/commits/cc9fa962632861c01f74af89125066f6d2c1bfa2))

## [1.7.1](https://github.com/entur/design-system/compare/@entur/modal@1.7.0...@entur/modal@1.7.1) (2023-04-24)

### Bug Fixes

- **modal:** change from align-items: end to flex-end ([b05a201](https://github.com/entur/design-system/commits/b05a20114d1b8fd2f762e5b2a35b5ac39fe977aa))

# [1.7.0](https://github.com/entur/design-system/compare/@entur/modal@1.6.34...@entur/modal@1.7.0) (2023-04-21)

### Bug Fixes

- **modal:** allow icons (react elements) in title ([850a995](https://github.com/entur/design-system/commits/850a9951c00665727a6d73f4a0f56d293bc0d61f))

### Features

- **modal:** add align prop ([58f7391](https://github.com/entur/design-system/commits/58f7391ca73fa3d3411df61aece176cb8bf6198d))

## [1.6.34](https://github.com/entur/design-system/compare/@entur/modal@1.6.33...@entur/modal@1.6.34) (2023-04-17)

**Note:** Version bump only for package @entur/modal

## [1.6.33](https://github.com/entur/design-system/compare/@entur/modal@1.6.30...@entur/modal@1.6.33) (2023-04-13)

**Note:** Version bump only for package @entur/modal

## [1.6.32](https://github.com/entur/design-system/compare/@entur/modal@1.6.30...@entur/modal@1.6.32) (2023-04-05)

**Note:** Version bump only for package @entur/modal

## [1.6.31](https://github.com/entur/design-system/compare/@entur/modal@1.6.30...@entur/modal@1.6.31) (2023-04-04)

**Note:** Version bump only for package @entur/modal

## [1.6.30](https://github.com/entur/design-system/compare/@entur/modal@1.6.29...@entur/modal@1.6.30) (2023-04-03)

**Note:** Version bump only for package @entur/modal

## [1.6.29](https://github.com/entur/design-system/compare/@entur/modal@1.6.28...@entur/modal@1.6.29) (2023-04-03)

**Note:** Version bump only for package @entur/modal

## [1.6.28](https://github.com/entur/design-system/compare/@entur/modal@1.6.27...@entur/modal@1.6.28) (2023-03-27)

**Note:** Version bump only for package @entur/modal

## [1.6.27](https://github.com/entur/design-system/compare/@entur/modal@1.6.26...@entur/modal@1.6.27) (2023-03-13)

**Note:** Version bump only for package @entur/modal

## [1.6.26](https://github.com/entur/design-system/compare/@entur/modal@1.6.25...@entur/modal@1.6.26) (2023-03-07)

**Note:** Version bump only for package @entur/modal

## [1.6.25](https://github.com/entur/design-system/compare/@entur/modal@1.6.24...@entur/modal@1.6.25) (2023-03-03)

**Note:** Version bump only for package @entur/modal

## [1.6.24](https://github.com/entur/design-system/compare/@entur/modal@1.6.20...@entur/modal@1.6.24) (2023-02-17)

### Bug Fixes

- **modal:** make title type optional as it actually is ([69ebfab](https://github.com/entur/design-system/commits/69ebfab1996f65943475620c5898cc9b96d0ad4b))

## [1.6.23](https://github.com/entur/design-system/compare/@entur/modal@1.6.20...@entur/modal@1.6.23) (2023-02-15)

### Bug Fixes

- **modal:** make title type optional as it actually is ([69ebfab](https://github.com/entur/design-system/commits/69ebfab1996f65943475620c5898cc9b96d0ad4b))

## [1.6.22](https://github.com/entur/design-system/compare/@entur/modal@1.6.20...@entur/modal@1.6.22) (2023-02-15)

### Bug Fixes

- **modal:** make title type optional as it actually is ([69ebfab](https://github.com/entur/design-system/commits/69ebfab1996f65943475620c5898cc9b96d0ad4b))

## [1.6.21](https://github.com/entur/design-system/compare/@entur/modal@1.6.20...@entur/modal@1.6.21) (2023-02-09)

**Note:** Version bump only for package @entur/modal

## [1.6.20](https://github.com/entur/design-system/compare/@entur/modal@1.6.19...@entur/modal@1.6.20) (2023-02-02)

**Note:** Version bump only for package @entur/modal

## [1.6.18](https://github.com/entur/design-system/compare/@entur/modal@1.6.17...@entur/modal@1.6.18) (2023-01-19)

**Note:** Version bump only for package @entur/modal

## [1.6.17](https://github.com/entur/design-system/compare/@entur/modal@1.6.14...@entur/modal@1.6.17) (2022-12-09)

### Bug Fixes

- **modal:** make title prop optional ([0892b90](https://github.com/entur/design-system/commits/0892b90ff702c3479b72c9435f972a3fd6022c03))

## [1.6.16](https://github.com/entur/design-system/compare/@entur/modal@1.6.15...@entur/modal@1.6.16) (2022-11-24)

**Note:** Version bump only for package @entur/modal

## [1.6.15](https://github.com/entur/design-system/compare/@entur/modal@1.6.14...@entur/modal@1.6.15) (2022-10-31)

**Note:** Version bump only for package @entur/modal

## [1.6.14](https://github.com/entur/design-system/compare/@entur/modal@1.6.13...@entur/modal@1.6.14) (2022-10-31)

**Note:** Version bump only for package @entur/modal

## [1.6.13](https://github.com/entur/design-system/compare/@entur/modal@1.6.12...@entur/modal@1.6.13) (2022-10-31)

**Note:** Version bump only for package @entur/modal

## [1.6.12](https://github.com/entur/design-system/compare/@entur/modal@1.6.11...@entur/modal@1.6.12) (2022-10-20)

### Performance Improvements

- **react-focus-lock:** update react-focus-lock package to newest version ([a827d1b](https://github.com/entur/design-system/commits/a827d1b79872ea648ac794675cb5602df2cec56a))

## [1.6.10](https://github.com/entur/design-system/compare/@entur/modal@1.6.9...@entur/modal@1.6.10) (2022-10-12)

**Note:** Version bump only for package @entur/modal

## [1.6.8](https://github.com/entur/design-system/compare/@entur/modal@1.6.7...@entur/modal@1.6.8) (2022-08-31)

**Note:** Version bump only for package @entur/modal

## [1.6.7](https://github.com/entur/design-system/compare/@entur/modal@1.6.6...@entur/modal@1.6.7) (2022-08-24)

**Note:** Version bump only for package @entur/modal

## [1.6.6](https://github.com/entur/design-system/compare/@entur/modal@1.6.5...@entur/modal@1.6.6) (2022-08-09)

**Note:** Version bump only for package @entur/modal

## [1.6.5](https://github.com/entur/design-system/compare/@entur/modal@1.6.4...@entur/modal@1.6.5) (2022-07-05)

**Note:** Version bump only for package @entur/modal

## [1.6.4](https://github.com/entur/design-system/compare/@entur/modal@1.6.3...@entur/modal@1.6.4) (2022-06-28)

**Note:** Version bump only for package @entur/modal

## [1.6.3](https://github.com/entur/design-system/compare/@entur/modal@1.6.2...@entur/modal@1.6.3) (2022-06-24)

**Note:** Version bump only for package @entur/modal

## [1.6.2](https://github.com/entur/design-system/compare/@entur/modal@1.6.1...@entur/modal@1.6.2) (2022-06-02)

**Note:** Version bump only for package @entur/modal

## [1.6.1](https://github.com/entur/design-system/compare/@entur/modal@1.6.0...@entur/modal@1.6.1) (2022-05-13)

**Note:** Version bump only for package @entur/modal

# [1.6.0](https://github.com/entur/design-system/compare/@entur/modal@1.5.13...@entur/modal@1.6.0) (2022-05-04)

### Features

- **modal:** add custom scrollbar to modal to preserve rounded corners ([22f967f](https://github.com/entur/design-system/commits/22f967faed103dda79491dd0ffa7fbad1039dd56))

## [1.5.13](https://github.com/entur/design-system/compare/@entur/modal@1.5.12...@entur/modal@1.5.13) (2022-04-27)

**Note:** Version bump only for package @entur/modal

## [1.5.12](https://github.com/entur/design-system/compare/@entur/modal@1.5.11...@entur/modal@1.5.12) (2022-04-20)

**Note:** Version bump only for package @entur/modal

## [1.5.11](https://github.com/entur/design-system/compare/@entur/modal@1.5.10...@entur/modal@1.5.11) (2022-04-19)

**Note:** Version bump only for package @entur/modal

## [1.5.10](https://github.com/entur/design-system/compare/@entur/modal@1.5.9...@entur/modal@1.5.10) (2022-03-01)

**Note:** Version bump only for package @entur/modal

## [1.5.9](https://github.com/entur/design-system/compare/@entur/modal@1.5.8...@entur/modal@1.5.9) (2022-02-09)

**Note:** Version bump only for package @entur/modal

## [1.5.8](https://github.com/entur/design-system/compare/@entur/modal@1.5.7...@entur/modal@1.5.8) (2021-11-17)

**Note:** Version bump only for package @entur/modal

## [1.5.7](https://github.com/entur/design-system/compare/@entur/modal@1.5.6...@entur/modal@1.5.7) (2021-09-23)

**Note:** Version bump only for package @entur/modal

## [1.5.6](https://github.com/entur/design-system/compare/@entur/modal@1.5.5...@entur/modal@1.5.6) (2021-09-13)

### Bug Fixes

- **modal:** increase border radius on modals ([8d321aa](https://github.com/entur/design-system/commits/8d321aa3e0e83a410a285763182db22c7b1c96be))

## [1.5.5](https://github.com/entur/design-system/compare/@entur/modal@1.5.4...@entur/modal@1.5.5) (2021-09-07)

### Bug Fixes

- update dependencies ([c76a03c](https://github.com/entur/design-system/commits/c76a03ca6e15951c40b032f618617380dc8f15d1))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [1.5.4](https://github.com/entur/design-system/compare/@entur/modal@1.5.3...@entur/modal@1.5.4) (2021-08-13)

**Note:** Version bump only for package @entur/modal

## [1.5.3](https://github.com/entur/design-system/compare/@entur/modal@1.5.2...@entur/modal@1.5.3) (2021-07-16)

**Note:** Version bump only for package @entur/modal

## [1.5.2](https://github.com/entur/design-system/compare/@entur/modal@1.5.1...@entur/modal@1.5.2) (2021-06-25)

### Bug Fixes

- update dependencies ([85395ed](https://github.com/entur/design-system/commits/85395ed69004335bb173770dfaa634ad542de771))

## [1.5.1](https://github.com/entur/design-system/compare/@entur/modal@1.5.0...@entur/modal@1.5.1) (2021-06-04)

**Note:** Version bump only for package @entur/modal

# [1.5.0](https://github.com/entur/design-system/compare/@entur/modal@1.4.0...@entur/modal@1.5.0) (2021-05-19)

### Features

- **modal:** add animation on modal entry ([f0f0701](https://github.com/entur/design-system/commits/f0f07019a9324b8a697165e5d902fee9cfb21815))

# [1.4.0](https://github.com/entur/design-system/compare/@entur/modal@1.3.16...@entur/modal@1.4.0) (2021-05-05)

### Features

- **modal:** add closeonclickoutside prop ([7fba612](https://github.com/entur/design-system/commits/7fba612263e8c66f732c84447cf3bbf99766073c))

## [1.3.16](https://github.com/entur/design-system/compare/@entur/modal@1.3.15...@entur/modal@1.3.16) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [1.3.15](https://github.com/entur/design-system/compare/@entur/modal@1.3.14...@entur/modal@1.3.15) (2021-04-09)

**Note:** Version bump only for package @entur/modal

## [1.3.14](https://github.com/entur/design-system/compare/@entur/modal@1.3.13...@entur/modal@1.3.14) (2021-03-02)

**Note:** Version bump only for package @entur/modal

## [1.3.13](https://github.com/entur/design-system/compare/@entur/modal@1.3.12...@entur/modal@1.3.13) (2021-02-17)

### Bug Fixes

- **modal:** add border radius for modal windows ([8ed7468](https://github.com/entur/design-system/commits/8ed7468ce9c2544f11ea7113415366236f12041e))

## [1.3.12](https://github.com/entur/design-system/compare/@entur/modal@1.3.11...@entur/modal@1.3.12) (2021-01-29)

**Note:** Version bump only for package @entur/modal

## [1.3.11](https://github.com/entur/design-system/compare/@entur/modal@1.3.10...@entur/modal@1.3.11) (2021-01-20)

**Note:** Version bump only for package @entur/modal

## [1.3.10](https://github.com/entur/design-system/compare/@entur/modal@1.3.9...@entur/modal@1.3.10) (2021-01-13)

### Bug Fixes

- update dependency ([40fd77e](https://github.com/entur/design-system/commits/40fd77ebca7fa8a3d0e82409561e3e3cd63c441d))

## [1.3.9](https://github.com/entur/design-system/compare/@entur/modal@1.3.8...@entur/modal@1.3.9) (2021-01-05)

**Note:** Version bump only for package @entur/modal

## [1.3.8](https://github.com/entur/design-system/compare/@entur/modal@1.3.7...@entur/modal@1.3.8) (2020-12-04)

### Bug Fixes

- **modal:** fix typings of heading ([720abb7](https://github.com/entur/design-system/commits/720abb75c6aec3655fa81abf01abe4d4d40e6b61))

## [1.3.7](https://github.com/entur/design-system/compare/@entur/modal@1.3.6...@entur/modal@1.3.7) (2020-11-10)

**Note:** Version bump only for package @entur/modal

## [1.3.6](https://github.com/entur/design-system/compare/@entur/modal@1.3.5...@entur/modal@1.3.6) (2020-11-05)

**Note:** Version bump only for package @entur/modal

## [1.3.5](https://github.com/entur/design-system/compare/@entur/modal@1.3.4...@entur/modal@1.3.5) (2020-10-28)

**Note:** Version bump only for package @entur/modal

## [1.3.4](https://github.com/entur/design-system/compare/@entur/modal@1.3.3...@entur/modal@1.3.4) (2020-10-23)

**Note:** Version bump only for package @entur/modal

## [1.3.3](https://github.com/entur/design-system/compare/@entur/modal@1.3.2...@entur/modal@1.3.3) (2020-10-16)

**Note:** Version bump only for package @entur/modal

## [1.3.2](https://github.com/entur/design-system/compare/@entur/modal@1.3.1...@entur/modal@1.3.2) (2020-10-09)

**Note:** Version bump only for package @entur/modal

## [1.3.1](https://github.com/entur/design-system/compare/@entur/modal@1.3.0...@entur/modal@1.3.1) (2020-09-25)

**Note:** Version bump only for package @entur/modal

# [1.3.0](https://github.com/entur/design-system/compare/@entur/modal@1.2.0...@entur/modal@1.3.0) (2020-09-14)

### Bug Fixes

- **drawer:** improve automatic focus within in drawer ([f4efa2f](https://github.com/entur/design-system/commits/f4efa2f2ad3d09cf7806d26e0d0526041ac463f7))

### Features

- **drawer:** add overlay prop, for optional overlay ([8577478](https://github.com/entur/design-system/commits/85774782d653138073af2ad73c0924347d80e1aa))

# [1.2.0](https://github.com/entur/design-system/compare/@entur/modal@1.1.29...@entur/modal@1.2.0) (2020-09-10)

### Bug Fixes

- **drawer:** add overflow-y:auto for drawer ([687cea7](https://github.com/entur/design-system/commits/687cea7ac5f3451951930a5a882ffbb3ad3a8615))

### Features

- **drawer:** add style prop support ([77fbf0d](https://github.com/entur/design-system/commits/77fbf0d74450930ca9359b51ca1c09dbe1070fc0))

## [1.1.29](https://github.com/entur/design-system/compare/@entur/modal@1.1.28...@entur/modal@1.1.29) (2020-09-02)

### Bug Fixes

- **modal:** adjust modal backdrop color ([ba08fdc](https://github.com/entur/design-system/commits/ba08fdca717b88a588023e0467d14a8220ef9d5b))

## [1.1.28](https://github.com/entur/design-system/compare/@entur/modal@1.1.27...@entur/modal@1.1.28) (2020-08-26)

**Note:** Version bump only for package @entur/modal

## [1.1.27](https://github.com/entur/design-system/compare/@entur/modal@1.1.26...@entur/modal@1.1.27) (2020-08-19)

**Note:** Version bump only for package @entur/modal

## [1.1.26](https://github.com/entur/design-system/compare/@entur/modal@1.1.25...@entur/modal@1.1.26) (2020-08-11)

**Note:** Version bump only for package @entur/modal

## [1.1.25](https://github.com/entur/design-system/compare/@entur/modal@1.1.24...@entur/modal@1.1.25) (2020-07-24)

**Note:** Version bump only for package @entur/modal

## [1.1.24](https://github.com/entur/design-system/compare/@entur/modal@1.1.23...@entur/modal@1.1.24) (2020-07-22)

**Note:** Version bump only for package @entur/modal

## [1.1.23](https://github.com/entur/design-system/compare/@entur/modal@1.1.22...@entur/modal@1.1.23) (2020-07-16)

### Bug Fixes

- update modal dependency ([bab3f74](https://github.com/entur/design-system/commits/bab3f74d5b379a801eaa057bad2880006e1d32eb))

## [1.1.22](https://github.com/entur/design-system/compare/@entur/modal@1.1.21...@entur/modal@1.1.22) (2020-07-13)

**Note:** Version bump only for package @entur/modal

## [1.1.21](https://github.com/entur/design-system/compare/@entur/modal@1.1.20...@entur/modal@1.1.21) (2020-07-09)

**Note:** Version bump only for package @entur/modal

## [1.1.20](https://github.com/entur/design-system/compare/@entur/modal@1.1.19...@entur/modal@1.1.20) (2020-07-03)

**Note:** Version bump only for package @entur/modal

## [1.1.19](https://github.com/entur/design-system/compare/@entur/modal@1.1.18...@entur/modal@1.1.19) (2020-06-17)

### Bug Fixes

- use iconbutton in modal window ([0ec8929](https://github.com/entur/design-system/commits/0ec8929a339d76fcbb6c1af6d6b39796b0554d11))

## [1.1.18](https://github.com/entur/design-system/compare/@entur/modal@1.1.17...@entur/modal@1.1.18) (2020-05-27)

**Note:** Version bump only for package @entur/modal

## [1.1.17](https://github.com/entur/design-system/compare/@entur/modal@1.1.16...@entur/modal@1.1.17) (2020-05-26)

### Bug Fixes

- fix extraSmall prop for modal ([1aeba26](https://github.com/entur/design-system/commits/1aeba2662d6fcd179b6f959676b6370e6cd4ef63))
- fix size=extraLarge not rendering properly for modal ([1ce2056](https://github.com/entur/design-system/commits/1ce2056438dcb9c80f3357ddf1289a7523e5b51c))
- use iconbutton directly in drawer ([adcab79](https://github.com/entur/design-system/commits/adcab79fd967741467ed5956a4463fbf199c2ed8))

## [1.1.16](https://github.com/entur/design-system/compare/@entur/modal@1.1.15...@entur/modal@1.1.16) (2020-05-20)

**Note:** Version bump only for package @entur/modal

## [1.1.15](https://github.com/entur/design-system/compare/@entur/modal@1.1.14...@entur/modal@1.1.15) (2020-04-27)

**Note:** Version bump only for package @entur/modal

## [1.1.14](https://github.com/entur/design-system/compare/@entur/modal@1.1.13...@entur/modal@1.1.14) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [1.1.13](https://github.com/entur/design-system/compare/@entur/modal@1.1.12...@entur/modal@1.1.13) (2020-04-08)

**Note:** Version bump only for package @entur/modal

## [1.1.12](https://github.com/entur/design-system/compare/@entur/modal@1.1.10...@entur/modal@1.1.12) (2020-03-25)

**Note:** Version bump only for package @entur/modal

## [1.1.11](https://github.com/entur/design-system/compare/@entur/modal@1.1.10...@entur/modal@1.1.11) (2020-03-25)

**Note:** Version bump only for package @entur/modal

## [1.1.10](https://github.com/entur/design-system/compare/@entur/modal@1.1.9...@entur/modal@1.1.10) (2020-03-20)

**Note:** Version bump only for package @entur/modal

## [1.1.9](https://github.com/entur/design-system/compare/@entur/modal@1.1.8...@entur/modal@1.1.9) (2020-03-18)

**Note:** Version bump only for package @entur/modal

## [1.1.8](https://github.com/entur/design-system/compare/@entur/modal@1.1.7...@entur/modal@1.1.8) (2020-03-05)

**Note:** Version bump only for package @entur/modal

## [1.1.7](https://github.com/entur/design-system/compare/@entur/modal@1.1.6...@entur/modal@1.1.7) (2020-02-26)

**Note:** Version bump only for package @entur/modal

## [1.1.6](https://github.com/entur/design-system/compare/@entur/modal@1.1.5...@entur/modal@1.1.6) (2020-02-20)

**Note:** Version bump only for package @entur/modal

## [1.1.5](https://github.com/entur/design-system/compare/@entur/modal@1.1.4...@entur/modal@1.1.5) (2020-02-14)

**Note:** Version bump only for package @entur/modal

## [1.1.4](https://github.com/entur/design-system/compare/@entur/modal@1.1.3...@entur/modal@1.1.4) (2020-02-12)

### Bug Fixes

- fix missing type for spreading of props ([0e5beba](https://github.com/entur/design-system/commits/0e5beba82ea7dde39915cd626e665aa6c15dafbf))

## [1.1.3](https://github.com/entur/design-system/compare/@entur/modal@1.1.2...@entur/modal@1.1.3) (2020-02-10)

**Note:** Version bump only for package @entur/modal

## [1.1.2](https://github.com/entur/design-system/compare/@entur/modal@1.1.1...@entur/modal@1.1.2) (2020-02-05)

**Note:** Version bump only for package @entur/modal

## [1.1.1](https://github.com/entur/design-system/compare/@entur/modal@1.1.0...@entur/modal@1.1.1) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

# [1.1.0](https://github.com/entur/design-system/compare/@entur/modal@1.0.7...@entur/modal@1.1.0) (2020-01-28)

### Features

- **Drawer:** add new component - Drawer ([e869df0](https://github.com/entur/design-system/commits/e869df0946bdc81c177df4b25f3cfe5dee0a7eb5))

## [1.0.7](https://github.com/entur/design-system/compare/@entur/modal@1.0.6...@entur/modal@1.0.7) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [1.0.6](https://github.com/entur/design-system/compare/@entur/modal@1.0.5...@entur/modal@1.0.6) (2020-01-20)

**Note:** Version bump only for package @entur/modal

## [1.0.5](https://github.com/entur/design-system/compare/@entur/modal@1.0.4...@entur/modal@1.0.5) (2020-01-14)

**Note:** Version bump only for package @entur/modal

## [1.0.4](https://github.com/entur/design-system/compare/@entur/modal@1.0.3...@entur/modal@1.0.4) (2020-01-13)

### Bug Fixes

- fix focus styling for close button in modal window ([8d4b02f](https://github.com/entur/design-system/commits/8d4b02f77500200c9a5281c9bb07a629fc3134b1))

## [1.0.3](https://github.com/entur/design-system/compare/@entur/modal@1.0.2...@entur/modal@1.0.3) (2020-01-10)

### Bug Fixes

- **modal:** added a max height to the modal as well as overflow handling. ([32e78d9](https://github.com/entur/design-system/commits/32e78d91b51599591c3cafc35f4adeffce966617))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/modal@1.0.1...@entur/modal@1.0.2) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/modal@1.0.0...@entur/modal@1.0.1) (2020-01-06)

**Note:** Version bump only for package @entur/modal

# [1.0.0](https://github.com/entur/design-system/compare/@entur/modal@0.3.1...@entur/modal@1.0.0) (2019-11-29)

### Bug Fixes

- **Modal, ModalOverlay:** rename isOpen to open ([c910829](https://github.com/entur/design-system/commits/c910829527f3352e73c30ee4a2ae2c79c0d35070))
- **ModalContent:** add aria-labelledby to use the title as label ([400117c](https://github.com/entur/design-system/commits/400117c93b03c693d088d579afa68c4702871330))

### Features

- **Heading1-6:** add margin prop to all headings ([a167485](https://github.com/entur/design-system/commits/a1674852143e8a99bff7c2dbebf20ff09aeea977))
- **Modal, ModalContent:** add support for title and sizes ([5190a2f](https://github.com/entur/design-system/commits/5190a2f29ba410870f8d21621066e3647ccf5e3a))

### BREAKING CHANGES

- **Modal, ModalOverlay:** Rename isOpen to open for the Modal and ModalOverlay components
- **Modal, ModalContent:** The title prop is now required. Remove any top level heading, and use the title prop instead. The
  size prop is now required, too.

## [0.3.1](https://github.com/entur/design-system/compare/@entur/modal@0.3.0...@entur/modal@0.3.1) (2019-11-27)

### Bug Fixes

- **types:** simplify the types to avoid extraneous props ([571ac56](https://github.com/entur/design-system/commits/571ac568abb5a6b2c353d5711418d1058b51a91b))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/modal@0.2.1...@entur/modal@0.3.0) (2019-11-22)

### Bug Fixes

- fixing potential duplication of props naming ([6efd896](https://github.com/entur/design-system/commits/6efd896d381bca09bc047dbdaec6d2629a9571db))

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/modal@0.2.0...@entur/modal@0.2.1) (2019-11-14)

### Bug Fixes

- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

# 0.2.0 (2019-10-30)

### Bug Fixes

- **modal:** add missing dependencies ([c1065c0](https://github.com/entur/design-system/commits/c1065c00e746a99148e2ec0578f50e79c135ac8a))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))
- **modal:** center modals on screen ([3525d8c](https://github.com/entur/design-system/commits/3525d8c572431878582edc7e8bbbbfb2b1276ed3))
- **style:** set a minimum width for all modals ([a4f208f](https://github.com/entur/design-system/commits/a4f208f7a98a8cb671dc8532b360e73d3ce864d1))

### Features

- **modal:** add new package @entur/modal ([642e78c](https://github.com/entur/design-system/commits/642e78cac1f4db4e63ac3c202405c9876b68ff4a))
