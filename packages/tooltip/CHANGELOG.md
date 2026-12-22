# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.1.7](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.6...@entur/tooltip@6.1.7) (2026-12-22)

### Bug Fixes

- **tooltip/popover:** name the popover dialog after its trigger ([99242ca](https://github.com/entur/design-system/commit/99242ca5dee25725d1eb96385c113fe113d7f0a1)) ([#566](https://github.com/entur/design-system/pull/566))

  The popover's `dialog` had no accessible name. It is now named by the trigger button. Pass `aria-label` or `aria-labelledby` to PopoverContent to give it a different name; PopoverContent now accepts other HTML attributes as well.

## [6.1.6](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.5...@entur/tooltip@6.1.6) (2026-12-15)

### Entur Dependency Updates

- **@entur/layout:** `^5.2.0` → `^5.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#530-2026-12-15))

## [6.1.5](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.4...@entur/tooltip@6.1.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/layout:** `^5.1.4` → `^5.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#520-2026-12-15))

## [6.1.4](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.3...@entur/tooltip@6.1.4) (2026-12-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#524-2026-12-11))
- **@entur/layout:** `^5.1.3` → `^5.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#514-2026-12-11))

## [6.1.3](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.2...@entur/tooltip@6.1.3) (2026-11-27)

### Bug Fixes

- **tooltip/popover, tooltip/tooltip:** close only the popup on Escape inside a modal or drawer ([f6ff806](https://github.com/entur/design-system/commit/f6ff8060fb51ac41863ae1f48a0112befdeb58b9)) ([#580](https://github.com/entur/design-system/pull/580))

  Escape in an open `Popover` or a shown `Tooltip` inside a `Modal` closed both the popup and the modal. Inside a `Drawer`, Escape in an open `Popover` closed the drawer. It now closes only the popup, and the next Escape closes the modal or drawer.
  Escape in an open `Dropdown` inside an open `Popover` closed both. It now closes only the `Dropdown`, and the next Escape closes the `Popover`.
  While open, `Popover` reacts to Escape wherever focus is, including on its trigger and in Safari, where clicking the trigger leaves it unfocused.
  `Tooltip` shows on focus, so a focused trigger with a tooltip inside a `Modal` now needs two Escape presses to close the modal.

## [6.1.2](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.1...@entur/tooltip@6.1.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#522-2026-11-11))
- **@entur/icons:** `^10.1.1` → `^10.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1012-2026-11-11))
- **@entur/layout:** `^5.1.1` → `^5.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#512-2026-11-11))
- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [6.1.1](https://github.com/entur/design-system/compare/@entur/tooltip@6.1.0...@entur/tooltip@6.1.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/layout:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#511-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [6.1.0](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.7...@entur/tooltip@6.1.0) (2026-10-28)

### Bug Fixes

- **tooltip/popover:** stop scroll containers and modals from cutting off the popover ([4bec0fe](https://github.com/entur/design-system/commit/4bec0fe731666a3d9729c917e1071aa7911532c6)) ([#516](https://github.com/entur/design-system/pull/516))

  Popover content is positioned with floating-ui's fixed strategy, as Dropdown,
  MultiSelect and DatePicker already are. A popover inside a scroll container,
  an ancestor with overflow: hidden or a modal now shows in full instead of
  being cut off at the container's edge, so buttons in it can be reached again.

  The popover now paints over content it used to be clipped by, such as a
  neighbouring column or the edge of a modal.

  Since the popover is no longer narrowed by its container, long content in a
  narrow container can now grow wider, up to the width of the viewport. Set
  max-width on PopoverContent to keep a narrower popover.

  An ancestor with a transform, filter, will-change or contain still clips the
  popover, since it becomes the containing block for fixed positioning.

- **tooltip/tooltip:** stop scroll containers and modals from cutting off the tooltip ([3ab75ce](https://github.com/entur/design-system/commit/3ab75ce578a2aac0a6893d9dfa4af94df846dad7)) ([#516](https://github.com/entur/design-system/pull/516))

  Tooltip is positioned with floating-ui's fixed strategy, as Dropdown,
  MultiSelect and DatePicker already are. A tooltip inside a scroll container,
  an ancestor with overflow: hidden or a modal now shows in full instead of
  being cut off at the container's edge. This also applies to the tooltips the
  design system uses itself, such as the labelTooltip on form fields and the
  feedback tooltip in EditableCell.

  The tooltip now paints over content it used to be clipped by, such as a
  neighbouring column or the edge of a modal.

  A long tooltip is no longer narrowed by its container, so in a narrow container
  it can now grow up to its maximum width of 32rem and wrap less. It never grows
  wider than the viewport.

  An ancestor with a transform, filter, will-change or contain still clips the
  tooltip, since it becomes the containing block for fixed positioning.

### Features

- **tooltip:** add a stylesheet without base tokens ([9fa3a68](https://github.com/entur/design-system/commit/9fa3a68a565faedcce6eb76b8405b954a44e5e35)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/tooltip/styles/no-base-tokens instead of @entur/tooltip/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [6.0.7](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.6...@entur/tooltip@6.0.7) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/layout:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#501-2026-09-18))

## [6.0.6](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.5...@entur/tooltip@6.0.6) (2026-09-16)

### Entur Dependency Updates

- **@entur/button:** `^5.0.5` → `^5.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#510-2026-09-16))
- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/layout:** `^4.0.5` → `^5.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#500-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [6.0.5](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.4...@entur/tooltip@6.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/layout:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#405-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [6.0.4](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.3...@entur/tooltip@6.0.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/button:** `^5.0.3` → `^5.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#504-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/layout:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#404-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))

