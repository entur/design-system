# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.22.7](https://github.com/entur/design-system/compare/@entur/alert@0.22.6...@entur/alert@0.22.7) (2026-12-22)

### Entur Dependency Updates

- **@entur/button:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#525-2026-12-22))
- **@entur/expand:** `^4.1.4` → `^4.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#415-2026-12-22))
- **@entur/tooltip:** `^6.1.6` → `^6.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#617-2026-12-22))
- **@entur/typography:** `^3.3.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#400-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [0.22.6](https://github.com/entur/design-system/compare/@entur/alert@0.22.5...@entur/alert@0.22.6) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.5` → `^6.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#616-2026-12-15))

## [0.22.5](https://github.com/entur/design-system/compare/@entur/alert@0.22.4...@entur/alert@0.22.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.4` → `^6.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#615-2026-12-15))

## [0.22.4](https://github.com/entur/design-system/compare/@entur/alert@0.22.3...@entur/alert@0.22.4) (2026-12-11)

### Bug Fixes

- **alert/toast:** keep a toast under the mouse when another toast is closed ([3d5006f](https://github.com/entur/design-system/commit/3d5006f9cad7e4b1bc8b35d13435fa5dac4e03b7)) ([#561](https://github.com/entur/design-system/pull/561))

  Closing a toast restarted the countdown of the other toasts, even when the
  mouse was still over one of them. A toast could then disappear under the
  mouse, for example when another toast was closed with the keyboard and focus
  then left the toasts. The countdown now stays paused while the mouse is over
  a toast, also when the toasts move up after a close, and restarts when the
  mouse leaves.

- **alert/toast:** let keyboard users pause and close toasts ([b9785c7](https://github.com/entur/design-system/commit/b9785c70336690e3de2e9248ec39ce8acd133238)) ([#561](https://github.com/entur/design-system/pull/561))

  Every toast now has a close button in the tab order. It is shown while the toast is hovered or has keyboard focus, and always on touch screens. Toasts stop counting down while focus is inside one of them, the same way as on hover, so keyboard users get the time they need to read or close them.

  When a toast is closed with the keyboard, focus moves to the close button of the nearest toast that is still shown. When the last toast is closed, focus returns to where it was before it entered the toasts, such as the button that showed the toast. Closing a toast with the mouse does not move focus.

- **alert/toast:** read new toasts with screen readers ([3dc042e](https://github.com/entur/design-system/commit/3dc042e045fc8a3a29a6059de7bd137fae2c33e1)) ([#561](https://github.com/entur/design-system/pull/561))

  VoiceOver did not read toasts when they appeared. Each toast was its own `role="status"` element, inserted with the message already in it, and screen readers only read changes in a live region that already exists.

  ToastProvider now keeps one visually hidden `aria-live="polite"` region mounted from the start, after its children. When a toast appears, its title and content are added there as plain text, without the close button or any links, so each message is read once. The visible toasts keep `role="status"`, with `aria-live="off"`, so tests and code that find toasts with `getByRole('status')` still find only the toasts.

## [0.22.3](https://github.com/entur/design-system/compare/@entur/alert@0.22.2...@entur/alert@0.22.3) (2026-11-27)

### Entur Dependency Updates

- **@entur/button:** `^5.2.2` → `^5.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#523-2026-11-27))
- **@entur/expand:** `^4.1.2` → `^4.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#413-2026-11-27))
- **@entur/icons:** `^10.1.2` → `^10.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1020-2026-11-27))
- **@entur/tooltip:** `^6.1.2` → `^6.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#613-2026-11-27))
- **@entur/typography:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#322-2026-11-27))
- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

## [0.22.2](https://github.com/entur/design-system/compare/@entur/alert@0.22.1...@entur/alert@0.22.2) (2026-11-11)

### Bug Fixes

- **alert:** keep component types working with React 19 types ([1da0ad3](https://github.com/entur/design-system/commit/1da0ad372623767f5bdbf636ec6d2f055ccbdc2e)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

## [0.22.1](https://github.com/entur/design-system/compare/@entur/alert@0.22.0...@entur/alert@0.22.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/expand:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#411-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/tooltip:** `^6.1.0` → `^6.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#611-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [0.22.0](https://github.com/entur/design-system/compare/@entur/alert@0.21.3...@entur/alert@0.22.0) (2026-10-28)

### Features