## [6.0.3](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.2...@entur/tooltip@6.0.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/button:** `^5.0.2` → `^5.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#503-2026-08-20))
- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))
- **@entur/layout:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#403-2026-08-20))

## [6.0.2](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.1...@entur/tooltip@6.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/button:** `^5.0.1` → `^5.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#502-2026-08-13))
- **@entur/layout:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#402-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [6.0.1](https://github.com/entur/design-system/compare/@entur/tooltip@6.0.0...@entur/tooltip@6.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/button:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#501-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/layout:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#401-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [6.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.16...@entur/tooltip@6.0.0) (2026-07-30)

### Bug Fixes

- **tooltip:** remove React.FC in favor of typed function parameters ([9ed9f08](https://github.com/entur/design-system/commit/9ed9f08391793674fb5cda9e1f738a05d90d973c)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **tooltip:** add exports field for ESM-compatible module resolution ([13a0d92](https://github.com/entur/design-system/commit/13a0d92ed4a74da0406cd57bd193553030dd9c55)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **tooltip:** require React 18 as minimum peer dependency ([decd04a](https://github.com/entur/design-system/commit/decd04a3967ddea9cd613c4954b9322b03b2a1f1)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **tooltip:** undocumented deep imports into dist/ may break.
- **tooltip:** require React 18 as minimum peer dependency

## [5.3.16](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.15...@entur/tooltip@5.3.16) (2026-07-03)

### Entur Dependency Updates

- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/layout:** `^3.7.4` → `^3.7.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#375-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [5.3.15](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.13...@entur/tooltip@5.3.15) (2026-06-22)

### Entur Dependency Updates

- **@entur/button:** `^4.0.9` → `^4.0.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4010-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/layout:** `^3.7.3` → `^3.7.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#374-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [5.3.14](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.13...@entur/tooltip@5.3.14) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/layout:** `^3.7.2` → `^3.7.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#373-2026-06-08))

## [5.3.13](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.12...@entur/tooltip@5.3.13) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/layout:** `^3.7.1` → `^3.7.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#372-2026-06-08))

## [5.3.12](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.10...@entur/tooltip@5.3.12) (2026-06-05)

### Entur Dependency Updates

- **@entur/button:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#407-2026-06-05))
- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/layout:** `^3.7.0` → `^3.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#371-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [5.3.11](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.10...@entur/tooltip@5.3.11) (2026-05-13)

### Entur Dependency Updates

- **@entur/button:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/layout:** `^3.6.1` → `^3.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#370-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [5.3.10](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.9...@entur/tooltip@5.3.10) (2026-04-16)

### Entur Dependency Updates

- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.5.0` → `^3.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#361-2026-04-16))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [5.3.8](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.7...@entur/tooltip@5.3.8) (2026-03-16)

### Entur Dependency Updates

- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/layout:** `^3.4.1` → `^3.5.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#350-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [5.3.6](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.5...@entur/tooltip@5.3.6) (2026-02-20)

### Entur Dependency Updates

- **@entur/button:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#403-2026-02-20))
- **@entur/icons:** `^8.4.2` → `^8.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#843-2026-02-20))
- **@entur/layout:** `^3.4.0` → `^3.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#341-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))

## [5.3.5](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.4...@entur/tooltip@5.3.5) (2026-02-05)

### Bug Fixes

- **tooltip:** fix typo. `disableClickListner` --> `disableClickListener` ([a996613](https://github.com/entur/design-system/commit/a996613f6fb2324037228c65dc90b298451b048f)) ([#249](https://github.com/entur/design-system/pull/249))

## [5.3.4](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.3...@entur/tooltip@5.3.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/layout:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#333-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [5.3.3](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.2...@entur/tooltip@5.3.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))

## [5.3.2](https://github.com/entur/design-system/compare/@entur/tooltip@5.3.1...@entur/tooltip@5.3.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/layout:** `^3.3.0` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#332-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [5.3.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.18...@entur/tooltip@5.3.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [5.2.18](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.17...@entur/tooltip@5.2.18) (2025-11-24)

### Bug Fixes

- **tooltip/tooltip:** remove unneccesary import of button styles ([3fb7c13](https://github.com/entur/design-system/commit/3fb7c13c4117c9620ccf04741a2bbf9dd8372b87)) ([#180](https://github.com/entur/design-system/pull/180))

## [5.2.17](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.16...@entur/tooltip@5.2.17) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/layout:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#322-2025-10-20))

## [5.2.16](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.15...@entur/tooltip@5.2.16) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/layout:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#321-2025-10-17))

## [5.2.15](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.14...@entur/tooltip@5.2.15) (2025-09-30)

### Entur Dependency Updates

- **@entur/button:** `^3.3.13` → `^3.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3316-2025-09-30))
- **@entur/icons:** `^8.0.1` → `^8.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#810-2025-09-30))
- **@entur/layout:** `^3.1.9` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#320-2025-09-30))
- **@entur/tokens:** `^3.19.2` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [5.2.13](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.12...@entur/tooltip@5.2.13) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [5.2.12](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.11...@entur/tooltip@5.2.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/button:** `^3.3.11` → `^3.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3312-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/layout:** `^3.1.7` → `^3.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#318-2025-06-27))

## [5.2.11](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.10...@entur/tooltip@5.2.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/layout:** `^3.1.6` → `^3.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#317-2025-06-17))

## [5.2.10](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.10-beta.0...@entur/tooltip@5.2.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/layout:** `^3.1.6-beta.0` → `^3.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-2025-06-06))

## [5.2.10-beta.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.9...@entur/tooltip@5.2.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/layout:** `^3.1.5` → `^3.1.6-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-beta0-2025-06-06))