- **alert:** add a stylesheet without base tokens ([10ba184](https://github.com/entur/design-system/commit/10ba184c75e721ef0be05d88ba6853cf39165151)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/alert/styles/no-base-tokens instead of @entur/alert/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [0.21.3](https://github.com/entur/design-system/compare/@entur/alert@0.21.2...@entur/alert@0.21.3) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/expand:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#407-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/tooltip:** `^6.0.6` → `^6.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#607-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

## [0.21.2](https://github.com/entur/design-system/compare/@entur/alert@0.21.1...@entur/alert@0.21.2) (2026-09-16)

### Entur Dependency Updates

- **@entur/button:** `^5.0.5` → `^5.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#510-2026-09-16))
- **@entur/expand:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#406-2026-09-16))
- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/tooltip:** `^6.0.5` → `^6.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#606-2026-09-16))
- **@entur/typography:** `^3.0.5` → `^3.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#306-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [0.21.1](https://github.com/entur/design-system/compare/@entur/alert@0.21.0...@entur/alert@0.21.1) (2026-09-08)

### Entur Dependency Updates

- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/expand:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#405-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/tooltip:** `^6.0.4` → `^6.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#605-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

# [0.21.0](https://github.com/entur/design-system/compare/@entur/alert@0.20.3...@entur/alert@0.21.0) (2026-08-28)

### Bug Fixes

- **alert/copyable text:** drop the wrapper's empty aria-label and tabindex ([0dae9f8](https://github.com/entur/design-system/commit/0dae9f8493d01f9c9398a71567ab78b05150fa58)) ([#386](https://github.com/entur/design-system/pull/386))

  The wrapper div carried aria-label="", tabIndex={-1} and a type attribute that
  does nothing on a div. Screen readers now announce the copy button itself.

- **alert:** add missing line-height to small alert variant ([2309a0d](https://github.com/entur/design-system/commit/2309a0d3753ec7b1ab405b3f0e82b27295c0eac7)) ([#464](https://github.com/entur/design-system/pull/464))

  The small alert variant set a smaller font-size for its text but no
  matching line-height, so text fell back to the browser default,
  which is shorter than the icon's fixed box. This made the icon look
  larger than and lower than the text. Adding the same font-size/
  line-height pairing used elsewhere in the type scale fixes the
  vertical alignment.

- **alert:** align icon with first line in alerts without a title ([bf8e421](https://github.com/entur/design-system/commit/bf8e421060613594cc3d0fe984a7b1efba71b1fe)) ([#464](https://github.com/entur/design-system/pull/464))

  Alerts without a title vertically centered the icon against the
  whole content block, so the icon drifted away from the text on
  multi-line messages instead of following the first line. Removing
  the centering makes no-title alerts use the same top alignment as
  titled alerts, so the icon lines up with the first line regardless
  of how much text follows.

- **alert:** make icon top-alignment explicit ([aa4008b](https://github.com/entur/design-system/commit/aa4008b07fb241a4b52983823d696df793e3d3bc)) ([#464](https://github.com/entur/design-system/pull/464))

  The icon appeared top-aligned because align-items defaults to
  stretch, which behaves as flex-start when a flex item (the icon)
  has a definite cross-size. Setting align-items: flex-start
  explicitly documents the intent and removes the dependency on that
  implicit fallback behavior.

### Features

- **alert/copyable text:** add a size prop with small and medium ([2b6492d](https://github.com/entur/design-system/commit/2b6492d204133cd1793c1651880049a3b634d0c9)) ([#386](https://github.com/entur/design-system/pull/386))

  The small size gives a 2rem tall box for tighter layouts, e.g. inline with
  running text or in table cells. Medium stays the default.

  Each size lives in its own --size-\* block, matching how button and chip name
  their size modifiers, so the medium margins that used to sit unconditionally on
  the button now belong to a size like every other size-specific rule.

  Sizing the icon button means .eds-contrast .eds-icon-button now has a say in its
  colours, so the copy icon reads the copyabletext icon token explicitly and keeps
  the contrast values the box expects.

- **alert/copyable text:** take the corner radius from Button ([cde257e](https://github.com/entur/design-system/commit/cde257ea4725462d33bd946cb3ca91b0632f9261)) ([#386](https://github.com/entur/design-system/pull/386))

  The box used a flat 4px radius from PreformattedText. It now takes its radius
  per size from Button's radius tokens — 8px on medium and 6px on small — so it
  follows the theme the same way buttons do.

## [0.20.3](https://github.com/entur/design-system/compare/@entur/alert@0.20.2...@entur/alert@0.20.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/button:** `^5.0.2` → `^5.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#503-2026-08-20))
- **@entur/expand:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#403-2026-08-20))
- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))
- **@entur/tooltip:** `^6.0.2` → `^6.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#603-2026-08-20))
- **@entur/typography:** `^3.0.2` → `^3.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#303-2026-08-20))

## [0.20.2](https://github.com/entur/design-system/compare/@entur/alert@0.20.1...@entur/alert@0.20.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/button:** `^5.0.1` → `^5.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#502-2026-08-13))
- **@entur/expand:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#402-2026-08-13))
- **@entur/tooltip:** `^6.0.1` → `^6.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#602-2026-08-13))
- **@entur/typography:** `^3.0.1` → `^3.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#302-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [0.20.1](https://github.com/entur/design-system/compare/@entur/alert@0.20.0...@entur/alert@0.20.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/button:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#501-2026-08-06))
- **@entur/expand:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#401-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/tooltip:** `^6.0.0` → `^6.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#601-2026-08-06))
- **@entur/typography:** `^3.0.0` → `^3.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#301-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [0.20.0](https://github.com/entur/design-system/compare/@entur/alert@0.19.4...@entur/alert@0.20.0) (2026-07-30)

### Bug Fixes

- **alert:** remove React.FC in favor of typed function parameters ([21fcbac](https://github.com/entur/design-system/commit/21fcbac900e4723edcd81e2edb1227938eb033cf)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **alert:** add exports field for ESM-compatible module resolution ([1b11810](https://github.com/entur/design-system/commit/1b11810c863f08926a2cbb4ca7978e12ecac9da1)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **alert:** require React 18 as minimum peer dependency ([0bf5f25](https://github.com/entur/design-system/commit/0bf5f25280dadcf59053fc78d13b0266bd57abdd)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **alert:** undocumented deep imports into dist/ may break.
- **alert:** require React 18 as minimum peer dependency

## [0.19.4](https://github.com/entur/design-system/compare/@entur/alert@0.19.3...@entur/alert@0.19.4) (2026-07-03)

### Entur Dependency Updates

- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/expand:** `^3.7.11` → `^3.7.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3712-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/tooltip:** `^5.3.15` → `^5.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5316-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [0.19.3](https://github.com/entur/design-system/compare/@entur/alert@0.19.1...@entur/alert@0.19.3) (2026-06-22)

### Entur Dependency Updates

- **@entur/button:** `^4.0.9` → `^4.0.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4010-2026-06-22))
- **@entur/expand:** `^3.7.10` → `^3.7.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3711-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))
- **@entur/tooltip:** `^5.3.14` → `^5.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5315-2026-06-22))
- **@entur/typography:** `^2.1.10` → `^2.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2111-2026-06-22))

## [0.19.2](https://github.com/entur/design-system/compare/@entur/alert@0.19.1...@entur/alert@0.19.2) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/expand:** `^3.7.9` → `^3.7.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3710-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/tooltip:** `^5.3.13` → `^5.3.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5314-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [0.19.1](https://github.com/entur/design-system/compare/@entur/alert@0.19.0...@entur/alert@0.19.1) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/expand:** `^3.7.8` → `^3.7.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#379-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/tooltip:** `^5.3.12` → `^5.3.13` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5313-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

# [0.19.0](https://github.com/entur/design-system/compare/@entur/alert@0.18.10...@entur/alert@0.19.0) (2026-06-05)

### Bug Fixes

- **alert/copyable text:** respect onClick prop passed by consumer ([f385fdf](https://github.com/entur/design-system/commit/f385fdfb1af8200a5aa0e6e19f05ab2dbdd44c6c)) ([#363](https://github.com/entur/design-system/pull/363))

### Features

- **alert:** use unified color tokens and remove separate toast styling ([214441b](https://github.com/entur/design-system/commit/214441baf0dd53c3cdc64425a48fe1a6cf56a857)) ([#349](https://github.com/entur/design-system/pull/349))

  Toast alerts now share the same appearance as standard alerts.
  Dark mode no longer applies separate fills and icon colors for toast.

- **tokens:** update primitive, semantic, base and component color tokens ([3ef6220](https://github.com/entur/design-system/commit/3ef622059143f24dcf7c94b19d4b7337fbac3508)) ([#349](https://github.com/entur/design-system/pull/349))

  Updates primitive, semantic, base and component-level color tokens.
  Visual changes affect alert, datepicker, loader, menu, tab, and travel
  components.

## [0.18.11](https://github.com/entur/design-system/compare/@entur/alert@0.18.10...@entur/alert@0.18.11) (2026-05-13)

### Bug Fixes

- **alert/copyable text:** respect onClick prop passed by consumer ([f385fdf](https://github.com/entur/design-system/commit/f385fdfb1af8200a5aa0e6e19f05ab2dbdd44c6c)) ([#363](https://github.com/entur/design-system/pull/363))

## [0.18.10](https://github.com/entur/design-system/compare/@entur/alert@0.18.9...@entur/alert@0.18.10) (2026-04-16)

### Entur Dependency Updates

- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/expand:** `^3.7.5` → `^3.7.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.3.8` → `^5.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5310-2026-04-16))
- **@entur/typography:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.18.8](https://github.com/entur/design-system/compare/@entur/alert@0.18.7...@entur/alert@0.18.8) (2026-03-16)

### Entur Dependency Updates

- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/expand:** `^3.7.4` → `^3.7.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#375-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/tooltip:** `^5.3.6` → `^5.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#538-2026-03-16))
- **@entur/typography:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#215-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [0.18.6](https://github.com/entur/design-system/compare/@entur/alert@0.18.5...@entur/alert@0.18.6) (2026-02-20)

### Entur Dependency Updates

- **@entur/button:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#403-2026-02-20))
- **@entur/expand:** `^3.7.3` → `^3.7.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#374-2026-02-20))
- **@entur/icons:** `^8.4.2` → `^8.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#843-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))
- **@entur/tooltip:** `^5.3.5` → `^5.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#536-2026-02-20))
- **@entur/typography:** `^2.1.3` → `^2.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#214-2026-02-20))

## [0.18.5](https://github.com/entur/design-system/compare/@entur/alert@0.18.4...@entur/alert@0.18.5) (2026-02-05)

### Entur Dependency Updates

- **@entur/tooltip:** `^5.3.4` → `^5.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#535-2026-02-05))

## [0.18.4](https://github.com/entur/design-system/compare/@entur/alert@0.18.3...@entur/alert@0.18.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/expand:** `^3.7.2` → `^3.7.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#373-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/tooltip:** `^5.3.3` → `^5.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#534-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [0.18.3](https://github.com/entur/design-system/compare/@entur/alert@0.18.2...@entur/alert@0.18.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))
- **@entur/tooltip:** `^5.3.2` → `^5.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#533-2026-01-23))

## [0.18.2](https://github.com/entur/design-system/compare/@entur/alert@0.18.1...@entur/alert@0.18.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/expand:** `^3.7.0` → `^3.7.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#372-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/tooltip:** `^5.3.0` → `^5.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#532-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [0.18.0](https://github.com/entur/design-system/compare/@entur/alert@0.17.19...@entur/alert@0.18.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [0.17.19](https://github.com/entur/design-system/compare/@entur/alert@0.17.18...@entur/alert@0.17.19) (2025-11-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.18` → `^3.3.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3319-2025-11-24))
- **@entur/expand:** `^3.6.18` → `^3.6.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3619-2025-11-24))
- **@entur/icons:** `^8.2.0` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#830-2025-11-24))
- **@entur/tooltip:** `^5.2.17` → `^5.2.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5218-2025-11-24))
- **@entur/typography:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#204-2025-11-24))

## [0.17.18](https://github.com/entur/design-system/compare/@entur/alert@0.17.17...@entur/alert@0.17.18) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/expand:** `^3.6.17` → `^3.6.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3618-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/tooltip:** `^5.2.16` → `^5.2.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5217-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [0.17.17](https://github.com/entur/design-system/compare/@entur/alert@0.17.16...@entur/alert@0.17.17) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/expand:** `^3.6.16` → `^3.6.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3617-2025-10-17))
- **@entur/tooltip:** `^5.2.15` → `^5.2.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5216-2025-10-17))
- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

## [0.17.16](https://github.com/entur/design-system/compare/@entur/alert@0.17.15...@entur/alert@0.17.16) (2025-09-30)

### Entur Dependency Updates

- **@entur/button:** `^3.3.15` → `^3.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3316-2025-09-30))
- **@entur/expand:** `^3.6.15` → `^3.6.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3616-2025-09-30))
- **@entur/icons:** `^8.0.2` → `^8.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#810-2025-09-30))
- **@entur/tokens:** `^3.19.3` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/tooltip:** `^5.2.14` → `^5.2.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5215-2025-09-30))
- **@entur/typography:** `^2.0.0` → `^2.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#201-2025-09-30))

## [0.17.15](https://github.com/entur/design-system/compare/@entur/alert@0.17.14...@entur/alert@0.17.15) (2025-09-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/expand:** `^3.6.13` → `^3.6.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3615-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.2.13` → `^5.2.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.17.13](https://github.com/entur/design-system/compare/@entur/alert@0.17.12...@entur/alert@0.17.13) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.17.12](https://github.com/entur/design-system/compare/@entur/alert@0.17.11...@entur/alert@0.17.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/button:** `^3.3.11` → `^3.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3312-2025-06-27))
- **@entur/expand:** `^3.6.11` → `^3.6.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3612-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/tooltip:** `^5.2.11` → `^5.2.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5212-2025-06-27))
- **@entur/typography:** `^1.9.11` → `^1.9.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1912-2025-06-27))

## [0.17.11](https://github.com/entur/design-system/compare/@entur/alert@0.17.10...@entur/alert@0.17.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/expand:** `^3.6.10` → `^3.6.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3611-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/tooltip:** `^5.2.10` → `^5.2.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5211-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [0.17.10](https://github.com/entur/design-system/compare/@entur/alert@0.17.10-beta.0...@entur/alert@0.17.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/expand:** `^3.6.10-beta.0` → `^3.6.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3610-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/tooltip:** `^5.2.10-beta.0` → `^5.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [0.17.10-beta.0](https://github.com/entur/design-system/compare/@entur/alert@0.17.9...@entur/alert@0.17.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/expand:** `^3.6.9` → `^3.6.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3610-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/tooltip:** `^5.2.9` → `^5.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [0.17.9](https://github.com/entur/design-system/compare/@entur/alert@0.17.8...@entur/alert@0.17.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/expand:** `^3.6.8` → `^3.6.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#369-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/tooltip:** `^5.2.8` → `^5.2.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#529-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [0.17.8](https://github.com/entur/design-system/compare/@entur/alert@0.17.7...@entur/alert@0.17.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/expand:** `^3.6.7` → `^3.6.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#368-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/tooltip:** `^5.2.7` → `^5.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#528-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [0.17.7](https://github.com/entur/design-system/compare/@entur/alert@0.17.6...@entur/alert@0.17.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/expand:** `^3.6.6` → `^3.6.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#367-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/tooltip:** `^5.2.6` → `^5.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#527-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [0.17.6](https://github.com/entur/design-system/compare/@entur/alert@0.17.5...@entur/alert@0.17.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/button:** `^3.3.5` → `^3.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#336-2025-04-23))
- **@entur/expand:** `^3.6.5` → `^3.6.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#366-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/tooltip:** `^5.2.5` → `^5.2.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#526-2025-04-23))
- **@entur/typography:** `^1.9.5` → `^1.9.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#196-2025-04-23))

## [0.17.5](https://github.com/entur/design-system/compare/@entur/alert@0.17.4...@entur/alert@0.17.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/expand:** `^3.6.4` → `^3.6.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#365-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/tooltip:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#525-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

## [0.17.4](https://github.com/entur/design-system/compare/@entur/alert@0.17.3...@entur/alert@0.17.4) (2025-03-24)

### Bug Fixes

- **alert:** remove data-color-mode attribute on IconButton ([09bd856](https://github.com/entur/design-system/commit/09bd85680e98d09bef3537f1e193bb0337b6796a)) ([#68](https://github.com/entur/design-system/pull/68))

## [0.17.3](https://github.com/entur/design-system/compare/@entur/alert@0.17.2...@entur/alert@0.17.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/expand:** `^3.6.2` → `^3.6.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#363-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))
- **@entur/tooltip:** `^5.2.2` → `^5.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#523-2025-03-05))
- **@entur/typography:** `^1.9.2` → `^1.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#193-2025-03-05))

## [0.17.2](https://github.com/entur/design-system/compare/@entur/alert@0.17.1...@entur/alert@0.17.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/expand:** `^3.6.1` → `^3.6.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#362-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/tooltip:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#522-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [0.17.1](https://github.com/entur/design-system/compare/@entur/alert@0.17.0...@entur/alert@0.17.1) (2025-02-20)

### Bug Fixes

- **alert:** etu-55268 add border again ([c1aec93](https://github.com/entur/design-system/commit/c1aec93a7fc3612a27f140cd464e2a33dce05710)) ([#50](https://github.com/entur/design-system/pull/50))
- **toast:** etu-ETU-55268 replace transparent background on toasts to filled ([f9629f4](https://github.com/entur/design-system/commit/f9629f4f96f73b5571277350ea6aaf6b414b39a1)) ([#50](https://github.com/entur/design-system/pull/50))

# [0.17.0](https://github.com/entur/design-system/compare/@entur/alert@0.16.24...@entur/alert@0.17.0) (2025-01-24)

### Bug Fixes

- **alert:** break long words ([ee4b557](https://github.com/entur/design-system/commit/ee4b5571e00c471d474f1f8aecf8e267518d0802)) ([#43](https://github.com/entur/design-system/pull/43))
- **alert:** etu-45159 fix center align on alerts without title ([b66a456](https://github.com/entur/design-system/commit/b66a456c6b88cc4281f9de5ea23c0bab7b8da6b8)) ([#41](https://github.com/entur/design-system/pull/41))
- **alert:** etu-55188 fix focus-contrast on expandbutton ([80b423e](https://github.com/entur/design-system/commit/80b423efe9da0f83006c817f7c4bfce7facb26dd)) ([#41](https://github.com/entur/design-system/pull/41))
- **toast:** fix breaking text in toast on hover ([92c25ea](https://github.com/entur/design-system/commit/92c25ea769e8034b21f72057bc8916f7b804aade)) ([#47](https://github.com/entur/design-system/pull/47))

### Features

- **alert:** replace focus-within with focus-visible ([b5e60f1](https://github.com/entur/design-system/commit/b5e60f1677a1dac3746bf6cf53e0aa683a1956ab)) ([#41](https://github.com/entur/design-system/pull/41))

## [0.16.24](https://github.com/entur/design-system/compare/@entur/alert@0.16.23...@entur/alert@0.16.24) (2025-01-15)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/expand:** `^3.5.26` → `^3.5.27` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3527-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/tooltip:** `^5.1.5` → `^5.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#516-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [0.16.23](https://github.com/entur/design-system/compare/@entur/alert@0.16.23-RC.0...@entur/alert@0.16.23) (2025-01-14)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/expand:** `^3.5.26-RC.0` → `^3.5.26` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3526-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/tooltip:** `^5.1.5-RC.0` → `^5.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [0.16.23-RC.0](https://github.com/entur/design-system/compare/@entur/alert@0.16.22...@entur/alert@0.16.23-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/expand:** `^3.5.25` → `^3.5.26-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3526-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/tooltip:** `^5.1.4` → `^5.1.5-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [0.16.22](https://github.com/entur/design-system/compare/@entur/alert@0.16.21...@entur/alert@0.16.22) (2024-12-06)

**Note:** Version bump only for package @entur/alert

## [0.16.21](https://github.com/entur/design-system/compare/@entur/alert@0.16.20...@entur/alert@0.16.21) (2024-11-20)

**Note:** Version bump only for package @entur/alert

## [0.16.20](https://github.com/entur/design-system/compare/@entur/alert@0.16.19...@entur/alert@0.16.20) (2024-11-12)

**Note:** Version bump only for package @entur/alert

## [0.16.19](https://github.com/entur/design-system/compare/@entur/alert@0.16.18...@entur/alert@0.16.19) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [0.16.18](https://github.com/entur/design-system/compare/@entur/alert@0.16.17...@entur/alert@0.16.18) (2024-10-16)

**Note:** Version bump only for package @entur/alert

## [0.16.17](https://github.com/entur/design-system/compare/@entur/alert@0.16.16...@entur/alert@0.16.17) (2024-10-03)

**Note:** Version bump only for package @entur/alert

## [0.16.16](https://github.com/entur/design-system/compare/@entur/alert@0.16.15...@entur/alert@0.16.16) (2024-09-19)

**Note:** Version bump only for package @entur/alert

## [0.16.15](https://github.com/entur/design-system/compare/@entur/alert@0.16.14...@entur/alert@0.16.15) (2024-09-10)

**Note:** Version bump only for package @entur/alert

## [0.16.14](https://github.com/entur/design-system/compare/@entur/alert@0.16.13...@entur/alert@0.16.14) (2024-08-28)

**Note:** Version bump only for package @entur/alert

## [0.16.13](https://github.com/entur/design-system/compare/@entur/alert@0.16.12...@entur/alert@0.16.13) (2024-08-12)

**Note:** Version bump only for package @entur/alert

## [0.16.12](https://github.com/entur/design-system/compare/@entur/alert@0.16.11...@entur/alert@0.16.12) (2024-07-11)

**Note:** Version bump only for package @entur/alert

## [0.16.11](https://github.com/entur/design-system/compare/@entur/alert@0.16.10...@entur/alert@0.16.11) (2024-07-11)

**Note:** Version bump only for package @entur/alert

## [0.16.10](https://github.com/entur/design-system/compare/@entur/alert@0.16.9...@entur/alert@0.16.10) (2024-06-11)

**Note:** Version bump only for package @entur/alert

## [0.16.9](https://github.com/entur/design-system/compare/@entur/alert@0.16.8...@entur/alert@0.16.9) (2024-05-29)

**Note:** Version bump only for package @entur/alert

## [0.16.8](https://github.com/entur/design-system/compare/@entur/alert@0.16.7...@entur/alert@0.16.8) (2024-05-21)

**Note:** Version bump only for package @entur/alert

## [0.16.7](https://github.com/entur/design-system/compare/@entur/alert@0.16.6...@entur/alert@0.16.7) (2024-05-13)

**Note:** Version bump only for package @entur/alert

## [0.16.6](https://github.com/entur/design-system/compare/@entur/alert@0.16.5...@entur/alert@0.16.6) (2024-05-07)

**Note:** Version bump only for package @entur/alert

## [0.16.5](https://github.com/entur/design-system/compare/@entur/alert@0.16.4...@entur/alert@0.16.5) (2024-04-24)

**Note:** Version bump only for package @entur/alert

## [0.16.4](https://github.com/entur/design-system/compare/@entur/alert@0.16.3...@entur/alert@0.16.4) (2024-04-22)

**Note:** Version bump only for package @entur/alert

## [0.16.3](https://github.com/entur/design-system/compare/@entur/alert@0.16.2...@entur/alert@0.16.3) (2024-04-18)

**Note:** Version bump only for package @entur/alert

## [0.16.2](https://github.com/entur/design-system/compare/@entur/alert@0.16.1...@entur/alert@0.16.2) (2024-04-18)

**Note:** Version bump only for package @entur/alert

## [0.16.1](https://github.com/entur/design-system/compare/@entur/alert@0.16.0...@entur/alert@0.16.1) (2024-04-12)

**Note:** Version bump only for package @entur/alert

# [0.16.0](https://github.com/entur/design-system/compare/@entur/alert@0.15.25...@entur/alert@0.16.0) (2024-04-11)

### Bug Fixes

- **alert:** replaced deprecated ValidationIcon ([571e9a2](https://github.com/entur/design-system/commits/571e9a2ce0d07409356cd7a41495854837aa5610))

### Features

- **alert:** add new VariantType and deprecate the old one ([ebfea71](https://github.com/entur/design-system/commits/ebfea715f1660335a8cd287fca253abe21e444db))

## [0.15.25](https://github.com/entur/design-system/compare/@entur/alert@0.15.24...@entur/alert@0.15.25) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [0.15.24](https://github.com/entur/design-system/compare/@entur/alert@0.15.23...@entur/alert@0.15.24) (2024-03-27)

**Note:** Version bump only for package @entur/alert

## [0.15.23](https://github.com/entur/design-system/compare/@entur/alert@0.15.22...@entur/alert@0.15.23) (2024-03-25)

**Note:** Version bump only for package @entur/alert

## [0.15.22](https://github.com/entur/design-system/compare/@entur/alert@0.15.21...@entur/alert@0.15.22) (2024-03-21)

**Note:** Version bump only for package @entur/alert

## [0.15.21](https://github.com/entur/design-system/compare/@entur/alert@0.15.20...@entur/alert@0.15.21) (2024-03-15)

**Note:** Version bump only for package @entur/alert

## [0.15.20](https://github.com/entur/design-system/compare/@entur/alert@0.15.19...@entur/alert@0.15.20) (2024-03-06)

### Bug Fixes

- **toast:** export toast types ([1e146f8](https://github.com/entur/design-system/commits/1e146f8dd1c3aeaf1fcdb6617e9a137d2cab2120))

## [0.15.19](https://github.com/entur/design-system/compare/@entur/alert@0.15.18...@entur/alert@0.15.19) (2024-02-22)

**Note:** Version bump only for package @entur/alert

## [0.15.18](https://github.com/entur/design-system/compare/@entur/alert@0.15.17...@entur/alert@0.15.18) (2024-02-12)

**Note:** Version bump only for package @entur/alert

## [0.15.17](https://github.com/entur/design-system/compare/@entur/alert@0.15.16...@entur/alert@0.15.17) (2024-02-01)

**Note:** Version bump only for package @entur/alert

## [0.15.16](https://github.com/entur/design-system/compare/@entur/alert@0.15.15...@entur/alert@0.15.16) (2024-01-24)

**Note:** Version bump only for package @entur/alert

## [0.15.15](https://github.com/entur/design-system/compare/@entur/alert@0.15.14...@entur/alert@0.15.15) (2024-01-08)

### Bug Fixes

- **button:** from 1px to 2px border on iconbutton ([0e8ba64](https://github.com/entur/design-system/commits/0e8ba649f910cd115e2efd7b6dd2385694243dad))
- **iconbutton:** replaces border with outline ([ad8a877](https://github.com/entur/design-system/commits/ad8a877400388e5983263397791d81afec5b2212))

## [0.15.14](https://github.com/entur/design-system/compare/@entur/alert@0.15.13...@entur/alert@0.15.14) (2023-12-22)

### Bug Fixes

- add missing type="button" to several buttons ([c5ddbac](https://github.com/entur/design-system/commits/c5ddbac0ec3043694708fe146df77619218cb240))
- copyable text visual bugs ([25305d7](https://github.com/entur/design-system/commits/25305d7b3fdc31dc08ed6585ea35665dca379f43))

## [0.15.13](https://github.com/entur/design-system/compare/@entur/alert@0.15.12...@entur/alert@0.15.13) (2023-12-18)

**Note:** Version bump only for package @entur/alert

## [0.15.12](https://github.com/entur/design-system/compare/@entur/alert@0.15.11...@entur/alert@0.15.12) (2023-12-14)

### Bug Fixes

- **alert:** alert needs tooltip as dependency ([58a4dbe](https://github.com/entur/design-system/commits/58a4dbe1260fc3a2d8117f6c0e239eaacc528ffa))

## [0.15.11](https://github.com/entur/design-system/compare/@entur/alert@0.15.10...@entur/alert@0.15.11) (2023-12-12)

### Bug Fixes

- **SmallAlert:** fix closebutton in SmallAlert ([7c17b20](https://github.com/entur/design-system/commits/7c17b209fc6cb072fcca0f956dbd7cdad65bd501))

## [0.15.10](https://github.com/entur/design-system/compare/@entur/alert@0.15.9...@entur/alert@0.15.10) (2023-12-11)

**Note:** Version bump only for package @entur/alert

## [0.15.8](https://github.com/entur/design-system/compare/@entur/alert@0.15.7...@entur/alert@0.15.8) (2023-12-04)

**Note:** Version bump only for package @entur/alert

## [0.15.7](https://github.com/entur/design-system/compare/@entur/alert@0.15.6...@entur/alert@0.15.7) (2023-11-16)

**Note:** Version bump only for package @entur/alert

## [0.15.6](https://github.com/entur/design-system/compare/@entur/alert@0.15.5...@entur/alert@0.15.6) (2023-10-30)

**Note:** Version bump only for package @entur/alert

## [0.15.5](https://github.com/entur/design-system/compare/@entur/alert@0.15.4...@entur/alert@0.15.5) (2023-10-23)

**Note:** Version bump only for package @entur/alert

## [0.15.4](https://github.com/entur/design-system/compare/@entur/alert@0.15.3...@entur/alert@0.15.4) (2023-10-11)

**Note:** Version bump only for package @entur/alert

## [0.15.3](https://github.com/entur/design-system/compare/@entur/alert@0.15.2...@entur/alert@0.15.3) (2023-10-11)

**Note:** Version bump only for package @entur/alert

## [0.15.2](https://github.com/entur/design-system/compare/@entur/alert@0.15.1...@entur/alert@0.15.2) (2023-10-06)

**Note:** Version bump only for package @entur/alert

## [0.15.1](https://github.com/entur/design-system/compare/@entur/alert@0.15.0...@entur/alert@0.15.1) (2023-10-06)

**Note:** Version bump only for package @entur/alert

# [0.15.0](https://github.com/entur/design-system/compare/@entur/alert@0.14.13...@entur/alert@0.15.0) (2023-10-03)

### Features

- **copyable text:** update copyable text design ([13a97b0](https://github.com/entur/design-system/commits/13a97b066346625cbbc5fc0c2efcda8dd0be451c))

## [0.14.13](https://github.com/entur/design-system/compare/@entur/alert@0.14.11...@entur/alert@0.14.13) (2023-09-25)

**Note:** Version bump only for package @entur/alert

## [0.14.12](https://github.com/entur/design-system/compare/@entur/alert@0.14.11...@entur/alert@0.14.12) (2023-09-25)

**Note:** Version bump only for package @entur/alert

## [0.14.11](https://github.com/entur/design-system/compare/@entur/alert@0.14.10...@entur/alert@0.14.11) (2023-09-08)

**Note:** Version bump only for package @entur/alert

## [0.14.10](https://github.com/entur/design-system/compare/@entur/alert@0.14.9...@entur/alert@0.14.10) (2023-08-28)

**Note:** Version bump only for package @entur/alert

## [0.14.8](https://github.com/entur/design-system/compare/@entur/alert@0.14.7...@entur/alert@0.14.8) (2023-08-10)

**Note:** Version bump only for package @entur/alert

## [0.14.7](https://github.com/entur/design-system/compare/@entur/alert@0.14.6...@entur/alert@0.14.7) (2023-08-09)

**Note:** Version bump only for package @entur/alert

## [0.14.6](https://github.com/entur/design-system/compare/@entur/alert@0.14.5...@entur/alert@0.14.6) (2023-07-19)

**Note:** Version bump only for package @entur/alert

## [0.14.5](https://github.com/entur/design-system/compare/@entur/alert@0.14.4...@entur/alert@0.14.5) (2023-07-19)

**Note:** Version bump only for package @entur/alert

## [0.14.4](https://github.com/entur/design-system/compare/@entur/alert@0.14.3...@entur/alert@0.14.4) (2023-07-18)

**Note:** Version bump only for package @entur/alert

## [0.14.3](https://github.com/entur/design-system/compare/@entur/alert@0.14.2...@entur/alert@0.14.3) (2023-05-11)

**Note:** Version bump only for package @entur/alert

## [0.14.2](https://github.com/entur/design-system/compare/@entur/alert@0.14.1...@entur/alert@0.14.2) (2023-04-24)

**Note:** Version bump only for package @entur/alert

## [0.14.1](https://github.com/entur/design-system/compare/@entur/alert@0.14.0...@entur/alert@0.14.1) (2023-04-21)

**Note:** Version bump only for package @entur/alert

# [0.14.0](https://github.com/entur/design-system/compare/@entur/alert@0.11.28...@entur/alert@0.14.0) (2023-04-13)

### Bug Fixes

- **alert box:** add missing description to icon in alert box ([61bc6d9](https://github.com/entur/design-system/commits/61bc6d9e4282ef59ae1fae4042369415a721bc6e))

### Features

- **copyable text:** add textToCopy prop for when copying different text than is displayed ([0ed985e](https://github.com/entur/design-system/commits/0ed985e34219d03c5b6715c5a6f5371cfbd192e0))

# [0.13.0](https://github.com/entur/design-system/compare/@entur/alert@0.11.28...@entur/alert@0.13.0) (2023-04-05)

### Features

- **copyable text:** add textToCopy prop for when copying different text than is displayed ([0ed985e](https://github.com/entur/design-system/commits/0ed985e34219d03c5b6715c5a6f5371cfbd192e0))

# [0.12.0](https://github.com/entur/design-system/compare/@entur/alert@0.11.28...@entur/alert@0.12.0) (2023-04-04)

### Features

- **copyable text:** add textToCopy prop for when copying different text than is displayed ([0ed985e](https://github.com/entur/design-system/commits/0ed985e34219d03c5b6715c5a6f5371cfbd192e0))

## [0.11.28](https://github.com/entur/design-system/compare/@entur/alert@0.11.27...@entur/alert@0.11.28) (2023-04-03)

**Note:** Version bump only for package @entur/alert

## [0.11.27](https://github.com/entur/design-system/compare/@entur/alert@0.11.26...@entur/alert@0.11.27) (2023-04-03)

**Note:** Version bump only for package @entur/alert

## [0.11.26](https://github.com/entur/design-system/compare/@entur/alert@0.11.25...@entur/alert@0.11.26) (2023-03-27)

**Note:** Version bump only for package @entur/alert

## [0.11.25](https://github.com/entur/design-system/compare/@entur/alert@0.11.24...@entur/alert@0.11.25) (2023-03-13)

**Note:** Version bump only for package @entur/alert

## [0.11.24](https://github.com/entur/design-system/compare/@entur/alert@0.11.23...@entur/alert@0.11.24) (2023-03-07)

**Note:** Version bump only for package @entur/alert

## [0.11.23](https://github.com/entur/design-system/compare/@entur/alert@0.11.22...@entur/alert@0.11.23) (2023-03-03)

**Note:** Version bump only for package @entur/alert

## [0.11.22](https://github.com/entur/design-system/compare/@entur/alert@0.11.18...@entur/alert@0.11.22) (2023-02-17)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [0.11.21](https://github.com/entur/design-system/compare/@entur/alert@0.11.18...@entur/alert@0.11.21) (2023-02-15)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [0.11.20](https://github.com/entur/design-system/compare/@entur/alert@0.11.18...@entur/alert@0.11.20) (2023-02-15)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [0.11.19](https://github.com/entur/design-system/compare/@entur/alert@0.11.18...@entur/alert@0.11.19) (2023-02-09)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [0.11.18](https://github.com/entur/design-system/compare/@entur/alert@0.11.17...@entur/alert@0.11.18) (2023-02-02)

**Note:** Version bump only for package @entur/alert

## [0.11.16](https://github.com/entur/design-system/compare/@entur/alert@0.11.15...@entur/alert@0.11.16) (2023-01-19)

**Note:** Version bump only for package @entur/alert

## [0.11.15](https://github.com/entur/design-system/compare/@entur/alert@0.11.12...@entur/alert@0.11.15) (2022-12-09)

**Note:** Version bump only for package @entur/alert

## [0.11.14](https://github.com/entur/design-system/compare/@entur/alert@0.11.13...@entur/alert@0.11.14) (2022-11-24)

**Note:** Version bump only for package @entur/alert

## [0.11.13](https://github.com/entur/design-system/compare/@entur/alert@0.11.12...@entur/alert@0.11.13) (2022-10-31)

**Note:** Version bump only for package @entur/alert

## [0.11.12](https://github.com/entur/design-system/compare/@entur/alert@0.11.11...@entur/alert@0.11.12) (2022-10-31)

**Note:** Version bump only for package @entur/alert

## [0.11.11](https://github.com/entur/design-system/compare/@entur/alert@0.11.10...@entur/alert@0.11.11) (2022-10-31)

**Note:** Version bump only for package @entur/alert

## [0.11.10](https://github.com/entur/design-system/compare/@entur/alert@0.11.9...@entur/alert@0.11.10) (2022-10-20)

**Note:** Version bump only for package @entur/alert

## [0.11.9](https://github.com/entur/design-system/compare/@entur/alert@0.11.8...@entur/alert@0.11.9) (2022-10-20)

### Bug Fixes

- add children to toast provider ([162766b](https://github.com/entur/design-system/commits/162766bb46e9798e9da267e927b62339feb310f2))

## [0.11.8](https://github.com/entur/design-system/compare/@entur/alert@0.11.7...@entur/alert@0.11.8) (2022-10-12)

**Note:** Version bump only for package @entur/alert

## [0.11.6](https://github.com/entur/design-system/compare/@entur/alert@0.11.5...@entur/alert@0.11.6) (2022-08-31)

**Note:** Version bump only for package @entur/alert

## [0.11.5](https://github.com/entur/design-system/compare/@entur/alert@0.11.4...@entur/alert@0.11.5) (2022-08-24)

**Note:** Version bump only for package @entur/alert

## [0.11.4](https://github.com/entur/design-system/compare/@entur/alert@0.11.3...@entur/alert@0.11.4) (2022-08-09)

**Note:** Version bump only for package @entur/alert

## [0.11.3](https://github.com/entur/design-system/compare/@entur/alert@0.11.2...@entur/alert@0.11.3) (2022-07-05)

**Note:** Version bump only for package @entur/alert

## [0.11.2](https://github.com/entur/design-system/compare/@entur/alert@0.11.1...@entur/alert@0.11.2) (2022-06-24)

**Note:** Version bump only for package @entur/alert

## [0.11.1](https://github.com/entur/design-system/compare/@entur/alert@0.11.0...@entur/alert@0.11.1) (2022-06-02)

**Note:** Version bump only for package @entur/alert

# [0.11.0](https://github.com/entur/design-system/compare/@entur/alert@0.10.6...@entur/alert@0.11.0) (2022-05-13)

### Features

- **toast:** add exit animation for toast alert ([0e29579](https://github.com/entur/design-system/commits/0e29579bea29d3b591752dd479e33989d8c8bcf1))

## [0.10.6](https://github.com/entur/design-system/compare/@entur/alert@0.10.5...@entur/alert@0.10.6) (2022-05-04)

**Note:** Version bump only for package @entur/alert

## [0.10.5](https://github.com/entur/design-system/compare/@entur/alert@0.10.4...@entur/alert@0.10.5) (2022-04-27)

### Bug Fixes

- **small alertbox:** fix alert icon not being centered on text on smaller screen sizes ([050b393](https://github.com/entur/design-system/commits/050b3932866ef8ba73565335f88aa10ccdcee48d))

## [0.10.4](https://github.com/entur/design-system/compare/@entur/alert@0.10.3...@entur/alert@0.10.4) (2022-04-20)

**Note:** Version bump only for package @entur/alert

## [0.10.3](https://github.com/entur/design-system/compare/@entur/alert@0.10.2...@entur/alert@0.10.3) (2022-04-19)

**Note:** Version bump only for package @entur/alert

## [0.10.2](https://github.com/entur/design-system/compare/@entur/alert@0.10.1...@entur/alert@0.10.2) (2022-03-01)

**Note:** Version bump only for package @entur/alert

## [0.10.1](https://github.com/entur/design-system/compare/@entur/alert@0.10.0...@entur/alert@0.10.1) (2022-02-09)

**Note:** Version bump only for package @entur/alert

# [0.10.0](https://github.com/entur/design-system/compare/@entur/alert@0.9.1...@entur/alert@0.10.0) (2022-01-21)

### Features

- **copyable text:** add new CopyableText component ([b793604](https://github.com/entur/design-system/commits/b7936040b0fe054e061af4d6a0b56279b3e6ed1c))

## [0.9.1](https://github.com/entur/design-system/compare/@entur/alert@0.9.0...@entur/alert@0.9.1) (2021-11-17)

### Bug Fixes

- **smallalertbox:** fix closable prop warning ([7808494](https://github.com/entur/design-system/commits/780849470227e2e1edf847b3d58c1b81b5b70c1c))

# [0.9.0](https://github.com/entur/design-system/compare/@entur/alert@0.8.3...@entur/alert@0.9.0) (2021-10-18)

### Bug Fixes

- **alert box:** adjust close button focus styling ([b163918](https://github.com/entur/design-system/commits/b1639187829e5f8d8ae971ea68f80ad0d7115c88))

### Features

- **smallalertbox:** add closable prop ([f07bba6](https://github.com/entur/design-system/commits/f07bba67ecb0829cd13f81ddb425771129efda33))

## [0.8.3](https://github.com/entur/design-system/compare/@entur/alert@0.8.2...@entur/alert@0.8.3) (2021-09-23)

### Bug Fixes

- **expandablealertbox:** fix focus styling for expand button ([7c0c604](https://github.com/entur/design-system/commits/7c0c604b39066498d833234cdaa919049569f6f2))
- **smallalertbox:** fix icon position ([e53eb11](https://github.com/entur/design-system/commits/e53eb110df787725342d8004621fc8940a4f7744))

## [0.8.2](https://github.com/entur/design-system/compare/@entur/alert@0.8.1...@entur/alert@0.8.2) (2021-09-13)

### Bug Fixes

- **alertbox:** adjust border colors for alertbox ([9650c53](https://github.com/entur/design-system/commits/9650c53aad246959bf107b4600648df536a70fe6))
- **alertbox:** use new outlined icons in alertbox ([ff0e256](https://github.com/entur/design-system/commits/ff0e256162a677dc68ca5f57652db48680063a0d))

## [0.8.1](https://github.com/entur/design-system/compare/@entur/alert@0.8.0...@entur/alert@0.8.1) (2021-09-07)

### Bug Fixes

- improve typings ([0bf1a31](https://github.com/entur/design-system/commits/0bf1a310db9deb36cef83a6273bb1be762c2af90))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

# [0.8.0](https://github.com/entur/design-system/compare/@entur/alert@0.7.16...@entur/alert@0.8.0) (2021-07-16)

### Bug Fixes

- **expandable alert box:** fix icon position ([a1b5f55](https://github.com/entur/design-system/commits/a1b5f555d867757b09de2968cecec6f10432e2cc))
- **expandablealertbox:** fix close and open label props not being set ([f3b17d4](https://github.com/entur/design-system/commits/f3b17d47c4afb08830ddf38c36af8c262ec01bc2))

### Features

- **toast:** add bounce in animation for toasts ([f85b6cc](https://github.com/entur/design-system/commits/f85b6cc51ffd77256799d905fb8e9e3ea184b21e))
- **toastprovider:** add classname and style prop ([db6227c](https://github.com/entur/design-system/commits/db6227c6fd372b1beb9c0b53b7326a9808d6be1f))

## [0.7.16](https://github.com/entur/design-system/compare/@entur/alert@0.7.15...@entur/alert@0.7.16) (2021-06-25)

### Bug Fixes

- update dependencies ([84d2366](https://github.com/entur/design-system/commits/84d236602fc0bf56b6a466ca7ecff4fcededb5fc))

## [0.7.15](https://github.com/entur/design-system/compare/@entur/alert@0.7.14...@entur/alert@0.7.15) (2021-05-05)

**Note:** Version bump only for package @entur/alert

## [0.7.14](https://github.com/entur/design-system/compare/@entur/alert@0.7.13...@entur/alert@0.7.14) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [0.7.13](https://github.com/entur/design-system/compare/@entur/alert@0.7.12...@entur/alert@0.7.13) (2021-04-09)

**Note:** Version bump only for package @entur/alert

## [0.7.12](https://github.com/entur/design-system/compare/@entur/alert@0.7.11...@entur/alert@0.7.12) (2021-03-02)

**Note:** Version bump only for package @entur/alert

## [0.7.11](https://github.com/entur/design-system/compare/@entur/alert@0.7.10...@entur/alert@0.7.11) (2021-02-17)

**Note:** Version bump only for package @entur/alert

## [0.7.10](https://github.com/entur/design-system/compare/@entur/alert@0.7.9...@entur/alert@0.7.10) (2021-02-05)

### Bug Fixes

- **toastalert:** center title if no children content ([78571b9](https://github.com/entur/design-system/commits/78571b99feb458a46a9a39e096b8b3ab1b57576a))
- **toastalert:** children props is optional ([75c5fd0](https://github.com/entur/design-system/commits/75c5fd01015f757d54127aa72ede75f50166a84f))

## [0.7.9](https://github.com/entur/design-system/compare/@entur/alert@0.7.8...@entur/alert@0.7.9) (2021-01-29)

**Note:** Version bump only for package @entur/alert

## [0.7.8](https://github.com/entur/design-system/compare/@entur/alert@0.7.7...@entur/alert@0.7.8) (2021-01-20)

**Note:** Version bump only for package @entur/alert

## [0.7.7](https://github.com/entur/design-system/compare/@entur/alert@0.7.6...@entur/alert@0.7.7) (2021-01-13)

### Bug Fixes

- **alerts:** set border radius on all alerts ([fd477df](https://github.com/entur/design-system/commits/fd477dfe49fa414d87af793b3b19ca0fdbd42762))

## [0.7.6](https://github.com/entur/design-system/compare/@entur/alert@0.7.5...@entur/alert@0.7.6) (2021-01-05)

### Bug Fixes

- **expandablealertbox:** fix expand button bug for long titles ([52ccfe9](https://github.com/entur/design-system/commits/52ccfe9188a8757f84f179e7a68f9a240aa0d68c))

## [0.7.5](https://github.com/entur/design-system/compare/@entur/alert@0.7.4...@entur/alert@0.7.5) (2020-12-04)

**Note:** Version bump only for package @entur/alert

## [0.7.4](https://github.com/entur/design-system/compare/@entur/alert@0.7.3...@entur/alert@0.7.4) (2020-11-26)

### Bug Fixes

- **expandablealertbox:** type=button on expandarrow ([a03b3bd](https://github.com/entur/design-system/commits/a03b3bdb4ba0a9789b531b4ac6cbaa16c5a85772))

## [0.7.3](https://github.com/entur/design-system/compare/@entur/alert@0.7.2...@entur/alert@0.7.3) (2020-11-10)

**Note:** Version bump only for package @entur/alert

## [0.7.2](https://github.com/entur/design-system/compare/@entur/alert@0.7.1...@entur/alert@0.7.2) (2020-11-05)

**Note:** Version bump only for package @entur/alert

## [0.7.1](https://github.com/entur/design-system/compare/@entur/alert@0.7.0...@entur/alert@0.7.1) (2020-10-23)

### Bug Fixes

- **expandable alert box:** fix div descendant of p warning of title ([5581a87](https://github.com/entur/design-system/commits/5581a870dc5fa0e9c793e9ee72b49ce55cb5effd))

# [0.7.0](https://github.com/entur/design-system/compare/@entur/alert@0.6.9...@entur/alert@0.7.0) (2020-10-16)

### Bug Fixes

- **basealertbox:** upgrade title prop from string to react node ([263c0a6](https://github.com/entur/design-system/commits/263c0a6b43ce9bcc7694b53943579aae6e67bbac))

### Features

- add expandable small and banner AlertBox ([3dcc2ed](https://github.com/entur/design-system/commits/3dcc2edfc08ae7761a1e3d7b0de60e1eaf88ba85))

## [0.6.9](https://github.com/entur/design-system/compare/@entur/alert@0.6.8...@entur/alert@0.6.9) (2020-10-09)

**Note:** Version bump only for package @entur/alert

## [0.6.8](https://github.com/entur/design-system/compare/@entur/alert@0.6.7...@entur/alert@0.6.8) (2020-09-25)

### Bug Fixes

- **small alert box:** adjust font size down from 16 to 14 ([7349397](https://github.com/entur/design-system/commits/7349397d7e47694d22ab20a0dffe133c27104516))

## [0.6.7](https://github.com/entur/design-system/compare/@entur/alert@0.6.6...@entur/alert@0.6.7) (2020-09-14)

**Note:** Version bump only for package @entur/alert

## [0.6.6](https://github.com/entur/design-system/compare/@entur/alert@0.6.5...@entur/alert@0.6.6) (2020-09-02)

### Bug Fixes

- **alert box:** shift font size for new token ([6c46880](https://github.com/entur/design-system/commits/6c46880b2fcf5cc0ff9115dc2b9f00a3a58320b8))
- **alertbox:** cursor pointer for close button ([4da18df](https://github.com/entur/design-system/commits/4da18dfbde9176f6c1788edafdfd7b4af15ddb07))

## [0.6.5](https://github.com/entur/design-system/compare/@entur/alert@0.6.4...@entur/alert@0.6.5) (2020-08-26)

**Note:** Version bump only for package @entur/alert

## [0.6.4](https://github.com/entur/design-system/compare/@entur/alert@0.6.3...@entur/alert@0.6.4) (2020-08-19)

**Note:** Version bump only for package @entur/alert

## [0.6.3](https://github.com/entur/design-system/compare/@entur/alert@0.6.2...@entur/alert@0.6.3) (2020-08-11)

**Note:** Version bump only for package @entur/alert

## [0.6.2](https://github.com/entur/design-system/compare/@entur/alert@0.6.1...@entur/alert@0.6.2) (2020-07-22)

**Note:** Version bump only for package @entur/alert

## [0.6.1](https://github.com/entur/design-system/compare/@entur/alert@0.6.0...@entur/alert@0.6.1) (2020-07-16)

**Note:** Version bump only for package @entur/alert

# [0.6.0](https://github.com/entur/design-system/compare/@entur/alert@0.5.26...@entur/alert@0.6.0) (2020-07-09)

### Features

- add position prop for toastprovider ([3127173](https://github.com/entur/design-system/commits/3127173522c00fde06ff88892d216fda35ded362))

## [0.5.26](https://github.com/entur/design-system/compare/@entur/alert@0.5.25...@entur/alert@0.5.26) (2020-07-03)

### Bug Fixes

- fix close button position on toast alerts ([75bfc76](https://github.com/entur/design-system/commits/75bfc7662fd99dca5d525dae6d93a8f3817b9c6c))

## [0.5.25](https://github.com/entur/design-system/compare/@entur/alert@0.5.24...@entur/alert@0.5.25) (2020-06-17)

**Note:** Version bump only for package @entur/alert

## [0.5.24](https://github.com/entur/design-system/compare/@entur/alert@0.5.23...@entur/alert@0.5.24) (2020-05-27)

**Note:** Version bump only for package @entur/alert

## [0.5.23](https://github.com/entur/design-system/compare/@entur/alert@0.5.22...@entur/alert@0.5.23) (2020-05-26)

**Note:** Version bump only for package @entur/alert

## [0.5.22](https://github.com/entur/design-system/compare/@entur/alert@0.5.21...@entur/alert@0.5.22) (2020-05-20)

**Note:** Version bump only for package @entur/alert

## [0.5.21](https://github.com/entur/design-system/compare/@entur/alert@0.5.20...@entur/alert@0.5.21) (2020-04-27)

**Note:** Version bump only for package @entur/alert

## [0.5.20](https://github.com/entur/design-system/compare/@entur/alert@0.5.19...@entur/alert@0.5.20) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [0.5.19](https://github.com/entur/design-system/compare/@entur/alert@0.5.18...@entur/alert@0.5.19) (2020-04-08)

**Note:** Version bump only for package @entur/alert

## [0.5.18](https://github.com/entur/design-system/compare/@entur/alert@0.5.16...@entur/alert@0.5.18) (2020-03-25)

**Note:** Version bump only for package @entur/alert

## [0.5.17](https://github.com/entur/design-system/compare/@entur/alert@0.5.16...@entur/alert@0.5.17) (2020-03-25)

**Note:** Version bump only for package @entur/alert

## [0.5.16](https://github.com/entur/design-system/compare/@entur/alert@0.5.15...@entur/alert@0.5.16) (2020-03-20)

**Note:** Version bump only for package @entur/alert

## [0.5.15](https://github.com/entur/design-system/compare/@entur/alert@0.5.14...@entur/alert@0.5.15) (2020-03-18)

**Note:** Version bump only for package @entur/alert

## [0.5.14](https://github.com/entur/design-system/compare/@entur/alert@0.5.13...@entur/alert@0.5.14) (2020-03-05)

**Note:** Version bump only for package @entur/alert

## [0.5.13](https://github.com/entur/design-system/compare/@entur/alert@0.5.12...@entur/alert@0.5.13) (2020-02-26)

**Note:** Version bump only for package @entur/alert

## [0.5.12](https://github.com/entur/design-system/compare/@entur/alert@0.5.11...@entur/alert@0.5.12) (2020-02-20)

**Note:** Version bump only for package @entur/alert

## [0.5.11](https://github.com/entur/design-system/compare/@entur/alert@0.5.10...@entur/alert@0.5.11) (2020-02-14)

**Note:** Version bump only for package @entur/alert

## [0.5.10](https://github.com/entur/design-system/compare/@entur/alert@0.5.9...@entur/alert@0.5.10) (2020-02-12)

**Note:** Version bump only for package @entur/alert

## [0.5.9](https://github.com/entur/design-system/compare/@entur/alert@0.5.8...@entur/alert@0.5.9) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.5.8](https://github.com/entur/design-system/compare/@entur/alert@0.5.7...@entur/alert@0.5.8) (2020-01-28)

**Note:** Version bump only for package @entur/alert

## [0.5.7](https://github.com/entur/design-system/compare/@entur/alert@0.5.6...@entur/alert@0.5.7) (2020-01-27)

### Bug Fixes

- center text of alerts if no title is provided ([3976be9](https://github.com/entur/design-system/commits/3976be9831c306a5d8a16530b16af03dcf5ad323))
- min width and right side flexing of toast alerts ([21f2f2e](https://github.com/entur/design-system/commits/21f2f2e33a69951ed3be64a2f1c24a6dd897f401))
- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [0.5.6](https://github.com/entur/design-system/compare/@entur/alert@0.5.5...@entur/alert@0.5.6) (2020-01-14)

**Note:** Version bump only for package @entur/alert

## [0.5.5](https://github.com/entur/design-system/compare/@entur/alert@0.5.4...@entur/alert@0.5.5) (2020-01-13)

**Note:** Version bump only for package @entur/alert

## [0.5.4](https://github.com/entur/design-system/compare/@entur/alert@0.5.3...@entur/alert@0.5.4) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [0.5.3](https://github.com/entur/design-system/compare/@entur/alert@0.5.2...@entur/alert@0.5.3) (2020-01-06)

### Bug Fixes

- **ToastProvider:** fix issue with typescript typings ([e0217b9](https://github.com/entur/design-system/commits/e0217b960d757c71a5ac542a7a2452510af9fc98))

## [0.5.2](https://github.com/entur/design-system/compare/@entur/alert@0.5.1...@entur/alert@0.5.2) (2019-12-10)

### Bug Fixes

- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))

## [0.5.1](https://github.com/entur/design-system/compare/@entur/alert@0.5.0...@entur/alert@0.5.1) (2019-11-29)

**Note:** Version bump only for package @entur/alert

# [0.5.0](https://github.com/entur/design-system/compare/@entur/alert@0.4.1...@entur/alert@0.5.0) (2019-11-22)

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/alert@0.4.0...@entur/alert@0.4.1) (2019-11-14)

### Bug Fixes

- add missing dependencies to dependency arrays ([15f1e81](https://github.com/entur/design-system/commits/15f1e81f5a3dfea3e60453195379d392e6d536a0))
- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/alert@0.3.1...@entur/alert@0.4.0) (2019-11-04)

### Features

- **SmallAlertBox:** add width="fit-content" option ([1f4d327](https://github.com/entur/design-system/commits/1f4d32763a65bbe2a70f814f9ca9377a737f53ca))

## [0.3.1](https://github.com/entur/design-system/compare/@entur/alert@0.3.0...@entur/alert@0.3.1) (2019-10-30)

### Bug Fixes

- migrate to latest version of space tokens ([4330496](https://github.com/entur/design-system/commits/4330496e269bf628f7b9b7aec75f704800201101))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/alert@0.2.1...@entur/alert@0.3.0) (2019-10-22)

### Bug Fixes

- **alert:** tweak size of icon on banner and toast alerts ([988dc38](https://github.com/entur/design-system/commits/988dc38cc90a4e9ec60b670b62937ceacf8a9f53))
- **toast:** set toast role to status ([1337e6a](https://github.com/entur/design-system/commits/1337e6a3c9ef15898b5d8022e00fd2f62a9259fc))

### Features

- **alert:** add smarter toasts ([cab5023](https://github.com/entur/design-system/commits/cab502382272d1c377c26ac89652755ab236a9b5))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/alert@0.2.0...@entur/alert@0.2.1) (2019-10-07)

**Note:** Version bump only for package @entur/alert

# 0.2.0 (2019-09-26)

### Features

- add new alert package ([52e0b03](https://github.com/entur/design-system/commits/52e0b03))
- **alert:** add new prop \`closable\` ([ae80e40](https://github.com/entur/design-system/commits/ae80e40))