## [5.2.9](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.8...@entur/tooltip@5.2.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/layout:** `^3.1.4` → `^3.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#315-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [5.2.8](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.7...@entur/tooltip@5.2.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/layout:** `^3.1.3` → `^3.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#314-2025-04-29))

## [5.2.7](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.6...@entur/tooltip@5.2.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/layout:** `^3.1.2` → `^3.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#313-2025-04-29))

## [5.2.6](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.5...@entur/tooltip@5.2.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/button:** `^3.3.5` → `^3.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#336-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/layout:** `^3.1.1` → `^3.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#312-2025-04-23))

## [5.2.5](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.4...@entur/tooltip@5.2.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/layout:** `^3.1.0` → `^3.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#311-2025-04-11))

## [5.2.4](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.3...@entur/tooltip@5.2.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.3` → `^3.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#334-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/layout:** `^3.0.0` → `^3.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#310-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [5.2.3](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.2...@entur/tooltip@5.2.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/layout:** `^2.4.2` → `^3.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#300-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [5.2.2](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.1...@entur/tooltip@5.2.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/layout:** `^2.4.1` → `^2.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#242-2025-02-25))

## [5.2.1](https://github.com/entur/design-system/compare/@entur/tooltip@5.2.0...@entur/tooltip@5.2.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.0` → `^3.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#331-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/layout:** `^2.4.0` → `^2.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#241-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

# [5.2.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.6...@entur/tooltip@5.2.0) (2025-01-24)

### Features

- **tooltip:** replace focus with focus-visible ([aaf2574](https://github.com/entur/design-system/commit/aaf25747573a22bc732e4e45c36aa0d1c631a9c2)) ([#41](https://github.com/entur/design-system/pull/41))

## [5.1.6](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.5...@entur/tooltip@5.1.6) (2025-01-15)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/layout:** `^2.3.21` → `^2.3.22` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2322-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [5.1.5](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.5-RC.0...@entur/tooltip@5.1.5) (2025-01-14)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/layout:** `^2.3.21-RC.0` → `^2.3.21` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [5.1.5-RC.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.4...@entur/tooltip@5.1.5-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/layout:** `^2.3.20` → `^2.3.21-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [5.1.4](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.3...@entur/tooltip@5.1.4) (2024-12-06)

### Performance Improvements

- **popover:** fix performance bug causing unnecessary rerenders ([d5c5117](https://github.com/entur/design-system/commit/d5c5117619778010503c91cdd6f18d8a4cdca9d2)) ([#19](https://github.com/entur/design-system/pull/19))
- **tooltip:** fix performance bug causing unnecessary rerenders ([07ffb01](https://github.com/entur/design-system/commit/07ffb017d04199dc58f59c65ae0fb21233bc8f3c)) ([#19](https://github.com/entur/design-system/pull/19))

## [5.1.3](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.2...@entur/tooltip@5.1.3) (2024-11-20)

**Note:** Version bump only for package @entur/tooltip

## [5.1.2](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.1...@entur/tooltip@5.1.2) (2024-11-12)

**Note:** Version bump only for package @entur/tooltip

## [5.1.1](https://github.com/entur/design-system/compare/@entur/tooltip@5.1.0...@entur/tooltip@5.1.1) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

# [5.1.0](https://github.com/entur/design-system/compare/@entur/tooltip@5.0.0...@entur/tooltip@5.1.0) (2024-10-16)

### Bug Fixes

- **tooltip:** fix isOpen-prop not behaving as intended ([551b25c](https://github.com/entur/design-system/commits/551b25c5e53655654dbcc3ceb3cdd7827808b01f))

### Features

- **tooltip:** add new prop hoverDelay to control delay for showing and hiding tooltip ([e124a70](https://github.com/entur/design-system/commits/e124a7021dbedef1c41b61382d6dbc22b36685df))
- **tooltip:** add onClickCloseButton prop ([9f986af](https://github.com/entur/design-system/commits/9f986afd46b6393df53220e69c05e49fa658d9bd))

# [5.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@4.0.1...@entur/tooltip@5.0.0) (2024-10-03)

### Performance Improvements

- **overflow menu:** switch from @reach/menu to floating-ui for overflow menu functionality ([eebc701](https://github.com/entur/design-system/commits/eebc701c1683db6b2981d851b0832fa101c9e529))

### BREAKING CHANGES

- **overflow menu:** - position is deprecated in favor of placement. This is done to improve naming consistency

* onSelect is deprecated in overflowMenuLink, href should be used.
* as is removed from overflowMenuItem. Element is now based only on if item is an action or a link
* change from @reach/menu to floating-ui may lead to unknown changes, check where component is used

## [4.0.1](https://github.com/entur/design-system/compare/@entur/tooltip@4.0.0...@entur/tooltip@4.0.1) (2024-09-19)

**Note:** Version bump only for package @entur/tooltip

# [4.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@3.0.2...@entur/tooltip@4.0.0) (2024-09-10)

### Performance Improvements

- **popover:** use floating-ui in popover instead of popper-js ([408b0f7](https://github.com/entur/design-system/commits/408b0f70d8ff0174dcdeedba9a228e3700bd6acb))
- **tooltip:** change from popper-js to floating-ui in Tooltip component ([fd6a86f](https://github.com/entur/design-system/commits/fd6a86ff5d85be6880f66bf33056eee40d206ed2))

### BREAKING CHANGES

- **tooltip:** popperModifiers prop is depracated and no longer works| Tooltip is now hidden via display: none in
  stead of removal from DOM.

## [3.0.2](https://github.com/entur/design-system/compare/@entur/tooltip@3.0.1...@entur/tooltip@3.0.2) (2024-08-28)

**Note:** Version bump only for package @entur/tooltip

## [3.0.1](https://github.com/entur/design-system/compare/@entur/tooltip@3.0.0...@entur/tooltip@3.0.1) (2024-08-12)

**Note:** Version bump only for package @entur/tooltip

# [3.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.11...@entur/tooltip@3.0.0) (2024-07-11)

### Features

- **tooltip:** add click and keyboard listner for tooltip ([4afc7f9](https://github.com/entur/design-system/commits/4afc7f920b9c7936db7442c83e625113e71df104))

### Performance Improvements

- **base form control:** simplify code structure of base form control ([ac7da6a](https://github.com/entur/design-system/commits/ac7da6a3c3caddddd71631736b2c6a69d3e192f5))

### BREAKING CHANGES

- **base form control:** Some wrappers have been removed and component structure is changed.|This could make previous
  overwritten styles no longer work as intended.|If you are changign internal styles, please make sure
  your UI works as expected

## [2.7.11](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.10...@entur/tooltip@2.7.11) (2024-07-11)

**Note:** Version bump only for package @entur/tooltip

## [2.7.10](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.9...@entur/tooltip@2.7.10) (2024-06-11)

### Bug Fixes

- **popover:** add correct border-radius ([74c1907](https://github.com/entur/design-system/commits/74c190737d4b50dc499d6d0eb22034a3c2dde25c))

## [2.7.9](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.8...@entur/tooltip@2.7.9) (2024-05-29)

**Note:** Version bump only for package @entur/tooltip

## [2.7.8](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.7...@entur/tooltip@2.7.8) (2024-05-21)

**Note:** Version bump only for package @entur/tooltip

## [2.7.7](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.6...@entur/tooltip@2.7.7) (2024-05-13)

**Note:** Version bump only for package @entur/tooltip

## [2.7.6](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.5...@entur/tooltip@2.7.6) (2024-05-07)

**Note:** Version bump only for package @entur/tooltip

## [2.7.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.4...@entur/tooltip@2.7.5) (2024-04-24)

**Note:** Version bump only for package @entur/tooltip

## [2.7.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.3...@entur/tooltip@2.7.4) (2024-04-22)

**Note:** Version bump only for package @entur/tooltip

## [2.7.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.2...@entur/tooltip@2.7.3) (2024-04-18)

**Note:** Version bump only for package @entur/tooltip

## [2.7.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.1...@entur/tooltip@2.7.2) (2024-04-18)

**Note:** Version bump only for package @entur/tooltip

## [2.7.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.7.0...@entur/tooltip@2.7.1) (2024-04-12)

**Note:** Version bump only for package @entur/tooltip

# [2.7.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.52...@entur/tooltip@2.7.0) (2024-04-11)

### Features

- **tooltip:** add new VariantType and deprecate the old ones ([8e78884](https://github.com/entur/design-system/commits/8e788849a9767cdbba078f34e225bcf972cfe847))

## [2.6.52](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.51...@entur/tooltip@2.6.52) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [2.6.51](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.50...@entur/tooltip@2.6.51) (2024-03-27)

**Note:** Version bump only for package @entur/tooltip

## [2.6.50](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.49...@entur/tooltip@2.6.50) (2024-03-25)

**Note:** Version bump only for package @entur/tooltip

## [2.6.49](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.48...@entur/tooltip@2.6.49) (2024-03-21)

**Note:** Version bump only for package @entur/tooltip

## [2.6.48](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.47...@entur/tooltip@2.6.48) (2024-03-15)

**Note:** Version bump only for package @entur/tooltip

## [2.6.47](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.46...@entur/tooltip@2.6.47) (2024-03-06)

**Note:** Version bump only for package @entur/tooltip

## [2.6.46](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.45...@entur/tooltip@2.6.46) (2024-02-22)

**Note:** Version bump only for package @entur/tooltip

## [2.6.45](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.44...@entur/tooltip@2.6.45) (2024-02-12)

**Note:** Version bump only for package @entur/tooltip

## [2.6.44](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.43...@entur/tooltip@2.6.44) (2024-02-01)

**Note:** Version bump only for package @entur/tooltip

## [2.6.43](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.42...@entur/tooltip@2.6.43) (2024-01-24)

**Note:** Version bump only for package @entur/tooltip

## [2.6.42](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.41...@entur/tooltip@2.6.42) (2024-01-08)

**Note:** Version bump only for package @entur/tooltip

## [2.6.41](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.40...@entur/tooltip@2.6.41) (2023-12-22)

### Bug Fixes

- add missing type="button" to several buttons ([c5ddbac](https://github.com/entur/design-system/commits/c5ddbac0ec3043694708fe146df77619218cb240))

## [2.6.40](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.39...@entur/tooltip@2.6.40) (2023-12-18)

**Note:** Version bump only for package @entur/tooltip

## [2.6.39](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.38...@entur/tooltip@2.6.39) (2023-12-11)

**Note:** Version bump only for package @entur/tooltip

## [2.6.37](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.36...@entur/tooltip@2.6.37) (2023-12-04)

**Note:** Version bump only for package @entur/tooltip

## [2.6.36](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.35...@entur/tooltip@2.6.36) (2023-11-16)

**Note:** Version bump only for package @entur/tooltip

## [2.6.35](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.34...@entur/tooltip@2.6.35) (2023-10-30)

**Note:** Version bump only for package @entur/tooltip

## [2.6.34](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.33...@entur/tooltip@2.6.34) (2023-10-23)

**Note:** Version bump only for package @entur/tooltip

## [2.6.33](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.32...@entur/tooltip@2.6.33) (2023-10-11)

**Note:** Version bump only for package @entur/tooltip

## [2.6.32](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.31...@entur/tooltip@2.6.32) (2023-10-11)

**Note:** Version bump only for package @entur/tooltip

## [2.6.31](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.30...@entur/tooltip@2.6.31) (2023-10-06)

**Note:** Version bump only for package @entur/tooltip

## [2.6.30](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.29...@entur/tooltip@2.6.30) (2023-10-06)

**Note:** Version bump only for package @entur/tooltip

## [2.6.29](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.27...@entur/tooltip@2.6.29) (2023-09-25)

**Note:** Version bump only for package @entur/tooltip

## [2.6.28](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.27...@entur/tooltip@2.6.28) (2023-09-25)

**Note:** Version bump only for package @entur/tooltip

## [2.6.27](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.26...@entur/tooltip@2.6.27) (2023-09-08)

**Note:** Version bump only for package @entur/tooltip

## [2.6.26](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.25...@entur/tooltip@2.6.26) (2023-08-28)

**Note:** Version bump only for package @entur/tooltip

## [2.6.24](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.23...@entur/tooltip@2.6.24) (2023-08-10)

**Note:** Version bump only for package @entur/tooltip

## [2.6.23](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.22...@entur/tooltip@2.6.23) (2023-08-09)

**Note:** Version bump only for package @entur/tooltip

## [2.6.22](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.21...@entur/tooltip@2.6.22) (2023-07-19)

**Note:** Version bump only for package @entur/tooltip

## [2.6.21](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.20...@entur/tooltip@2.6.21) (2023-07-19)

**Note:** Version bump only for package @entur/tooltip

## [2.6.20](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.19...@entur/tooltip@2.6.20) (2023-07-18)

**Note:** Version bump only for package @entur/tooltip

## [2.6.19](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.18...@entur/tooltip@2.6.19) (2023-05-11)

**Note:** Version bump only for package @entur/tooltip

## [2.6.18](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.17...@entur/tooltip@2.6.18) (2023-04-24)

**Note:** Version bump only for package @entur/tooltip

## [2.6.17](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.16...@entur/tooltip@2.6.17) (2023-04-21)

**Note:** Version bump only for package @entur/tooltip

## [2.6.16](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.15...@entur/tooltip@2.6.16) (2023-04-17)

### Bug Fixes

- **tooltip:** fix aria-describedby pointing to non-existant element when tooltip is hidden ([a4e25ab](https://github.com/entur/design-system/commits/a4e25ab7cc2f078af57a87c99946574a8b394f8e))

## [2.6.15](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.12...@entur/tooltip@2.6.15) (2023-04-13)

**Note:** Version bump only for package @entur/tooltip

## [2.6.14](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.12...@entur/tooltip@2.6.14) (2023-04-05)

**Note:** Version bump only for package @entur/tooltip

## [2.6.13](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.12...@entur/tooltip@2.6.13) (2023-04-04)

**Note:** Version bump only for package @entur/tooltip

## [2.6.12](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.11...@entur/tooltip@2.6.12) (2023-04-03)

**Note:** Version bump only for package @entur/tooltip

## [2.6.11](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.10...@entur/tooltip@2.6.11) (2023-04-03)

**Note:** Version bump only for package @entur/tooltip

## [2.6.10](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.9...@entur/tooltip@2.6.10) (2023-03-27)

**Note:** Version bump only for package @entur/tooltip

## [2.6.9](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.8...@entur/tooltip@2.6.9) (2023-03-13)

**Note:** Version bump only for package @entur/tooltip

## [2.6.8](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.7...@entur/tooltip@2.6.8) (2023-03-07)

**Note:** Version bump only for package @entur/tooltip

## [2.6.7](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.6...@entur/tooltip@2.6.7) (2023-03-03)

**Note:** Version bump only for package @entur/tooltip

## [2.6.6](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.5...@entur/tooltip@2.6.6) (2023-02-17)

### Bug Fixes

- **tooltip:** prevent use react-popper >=2.3 to avoid react 18 related error ([9a866f8](https://github.com/entur/design-system/commits/9a866f81ff2ea6282a3b135abeada0aa48920891))

## [2.6.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.2...@entur/tooltip@2.6.5) (2023-02-17)

**Note:** Version bump only for package @entur/tooltip

## [2.6.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.2...@entur/tooltip@2.6.4) (2023-02-15)

**Note:** Version bump only for package @entur/tooltip

## [2.6.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.2...@entur/tooltip@2.6.3) (2023-02-09)

**Note:** Version bump only for package @entur/tooltip

## [2.6.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.6.1...@entur/tooltip@2.6.2) (2023-02-02)

**Note:** Version bump only for package @entur/tooltip

# [2.6.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.24...@entur/tooltip@2.6.0) (2023-01-19)

### Features

- **popover:** add possibility to provide own state to popover component for semi-controlled functio ([8546735](https://github.com/entur/design-system/commits/854673585c6d3d0bca09950643fa8db7f33dc148))

## [2.5.24](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.21...@entur/tooltip@2.5.24) (2022-12-09)

**Note:** Version bump only for package @entur/tooltip

## [2.5.23](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.22...@entur/tooltip@2.5.23) (2022-11-24)

**Note:** Version bump only for package @entur/tooltip

## [2.5.22](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.21...@entur/tooltip@2.5.22) (2022-10-31)

**Note:** Version bump only for package @entur/tooltip

## [2.5.21](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.20...@entur/tooltip@2.5.21) (2022-10-31)

**Note:** Version bump only for package @entur/tooltip

## [2.5.20](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.19...@entur/tooltip@2.5.20) (2022-10-31)

**Note:** Version bump only for package @entur/tooltip

## [2.5.19](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.18...@entur/tooltip@2.5.19) (2022-10-20)

**Note:** Version bump only for package @entur/tooltip

## [2.5.18](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.17...@entur/tooltip@2.5.18) (2022-10-20)

**Note:** Version bump only for package @entur/tooltip

## [2.5.17](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.16...@entur/tooltip@2.5.17) (2022-10-12)

**Note:** Version bump only for package @entur/tooltip

## [2.5.15](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.14...@entur/tooltip@2.5.15) (2022-08-31)

**Note:** Version bump only for package @entur/tooltip

## [2.5.14](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.13...@entur/tooltip@2.5.14) (2022-08-24)

**Note:** Version bump only for package @entur/tooltip

## [2.5.13](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.12...@entur/tooltip@2.5.13) (2022-08-09)

**Note:** Version bump only for package @entur/tooltip

## [2.5.12](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.11...@entur/tooltip@2.5.12) (2022-07-05)

**Note:** Version bump only for package @entur/tooltip

## [2.5.11](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.10...@entur/tooltip@2.5.11) (2022-06-28)

**Note:** Version bump only for package @entur/tooltip

## [2.5.10](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.9...@entur/tooltip@2.5.10) (2022-06-24)

**Note:** Version bump only for package @entur/tooltip

## [2.5.9](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.8...@entur/tooltip@2.5.9) (2022-06-02)

**Note:** Version bump only for package @entur/tooltip

## [2.5.8](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.7...@entur/tooltip@2.5.8) (2022-05-13)

**Note:** Version bump only for package @entur/tooltip

## [2.5.7](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.6...@entur/tooltip@2.5.7) (2022-05-04)

**Note:** Version bump only for package @entur/tooltip

## [2.5.6](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.5...@entur/tooltip@2.5.6) (2022-04-27)

**Note:** Version bump only for package @entur/tooltip

## [2.5.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.4...@entur/tooltip@2.5.5) (2022-04-20)

**Note:** Version bump only for package @entur/tooltip

## [2.5.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.3...@entur/tooltip@2.5.4) (2022-04-19)

**Note:** Version bump only for package @entur/tooltip

## [2.5.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.2...@entur/tooltip@2.5.3) (2022-03-01)

**Note:** Version bump only for package @entur/tooltip

## [2.5.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.1...@entur/tooltip@2.5.2) (2022-02-09)

**Note:** Version bump only for package @entur/tooltip

## [2.5.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.5.0...@entur/tooltip@2.5.1) (2022-01-05)

### Bug Fixes

- **popover:** popover will now close if focus is lost from a tab event ([d6991e3](https://github.com/entur/design-system/commits/d6991e37a1d129df84851d6634f8751cddea7aec))

# [2.5.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.27...@entur/tooltip@2.5.0) (2021-12-10)

### Features

- **tooltip:** add 'top-left' and 'top-right' option to placement prop ([6d62bf2](https://github.com/entur/design-system/commits/6d62bf2152418c380a4a0a12db1744c0ca65ed95))

## [2.4.27](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.26...@entur/tooltip@2.4.27) (2021-11-17)

**Note:** Version bump only for package @entur/tooltip

## [2.4.26](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.25...@entur/tooltip@2.4.26) (2021-09-23)

**Note:** Version bump only for package @entur/tooltip

## [2.4.25](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.24...@entur/tooltip@2.4.25) (2021-09-13)

**Note:** Version bump only for package @entur/tooltip

## [2.4.24](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.23...@entur/tooltip@2.4.24) (2021-09-07)

### Bug Fixes

- improve typings ([7232b23](https://github.com/entur/design-system/commits/7232b23dc60d6d403dd6d911570efecbc603e248))
- update dependency for package ([a53b795](https://github.com/entur/design-system/commits/a53b795f9bb4e40ced65fac60ed9a662af702303))

## [2.4.23](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.22...@entur/tooltip@2.4.23) (2021-08-13)

**Note:** Version bump only for package @entur/tooltip

## [2.4.22](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.21...@entur/tooltip@2.4.22) (2021-07-16)

**Note:** Version bump only for package @entur/tooltip

## [2.4.21](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.20...@entur/tooltip@2.4.21) (2021-06-25)

### Bug Fixes

- update dependencies ([011917c](https://github.com/entur/design-system/commits/011917cb4fb44bc89f8d4e346ce94ad6b1c8c643))
- **tooltip:** hide tooltip if content is falsy ([5a1dbae](https://github.com/entur/design-system/commits/5a1dbae105bdd964996773efb6b9d88418d6cda3))

## [2.4.20](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.19...@entur/tooltip@2.4.20) (2021-06-04)

**Note:** Version bump only for package @entur/tooltip

## [2.4.19](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.18...@entur/tooltip@2.4.19) (2021-05-19)

**Note:** Version bump only for package @entur/tooltip

## [2.4.18](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.17...@entur/tooltip@2.4.18) (2021-05-05)

**Note:** Version bump only for package @entur/tooltip

## [2.4.17](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.16...@entur/tooltip@2.4.17) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [2.4.16](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.15...@entur/tooltip@2.4.16) (2021-04-09)

**Note:** Version bump only for package @entur/tooltip

## [2.4.15](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.14...@entur/tooltip@2.4.15) (2021-03-02)

**Note:** Version bump only for package @entur/tooltip

## [2.4.14](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.13...@entur/tooltip@2.4.14) (2021-02-17)

**Note:** Version bump only for package @entur/tooltip

## [2.4.13](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.12...@entur/tooltip@2.4.13) (2021-01-29)

**Note:** Version bump only for package @entur/tooltip

## [2.4.12](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.11...@entur/tooltip@2.4.12) (2021-01-20)

**Note:** Version bump only for package @entur/tooltip

## [2.4.11](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.10...@entur/tooltip@2.4.11) (2021-01-13)

### Bug Fixes

- **tooltip:** set maxwidth for tooltip ([fc5eba0](https://github.com/entur/design-system/commits/fc5eba02d44bf554505866e0367d779584cf53b4))
- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))
- update "attribute" typings for upgraded dependency ([0d5d661](https://github.com/entur/design-system/commits/0d5d6614af3326ef8d75525cac38a6cddd8ab9d2))
- update poppperjs dependency ([1ad19eb](https://github.com/entur/design-system/commits/1ad19eb025929f9c9632eeaeed932b815d304f57))

## [2.4.10](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.9...@entur/tooltip@2.4.10) (2021-01-05)

**Note:** Version bump only for package @entur/tooltip

## [2.4.9](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.8...@entur/tooltip@2.4.9) (2020-12-04)

**Note:** Version bump only for package @entur/tooltip

## [2.4.8](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.7...@entur/tooltip@2.4.8) (2020-11-10)

**Note:** Version bump only for package @entur/tooltip

## [2.4.7](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.6...@entur/tooltip@2.4.7) (2020-11-05)

**Note:** Version bump only for package @entur/tooltip

## [2.4.6](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.5...@entur/tooltip@2.4.6) (2020-10-28)

**Note:** Version bump only for package @entur/tooltip

## [2.4.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.4...@entur/tooltip@2.4.5) (2020-10-23)

**Note:** Version bump only for package @entur/tooltip

## [2.4.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.3...@entur/tooltip@2.4.4) (2020-10-16)

### Bug Fixes

- **popover:** fix event target check for Popovers inside a Shadow DOM ([5ada65f](https://github.com/entur/design-system/commits/5ada65f05c2a08ec23085919f8707db59a88dbfd))

## [2.4.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.2...@entur/tooltip@2.4.3) (2020-10-09)

**Note:** Version bump only for package @entur/tooltip

## [2.4.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.1...@entur/tooltip@2.4.2) (2020-09-25)

### Bug Fixes

- **tooltip:** fix import of dependency ([d625895](https://github.com/entur/design-system/commits/d625895db013fcb9339f79fbaea9bf3c80eccf9f))

## [2.4.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.4.0...@entur/tooltip@2.4.1) (2020-09-14)

**Note:** Version bump only for package @entur/tooltip

# [2.4.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.3.1...@entur/tooltip@2.4.0) (2020-09-10)

### Features

- **tooltip:** add poppermodifiers prop ([72d47d8](https://github.com/entur/design-system/commits/72d47d8a4c37443ef736abbe6e7abca649e0dcb7))

## [2.3.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.3.0...@entur/tooltip@2.3.1) (2020-09-02)

### Bug Fixes

- **tooltip:** fix tooltip not closing after mouse exit ([c85af1f](https://github.com/entur/design-system/commits/c85af1fe7d8a38fab32d9b813fdb206e417f2428))
- **tooltip:** simplify mouse exit code, and improve tests ([1ad44c7](https://github.com/entur/design-system/commits/1ad44c729584ed9d7ce04aab9f71689d0d31f40b))

# [2.3.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.5...@entur/tooltip@2.3.0) (2020-08-26)

### Features

- **tooltip:** add error variant for tooltip ([20a91e2](https://github.com/entur/design-system/commits/20a91e269344805c1cf0e64fb405009e2a297430))

## [2.2.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.4...@entur/tooltip@2.2.5) (2020-08-19)

**Note:** Version bump only for package @entur/tooltip

## [2.2.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.3...@entur/tooltip@2.2.4) (2020-08-11)

**Note:** Version bump only for package @entur/tooltip

## [2.2.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.2...@entur/tooltip@2.2.3) (2020-07-24)

### Bug Fixes

- **popover:** add prevent default on button clicks ([0072ccd](https://github.com/entur/design-system/commits/0072ccd9f8dd2d4db158c4781eb7f35dd2cab163))

## [2.2.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.1...@entur/tooltip@2.2.2) (2020-07-22)

**Note:** Version bump only for package @entur/tooltip

## [2.2.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.2.0...@entur/tooltip@2.2.1) (2020-07-16)

### Bug Fixes

- fix typo in tooltip prop ([abbfc0b](https://github.com/entur/design-system/commits/abbfc0bcc6323e5baad2522e0b75b495c32bb121))
- improve internal handling of refs ([cbc2c29](https://github.com/entur/design-system/commits/cbc2c2957025618fcf692da4a894ff86765ed70e))

# [2.2.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.5...@entur/tooltip@2.2.0) (2020-07-13)

### Bug Fixes

- fix contrast usage in popover component ([44b12bd](https://github.com/entur/design-system/commits/44b12bd6a43a620b392b24a369a6670dc30395a4))

### Features

- add new props for better controlability of tooltip ([decd962](https://github.com/entur/design-system/commits/decd962ef5c326fcbe5decdd4f3f0132b6e6930e))

## [2.1.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.4...@entur/tooltip@2.1.5) (2020-07-09)

### Bug Fixes

- adjust popover content styling to be contrast ([4c43615](https://github.com/entur/design-system/commits/4c4361534ecc0064aabb1a22c1c0a8f0272e411f))

## [2.1.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.3...@entur/tooltip@2.1.4) (2020-07-03)

**Note:** Version bump only for package @entur/tooltip

## [2.1.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.2...@entur/tooltip@2.1.3) (2020-06-17)

### Bug Fixes

- fix wrong definition of forward referencing ([e5cad92](https://github.com/entur/design-system/commits/e5cad92c59bc6453ab4dbe9a18c4c7e42dd7e00d))

## [2.1.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.1...@entur/tooltip@2.1.2) (2020-05-27)

**Note:** Version bump only for package @entur/tooltip

## [2.1.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.1.0...@entur/tooltip@2.1.1) (2020-05-26)

### Bug Fixes

- fix missing styling for tooltip ([360a09d](https://github.com/entur/design-system/commits/360a09d1fa4d112922514f5e72db1bae82f9f6d7))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.6...@entur/tooltip@2.1.0) (2020-05-20)

### Bug Fixes

- reduce tooltip min width ([69f1188](https://github.com/entur/design-system/commits/69f118809747cade635c2cfa1b6e62eeece2f607))
- update tooltip component for breaking change in dependency ([1601ab7](https://github.com/entur/design-system/commits/1601ab79945a0a049ab25fa7d429a019ad454dee))

### Features

- **popover:** add popover component ([b692c95](https://github.com/entur/design-system/commits/b692c95c08cfc20368e9eda082bcb235339718d2))

## [2.0.6](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.5...@entur/tooltip@2.0.6) (2020-04-27)

**Note:** Version bump only for package @entur/tooltip

## [2.0.5](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.4...@entur/tooltip@2.0.5) (2020-04-23)

**Note:** Version bump only for package @entur/tooltip

## [2.0.4](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.3...@entur/tooltip@2.0.4) (2020-04-08)

**Note:** Version bump only for package @entur/tooltip

## [2.0.3](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.1...@entur/tooltip@2.0.3) (2020-03-25)

**Note:** Version bump only for package @entur/tooltip

## [2.0.2](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.1...@entur/tooltip@2.0.2) (2020-03-25)

**Note:** Version bump only for package @entur/tooltip

## [2.0.1](https://github.com/entur/design-system/compare/@entur/tooltip@2.0.0...@entur/tooltip@2.0.1) (2020-03-20)

**Note:** Version bump only for package @entur/tooltip

# [2.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.10...@entur/tooltip@2.0.0) (2020-03-18)

### Bug Fixes

- improve api and functionality of tooltip ([4923622](https://github.com/entur/design-system/commits/4923622747e59215faa67113a35e5da92a74c771))
- rework tooltip component to increase usability ([6b27444](https://github.com/entur/design-system/commits/6b27444fbc18b975b721ee8a17936aa846b61baf))
- update styling of tooltips ([66f4863](https://github.com/entur/design-system/commits/66f48632340c31a20cbd82f46180b3e62183d722))

### Features

- improve tooltip ([879f0ce](https://github.com/entur/design-system/commits/879f0ce3d80facd3ace5e05fb5c06b26db987d3b))

### BREAKING CHANGES

- children must now be wrapped in an element to ensure accesibility

## [1.1.10](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.9...@entur/tooltip@1.1.10) (2020-02-20)

**Note:** Version bump only for package @entur/tooltip

## [1.1.9](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.8...@entur/tooltip@1.1.9) (2020-02-12)

### Bug Fixes

- fix missing type for spreading of props ([0e5beba](https://github.com/entur/design-system/commits/0e5beba82ea7dde39915cd626e665aa6c15dafbf))

## [1.1.8](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.7...@entur/tooltip@1.1.8) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [1.1.7](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.6...@entur/tooltip@1.1.7) (2020-01-28)

**Note:** Version bump only for package @entur/tooltip

## [1.1.6](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.5...@entur/tooltip@1.1.6) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [1.1.5](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.4...@entur/tooltip@1.1.5) (2020-01-14)

**Note:** Version bump only for package @entur/tooltip

## [1.1.4](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.3...@entur/tooltip@1.1.4) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [1.1.3](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.2...@entur/tooltip@1.1.3) (2020-01-06)

**Note:** Version bump only for package @entur/tooltip

## [1.1.2](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.1...@entur/tooltip@1.1.2) (2019-12-10)

### Bug Fixes

- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))

## [1.1.1](https://github.com/entur/design-system/compare/@entur/tooltip@1.1.0...@entur/tooltip@1.1.1) (2019-11-29)

**Note:** Version bump only for package @entur/tooltip

# [1.1.0](https://github.com/entur/design-system/compare/@entur/tooltip@1.0.2...@entur/tooltip@1.1.0) (2019-11-22)

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/tooltip@1.0.1...@entur/tooltip@1.0.2) (2019-11-14)

### Bug Fixes

- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/tooltip@1.0.0...@entur/tooltip@1.0.1) (2019-10-30)

### Bug Fixes

- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))

# [1.0.0](https://github.com/entur/design-system/compare/@entur/tooltip@0.2.0...@entur/tooltip@1.0.0) (2019-10-22)

### Code Refactoring

- **tooltip:** use named exports instead of default exports ([ad487aa](https://github.com/entur/design-system/commits/ad487aa63a591fa979b7d57cb804426cc54ed3b7))

### BREAKING CHANGES

- **tooltip:** Change from default export to named export (Tooltip)

# 0.2.0 (2019-09-25)

### Bug Fixes

- added tooltip on child-focus ([df9921d](https://github.com/entur/design-system/commits/df9921d))

### Features

- **tooltip:** tooltip component added ([2c0b449](https://github.com/entur/design-system/commits/2c0b449))
