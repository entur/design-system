# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.2.5](https://github.com/entur/design-system/compare/@entur/travel@8.2.4...@entur/travel@8.2.5) (2026-12-22)

### Entur Dependency Updates

- **@entur/form:** `^10.3.6` → `^10.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1037-2026-12-22))
- **@entur/layout:** `^5.3.0` → `^5.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#531-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [8.2.4](https://github.com/entur/design-system/compare/@entur/travel@8.2.3...@entur/travel@8.2.4) (2026-12-15)

### Entur Dependency Updates

- **@entur/form:** `^10.3.5` → `^10.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1036-2026-12-15))
- **@entur/layout:** `^5.2.0` → `^5.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#530-2026-12-15))

## [8.2.3](https://github.com/entur/design-system/compare/@entur/travel@8.2.2...@entur/travel@8.2.3) (2026-12-15)

### Entur Dependency Updates

- **@entur/form:** `^10.3.4` → `^10.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1035-2026-12-15))
- **@entur/layout:** `^5.1.4` → `^5.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#520-2026-12-15))

## [8.2.2](https://github.com/entur/design-system/compare/@entur/travel@8.2.1...@entur/travel@8.2.2) (2026-12-11)

### Entur Dependency Updates

- **@entur/form:** `^10.3.3` → `^10.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1034-2026-12-11))
- **@entur/layout:** `^5.1.3` → `^5.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#514-2026-12-11))

## [8.2.1](https://github.com/entur/design-system/compare/@entur/travel@8.2.0...@entur/travel@8.2.1) (2026-11-27)

### Entur Dependency Updates

- **@entur/form:** `^10.3.2` → `^10.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1033-2026-11-27))
- **@entur/icons:** `^10.1.2` → `^10.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1020-2026-11-27))
- **@entur/layout:** `^5.1.2` → `^5.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#513-2026-11-27))
- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

# [8.2.0](https://github.com/entur/design-system/compare/@entur/travel@8.1.1...@entur/travel@8.2.0) (2026-11-11)

### Bug Fixes

- **travel:** keep component types working with React 19 types ([1142eae](https://github.com/entur/design-system/commit/1142eae62ee36255b1ccd93556d91c82afd99e00)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

### Features

- **travel:** add rail replacement bus (buss for tog) as a transport ([b12b4ba](https://github.com/entur/design-system/commit/b12b4ba33bb1e24f470e691a2e20d331713794e3)) ([#547](https://github.com/entur/design-system/pull/547))

  Set `transport="railReplacementBus"` on TravelTag, TravelLeg or
  TravelSwitch. It shows the bus icon and the dashed bus line in yellow,
  with dark text and icon, and screen readers read it as "Buss for tog".
  The `Transport` type also accepts the lowercase `railreplacementbus`,
  `airportlinkbus` and `airportlinkrail`.

## [8.1.1](https://github.com/entur/design-system/compare/@entur/travel@8.1.0...@entur/travel@8.1.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/form:** `^10.3.0` → `^10.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1031-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/layout:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#511-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [8.1.0](https://github.com/entur/design-system/compare/@entur/travel@8.0.7...@entur/travel@8.1.0) (2026-10-28)

### Features

- **travel:** add a stylesheet without base tokens ([d89e6f0](https://github.com/entur/design-system/commit/d89e6f063d403fa04f33ba4d39cc730b09dcb12b)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/travel/styles/no-base-tokens instead of @entur/travel/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [8.0.7](https://github.com/entur/design-system/compare/@entur/travel@8.0.6...@entur/travel@8.0.7) (2026-09-18)

### Entur Dependency Updates

- **@entur/form:** `^10.2.0` → `^10.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1021-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/layout:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#501-2026-09-18))

## [8.0.6](https://github.com/entur/design-system/compare/@entur/travel@8.0.5...@entur/travel@8.0.6) (2026-09-16)

### Entur Dependency Updates

- **@entur/form:** `^10.1.2` → `^10.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1020-2026-09-16))
- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/layout:** `^4.0.5` → `^5.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#500-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [8.0.5](https://github.com/entur/design-system/compare/@entur/travel@8.0.4...@entur/travel@8.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/form:** `^10.1.1` → `^10.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1012-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/layout:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#405-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [8.0.4](https://github.com/entur/design-system/compare/@entur/travel@8.0.3...@entur/travel@8.0.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/form:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1011-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/layout:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#404-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))

## [8.0.3](https://github.com/entur/design-system/compare/@entur/travel@8.0.2...@entur/travel@8.0.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/form:** `^10.0.2` → `^10.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1010-2026-08-20))
- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))
- **@entur/layout:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#403-2026-08-20))

## [8.0.2](https://github.com/entur/design-system/compare/@entur/travel@8.0.1...@entur/travel@8.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/form:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1002-2026-08-13))
- **@entur/layout:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#402-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [8.0.1](https://github.com/entur/design-system/compare/@entur/travel@8.0.0...@entur/travel@8.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/form:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1001-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/layout:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#401-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [8.0.0](https://github.com/entur/design-system/compare/@entur/travel@7.0.4...@entur/travel@8.0.0) (2026-07-30)

### Bug Fixes

- **travel:** remove React.FC in favor of typed function parameters ([3f05690](https://github.com/entur/design-system/commit/3f056907fd5353ea695b37f5f0303517d5bd6579)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **travel:** add exports field for ESM-compatible module resolution ([3a27ee0](https://github.com/entur/design-system/commit/3a27ee04529583836a4294e49678a615bde30957)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **travel:** require React 18 as minimum peer dependency ([fffe3fc](https://github.com/entur/design-system/commit/fffe3fc042c5e13fcb6ac810689caee5160ff9dd)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **travel:** undocumented deep imports into dist/ may break.
- **travel:** require React 18 as minimum peer dependency

## [7.0.4](https://github.com/entur/design-system/compare/@entur/travel@7.0.3...@entur/travel@7.0.4) (2026-07-03)

### Entur Dependency Updates

- **@entur/form:** `^9.3.7` → `^9.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#938-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/layout:** `^3.7.4` → `^3.7.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#375-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [7.0.3](https://github.com/entur/design-system/compare/@entur/travel@7.0.1...@entur/travel@7.0.3) (2026-06-22)

### Entur Dependency Updates

- **@entur/form:** `^9.3.6` → `^9.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#937-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/layout:** `^3.7.3` → `^3.7.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#374-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [7.0.2](https://github.com/entur/design-system/compare/@entur/travel@7.0.1...@entur/travel@7.0.2) (2026-06-08)

### Entur Dependency Updates

- **@entur/form:** `^9.3.5` → `^9.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#936-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/layout:** `^3.7.2` → `^3.7.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#373-2026-06-08))

## [7.0.1](https://github.com/entur/design-system/compare/@entur/travel@7.0.0...@entur/travel@7.0.1) (2026-06-08)

### Entur Dependency Updates

- **@entur/form:** `^9.3.4` → `^9.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#935-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/layout:** `^3.7.1` → `^3.7.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#372-2026-06-08))

# [7.0.0](https://github.com/entur/design-system/compare/@entur/travel@6.5.10...@entur/travel@7.0.0) (2026-06-05)

### Code Refactoring

- **travel/travel tag:** reduce specificity for all travel tag classes to 0,1,0 ([70dacf1](https://github.com/entur/design-system/commit/70dacf17eb1ac58298d0d153d87d77995bc06fac)) ([#352](https://github.com/entur/design-system/pull/352))

### Features

- **tokens:** update primitive, semantic, base and component color tokens ([3ef6220](https://github.com/entur/design-system/commit/3ef622059143f24dcf7c94b19d4b7337fbac3508)) ([#349](https://github.com/entur/design-system/pull/349))

  Updates primitive, semantic, base and component-level color tokens.
  Visual changes affect alert, datepicker, loader, menu, tab, and travel
  components.

- **travel/travel tag:** add tag type duration with smaller text size ([2dab88d](https://github.com/entur/design-system/commit/2dab88ddc373404fbb4c6818f918e32a5c784cdb)) ([#352](https://github.com/entur/design-system/pull/352))

  New prop `type` with values `publicCode` (default) and `duration`.
  Duration applies a smaller font size for displaying travel time,
  intended for walk and shared mobility transport modes.

### BREAKING CHANGES

- **travel/travel tag:** New class specificities could lead to visual changes if you override these classes.

## [6.5.11](https://github.com/entur/design-system/compare/@entur/travel@6.5.10...@entur/travel@6.5.11) (2026-05-13)

### Entur Dependency Updates

- **@entur/form:** `^9.3.2` → `^9.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#933-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/layout:** `^3.6.1` → `^3.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#370-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [6.5.10](https://github.com/entur/design-system/compare/@entur/travel@6.5.9...@entur/travel@6.5.10) (2026-04-16)

### Entur Dependency Updates

- **@entur/form:** `^9.3.0` → `^9.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#932-2026-04-16))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.5.0` → `^3.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#361-2026-04-16))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [6.5.8](https://github.com/entur/design-system/compare/@entur/travel@6.5.7...@entur/travel@6.5.8) (2026-03-16)

### Entur Dependency Updates

- **@entur/form:** `^9.2.6` → `^9.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#930-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/layout:** `^3.4.1` → `^3.5.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#350-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [6.5.6](https://github.com/entur/design-system/compare/@entur/travel@6.5.5...@entur/travel@6.5.6) (2026-02-20)

### Bug Fixes

- **travel/travel tag:** prevent text wrapping in TravelTag and details section ([8ae6bc2](https://github.com/entur/design-system/commit/8ae6bc2ff65c00802c0d6af63e5232498892125f)) ([#256](https://github.com/entur/design-system/pull/256))
- **travel:** add missing snowcoach transport tokens and CSS variable fallback ([6bb1406](https://github.com/entur/design-system/commit/6bb14065418cede6ebd2c0b3435a7e866829b753)) ([#263](https://github.com/entur/design-system/pull/263))

  SnowCoach transport mode existed but did not display correctly due to
  missing CSS variables and design tokens. Add variables for fill, icon,
  and text across all themes. Add CSS variable fallback for robustness.

## [6.5.5](https://github.com/entur/design-system/compare/@entur/travel@6.5.4...@entur/travel@6.5.5) (2026-02-05)

### Entur Dependency Updates

- **@entur/form:** `^9.2.4` → `^9.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#925-2026-02-05))
- **@entur/layout:** `^3.3.3` → `^3.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#340-2026-02-05))

## [6.5.4](https://github.com/entur/design-system/compare/@entur/travel@6.5.3...@entur/travel@6.5.4) (2026-01-28)

### Bug Fixes

- **travel/travel tag:** fix incorrect color for warning contrast icon and cancelled contrast text ([b53f5e7](https://github.com/entur/design-system/commit/b53f5e7fc1c13f6df64caeb947299d48370f15fc)) ([#227](https://github.com/entur/design-system/pull/227))
- **travel/traveltag:** update metro color to improve contrast ratio ([afdce1d](https://github.com/entur/design-system/commit/afdce1dbab20ec290d1c8baa30bba92bbd27aaa0)) ([#227](https://github.com/entur/design-system/pull/227))

## [6.5.3](https://github.com/entur/design-system/compare/@entur/travel@6.5.2...@entur/travel@6.5.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/form:** `^9.2.2` → `^9.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#923-2026-01-23))

## [6.5.2](https://github.com/entur/design-system/compare/@entur/travel@6.5.1...@entur/travel@6.5.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/form:** `^9.2.0` → `^9.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#922-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/layout:** `^3.3.0` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#332-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [6.5.0](https://github.com/entur/design-system/compare/@entur/travel@6.4.5...@entur/travel@6.5.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [6.4.5](https://github.com/entur/design-system/compare/@entur/travel@6.4.4...@entur/travel@6.4.5) (2025-11-24)

### Bug Fixes

- remove unneccesary vendor prefixes from source scss files ([14fe64e](https://github.com/entur/design-system/commit/14fe64eac51ae7756ea096cdc2c3b1e8bc1cb921)) ([#146](https://github.com/entur/design-system/pull/146))

  Vendor prefixas are now added via PostCSS instead

- **travel/travel tag:** fix className not being applied to travel tag ([74e87c6](https://github.com/entur/design-system/commit/74e87c6173912d4553be06c32ae4c7339f00a89a)) ([#167](https://github.com/entur/design-system/pull/167))

## [6.4.4](https://github.com/entur/design-system/compare/@entur/travel@6.4.3...@entur/travel@6.4.4) (2025-10-27)

### Entur Dependency Updates

- **@entur/form:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#901-2025-10-27))

## [6.4.3](https://github.com/entur/design-system/compare/@entur/travel@6.4.2...@entur/travel@6.4.3) (2025-10-27)

### Entur Dependency Updates

- **@entur/form:** `^8.4.2` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#900-2025-10-27))

## [6.4.2](https://github.com/entur/design-system/compare/@entur/travel@6.4.1...@entur/travel@6.4.2) (2025-10-20)

### Entur Dependency Updates

- **@entur/form:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#842-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/layout:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#322-2025-10-20))

## [6.4.1](https://github.com/entur/design-system/compare/@entur/travel@6.4.0...@entur/travel@6.4.1) (2025-10-17)

### Entur Dependency Updates

- **@entur/form:** `^8.4.0` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#841-2025-10-17))
- **@entur/layout:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#321-2025-10-17))

# [6.4.0](https://github.com/entur/design-system/compare/@entur/travel@6.3.16...@entur/travel@6.4.0) (2025-09-30)

### Features

- **add travel:** add detail section to TravelTag ([0185c7a](https://github.com/entur/design-system/commit/0185c7aa2c1e5961435d9d92c7a7020c24a27c4b)) ([#151](https://github.com/entur/design-system/pull/151))

  This field is useful for e.g. adding a departure number to the tag.

## [6.3.16](https://github.com/entur/design-system/compare/@entur/travel@6.3.15...@entur/travel@6.3.16) (2025-09-24)

### Entur Dependency Updates

- **@entur/form:** `^8.3.2` → `^8.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#834-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.1.9` → `^3.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#3111-2025-09-24))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [6.3.14](https://github.com/entur/design-system/compare/@entur/travel@6.3.13...@entur/travel@6.3.14) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [6.3.13](https://github.com/entur/design-system/compare/@entur/travel@6.3.12...@entur/travel@6.3.13) (2025-07-29)

### Entur Dependency Updates

- **@entur/form:** `^8.3.0` → `^8.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#831-2025-07-29))

## [6.3.12](https://github.com/entur/design-system/compare/@entur/travel@6.3.11...@entur/travel@6.3.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/form:** `^8.2.11` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#830-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/layout:** `^3.1.7` → `^3.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#318-2025-06-27))

## [6.3.11](https://github.com/entur/design-system/compare/@entur/travel@6.3.10...@entur/travel@6.3.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/form:** `^8.2.10` → `^8.2.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8211-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/layout:** `^3.1.6` → `^3.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#317-2025-06-17))

## [6.3.10](https://github.com/entur/design-system/compare/@entur/travel@6.3.10-beta.0...@entur/travel@6.3.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/form:** `^8.2.10-beta.0` → `^8.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8210-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/layout:** `^3.1.6-beta.0` → `^3.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-2025-06-06))

## [6.3.10-beta.0](https://github.com/entur/design-system/compare/@entur/travel@6.3.9...@entur/travel@6.3.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/form:** `^8.2.9` → `^8.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8210-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/layout:** `^3.1.5` → `^3.1.6-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-beta0-2025-06-06))

## [6.3.9](https://github.com/entur/design-system/compare/@entur/travel@6.3.8...@entur/travel@6.3.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/form:** `^8.2.8` → `^8.2.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#829-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/layout:** `^3.1.4` → `^3.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#315-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [6.3.8](https://github.com/entur/design-system/compare/@entur/travel@6.3.7...@entur/travel@6.3.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/form:** `^8.2.7` → `^8.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#828-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/layout:** `^3.1.3` → `^3.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#314-2025-04-29))

## [6.3.7](https://github.com/entur/design-system/compare/@entur/travel@6.3.6...@entur/travel@6.3.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/form:** `^8.2.6` → `^8.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#827-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/layout:** `^3.1.2` → `^3.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#313-2025-04-29))

## [6.3.6](https://github.com/entur/design-system/compare/@entur/travel@6.3.5...@entur/travel@6.3.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/form:** `^8.2.5` → `^8.2.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#826-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/layout:** `^3.1.1` → `^3.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#312-2025-04-23))

## [6.3.5](https://github.com/entur/design-system/compare/@entur/travel@6.3.4...@entur/travel@6.3.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/form:** `^8.2.4` → `^8.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#825-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/layout:** `^3.1.0` → `^3.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#311-2025-04-11))

## [6.3.4](https://github.com/entur/design-system/compare/@entur/travel@6.3.3...@entur/travel@6.3.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/form:** `^8.2.3` → `^8.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#824-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/layout:** `^3.0.0` → `^3.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#310-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [6.3.3](https://github.com/entur/design-system/compare/@entur/travel@6.3.2...@entur/travel@6.3.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/form:** `^8.2.2` → `^8.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#823-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/layout:** `^2.4.2` → `^3.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#300-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [6.3.2](https://github.com/entur/design-system/compare/@entur/travel@6.3.1...@entur/travel@6.3.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/form:** `^8.2.1` → `^8.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#822-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/layout:** `^2.4.1` → `^2.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#242-2025-02-25))

## [6.3.1](https://github.com/entur/design-system/compare/@entur/travel@6.3.0...@entur/travel@6.3.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/form:** `^8.2.0` → `^8.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#821-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/layout:** `^2.4.0` → `^2.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#241-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

# [6.3.0](https://github.com/entur/design-system/compare/@entur/travel@6.2.14...@entur/travel@6.3.0) (2025-01-24)

### Features

- **travel:** replace focus with focus-visible ([e276afc](https://github.com/entur/design-system/commit/e276afcf84c429c70bd3c2675d406a001ae53aa6)) ([#41](https://github.com/entur/design-system/pull/41))

## [6.2.14](https://github.com/entur/design-system/compare/@entur/travel@6.2.13...@entur/travel@6.2.14) (2025-01-15)

### Entur Dependency Updates

- **@entur/form:** `^8.1.9` → `^8.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8110-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/layout:** `^2.3.21` → `^2.3.22` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2322-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [6.2.13](https://github.com/entur/design-system/compare/@entur/travel@6.2.13-RC.0...@entur/travel@6.2.13) (2025-01-14)

### Entur Dependency Updates

- **@entur/form:** `^8.1.9-RC.0` → `^8.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#819-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/layout:** `^2.3.21-RC.0` → `^2.3.21` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [6.2.13-RC.0](https://github.com/entur/design-system/compare/@entur/travel@6.2.12...@entur/travel@6.2.13-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/form:** `^8.1.8` → `^8.1.9-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#819-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/layout:** `^2.3.20` → `^2.3.21-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [6.2.12](https://github.com/entur/design-system/compare/@entur/travel@6.2.11...@entur/travel@6.2.12) (2024-12-06)

**Note:** Version bump only for package @entur/travel

## [6.2.11](https://github.com/entur/design-system/compare/@entur/travel@6.2.10...@entur/travel@6.2.11) (2024-11-20)

**Note:** Version bump only for package @entur/travel

## [6.2.10](https://github.com/entur/design-system/compare/@entur/travel@6.2.9...@entur/travel@6.2.10) (2024-11-12)

**Note:** Version bump only for package @entur/travel

## [6.2.9](https://github.com/entur/design-system/compare/@entur/travel@6.2.8...@entur/travel@6.2.9) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [6.2.8](https://github.com/entur/design-system/compare/@entur/travel@6.2.7...@entur/travel@6.2.8) (2024-10-16)

**Note:** Version bump only for package @entur/travel

## [6.2.7](https://github.com/entur/design-system/compare/@entur/travel@6.2.5...@entur/travel@6.2.7) (2024-10-03)

**Note:** Version bump only for package @entur/travel

## [6.2.6](https://github.com/entur/design-system/compare/@entur/travel@6.2.5...@entur/travel@6.2.6) (2024-09-23)

**Note:** Version bump only for package @entur/travel

## [6.2.5](https://github.com/entur/design-system/compare/@entur/travel@6.2.4...@entur/travel@6.2.5) (2024-09-19)

**Note:** Version bump only for package @entur/travel

## [6.2.4](https://github.com/entur/design-system/compare/@entur/travel@6.2.3...@entur/travel@6.2.4) (2024-09-10)

**Note:** Version bump only for package @entur/travel

## [6.2.3](https://github.com/entur/design-system/compare/@entur/travel@6.2.2...@entur/travel@6.2.3) (2024-08-28)

**Note:** Version bump only for package @entur/travel

## [6.2.2](https://github.com/entur/design-system/compare/@entur/travel@6.2.1...@entur/travel@6.2.2) (2024-08-12)

### Bug Fixes

- **travel leg:** fix missing colours for air, rail and water transport type ([2a93865](https://github.com/entur/design-system/commits/2a93865a160d4c1ded174cb2dd8ee5194f7db202))
- **travel leg:** remove console.log statement from code ([2957680](https://github.com/entur/design-system/commits/2957680275fb9ad0ac9d94e2b4812d0f897b76f8))

## [6.2.1](https://github.com/entur/design-system/compare/@entur/travel@6.2.0...@entur/travel@6.2.1) (2024-07-11)

**Note:** Version bump only for package @entur/travel

# [6.2.0](https://github.com/entur/design-system/compare/@entur/travel@6.1.24...@entur/travel@6.2.0) (2024-07-11)

### Features

- **docs:** colorvariables documentation ([e47d517](https://github.com/entur/design-system/commits/e47d517d6d7fe3bcb4a5e210b6abb9a93eb7c73a))

## [6.1.24](https://github.com/entur/design-system/compare/@entur/travel@6.1.23...@entur/travel@6.1.24) (2024-06-24)

**Note:** Version bump only for package @entur/travel

## [6.1.23](https://github.com/entur/design-system/compare/@entur/travel@6.1.22...@entur/travel@6.1.23) (2024-06-11)

**Note:** Version bump only for package @entur/travel

## [6.1.22](https://github.com/entur/design-system/compare/@entur/travel@6.1.21...@entur/travel@6.1.22) (2024-05-29)

**Note:** Version bump only for package @entur/travel

## [6.1.21](https://github.com/entur/design-system/compare/@entur/travel@6.1.20...@entur/travel@6.1.21) (2024-05-21)

**Note:** Version bump only for package @entur/travel

## [6.1.20](https://github.com/entur/design-system/compare/@entur/travel@6.1.19...@entur/travel@6.1.20) (2024-05-13)

**Note:** Version bump only for package @entur/travel

## [6.1.19](https://github.com/entur/design-system/compare/@entur/travel@6.1.18...@entur/travel@6.1.19) (2024-05-07)

**Note:** Version bump only for package @entur/travel

## [6.1.18](https://github.com/entur/design-system/compare/@entur/travel@6.1.17...@entur/travel@6.1.18) (2024-05-06)

**Note:** Version bump only for package @entur/travel

## [6.1.17](https://github.com/entur/design-system/compare/@entur/travel@6.1.16...@entur/travel@6.1.17) (2024-04-24)

### Bug Fixes

- **icon:** added ValidationExclamationCircle icon and fixed icon color bugs ([9a161d8](https://github.com/entur/design-system/commits/9a161d880a8b6bec7b2f6bc09331f608fb2daf49))

## [6.1.16](https://github.com/entur/design-system/compare/@entur/travel@6.1.15...@entur/travel@6.1.16) (2024-04-22)

**Note:** Version bump only for package @entur/travel

## [6.1.15](https://github.com/entur/design-system/compare/@entur/travel@6.1.14...@entur/travel@6.1.15) (2024-04-18)

**Note:** Version bump only for package @entur/travel

## [6.1.14](https://github.com/entur/design-system/compare/@entur/travel@6.1.13...@entur/travel@6.1.14) (2024-04-18)

**Note:** Version bump only for package @entur/travel

## [6.1.13](https://github.com/entur/design-system/compare/@entur/travel@6.1.12...@entur/travel@6.1.13) (2024-04-12)

### Bug Fixes

- **travel:** fix visual bug in travel tag with warning alert ([c717fbc](https://github.com/entur/design-system/commits/c717fbcc09da80c2f3a515968f2878469109f8bf))

## [6.1.12](https://github.com/entur/design-system/compare/@entur/travel@6.1.11...@entur/travel@6.1.12) (2024-04-11)

**Note:** Version bump only for package @entur/travel

## [6.1.11](https://github.com/entur/design-system/compare/@entur/travel@6.1.10...@entur/travel@6.1.11) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [6.1.10](https://github.com/entur/design-system/compare/@entur/travel@6.1.9...@entur/travel@6.1.10) (2024-03-27)

**Note:** Version bump only for package @entur/travel

## [6.1.9](https://github.com/entur/design-system/compare/@entur/travel@6.1.8...@entur/travel@6.1.9) (2024-03-25)

**Note:** Version bump only for package @entur/travel

## [6.1.8](https://github.com/entur/design-system/compare/@entur/travel@6.1.7...@entur/travel@6.1.8) (2024-03-21)

**Note:** Version bump only for package @entur/travel

## [6.1.7](https://github.com/entur/design-system/compare/@entur/travel@6.1.6...@entur/travel@6.1.7) (2024-03-15)

**Note:** Version bump only for package @entur/travel

## [6.1.6](https://github.com/entur/design-system/compare/@entur/travel@6.1.5...@entur/travel@6.1.6) (2024-03-06)

**Note:** Version bump only for package @entur/travel

## [6.1.5](https://github.com/entur/design-system/compare/@entur/travel@6.1.4...@entur/travel@6.1.5) (2024-02-22)

**Note:** Version bump only for package @entur/travel

## [6.1.4](https://github.com/entur/design-system/compare/@entur/travel@6.1.3...@entur/travel@6.1.4) (2024-02-12)

**Note:** Version bump only for package @entur/travel

## [6.1.3](https://github.com/entur/design-system/compare/@entur/travel@6.1.2...@entur/travel@6.1.3) (2024-02-01)

**Note:** Version bump only for package @entur/travel

## [6.1.2](https://github.com/entur/design-system/compare/@entur/travel@6.1.1...@entur/travel@6.1.2) (2024-01-24)

**Note:** Version bump only for package @entur/travel

## [6.1.1](https://github.com/entur/design-system/compare/@entur/travel@6.1.0...@entur/travel@6.1.1) (2024-01-08)

**Note:** Version bump only for package @entur/travel

# [6.1.0](https://github.com/entur/design-system/compare/@entur/travel@6.0.34...@entur/travel@6.1.0) (2023-12-22)

### Bug Fixes

- add missing type="button" to several buttons ([c5ddbac](https://github.com/entur/design-system/commits/c5ddbac0ec3043694708fe146df77619218cb240))

### Features

- **travel tag:** update design for contrast ([10e17af](https://github.com/entur/design-system/commits/10e17afe818320b6a3f9f31b9e53e66ff6bd70d7))

## [6.0.34](https://github.com/entur/design-system/compare/@entur/travel@6.0.33...@entur/travel@6.0.34) (2023-12-18)

**Note:** Version bump only for package @entur/travel

## [6.0.33](https://github.com/entur/design-system/compare/@entur/travel@6.0.32...@entur/travel@6.0.33) (2023-12-11)

**Note:** Version bump only for package @entur/travel

## [6.0.31](https://github.com/entur/design-system/compare/@entur/travel@6.0.30...@entur/travel@6.0.31) (2023-12-04)

**Note:** Version bump only for package @entur/travel

## [6.0.30](https://github.com/entur/design-system/compare/@entur/travel@6.0.29...@entur/travel@6.0.30) (2023-11-16)

**Note:** Version bump only for package @entur/travel

## [6.0.29](https://github.com/entur/design-system/compare/@entur/travel@6.0.28...@entur/travel@6.0.29) (2023-10-30)

**Note:** Version bump only for package @entur/travel

## [6.0.28](https://github.com/entur/design-system/compare/@entur/travel@6.0.27...@entur/travel@6.0.28) (2023-10-23)

**Note:** Version bump only for package @entur/travel

## [6.0.27](https://github.com/entur/design-system/compare/@entur/travel@6.0.26...@entur/travel@6.0.27) (2023-10-11)

**Note:** Version bump only for package @entur/travel

## [6.0.26](https://github.com/entur/design-system/compare/@entur/travel@6.0.25...@entur/travel@6.0.26) (2023-10-11)

**Note:** Version bump only for package @entur/travel

## [6.0.25](https://github.com/entur/design-system/compare/@entur/travel@6.0.24...@entur/travel@6.0.25) (2023-10-06)

**Note:** Version bump only for package @entur/travel

## [6.0.24](https://github.com/entur/design-system/compare/@entur/travel@6.0.23...@entur/travel@6.0.24) (2023-10-06)

**Note:** Version bump only for package @entur/travel

## [6.0.23](https://github.com/entur/design-system/compare/@entur/travel@6.0.20...@entur/travel@6.0.23) (2023-09-25)

**Note:** Version bump only for package @entur/travel

## [6.0.22](https://github.com/entur/design-system/compare/@entur/travel@6.0.20...@entur/travel@6.0.22) (2023-09-25)

**Note:** Version bump only for package @entur/travel

## [6.0.21](https://github.com/entur/design-system/compare/@entur/travel@6.0.21-beta.0...@entur/travel@6.0.21) (2023-09-12)

**Note:** Version bump only for package @entur/travel

## [6.0.21-beta.0](https://github.com/entur/design-system/compare/@entur/travel@6.0.20...@entur/travel@6.0.21-beta.0) (2023-09-12)

**Note:** Version bump only for package @entur/travel

## [6.0.20](https://github.com/entur/design-system/compare/@entur/travel@6.0.19...@entur/travel@6.0.20) (2023-09-08)

**Note:** Version bump only for package @entur/travel

## [6.0.19](https://github.com/entur/design-system/compare/@entur/travel@6.0.16...@entur/travel@6.0.19) (2023-08-28)

**Note:** Version bump only for package @entur/travel

## [6.0.17](https://github.com/entur/design-system/compare/@entur/travel@6.0.16...@entur/travel@6.0.17) (2023-08-10)

**Note:** Version bump only for package @entur/travel

## [6.0.16](https://github.com/entur/design-system/compare/@entur/travel@6.0.15...@entur/travel@6.0.16) (2023-08-09)

**Note:** Version bump only for package @entur/travel

## [6.0.15](https://github.com/entur/design-system/compare/@entur/travel@6.0.14...@entur/travel@6.0.15) (2023-07-19)

**Note:** Version bump only for package @entur/travel

## [6.0.14](https://github.com/entur/design-system/compare/@entur/travel@6.0.13...@entur/travel@6.0.14) (2023-07-19)

**Note:** Version bump only for package @entur/travel

## [6.0.13](https://github.com/entur/design-system/compare/@entur/travel@6.0.12...@entur/travel@6.0.13) (2023-07-18)

**Note:** Version bump only for package @entur/travel

## [6.0.12](https://github.com/entur/design-system/compare/@entur/travel@6.0.11...@entur/travel@6.0.12) (2023-05-11)

**Note:** Version bump only for package @entur/travel

## [6.0.11](https://github.com/entur/design-system/compare/@entur/travel@6.0.10...@entur/travel@6.0.11) (2023-04-24)

**Note:** Version bump only for package @entur/travel

## [6.0.10](https://github.com/entur/design-system/compare/@entur/travel@6.0.9...@entur/travel@6.0.10) (2023-04-21)

**Note:** Version bump only for package @entur/travel

## [6.0.9](https://github.com/entur/design-system/compare/@entur/travel@6.0.8...@entur/travel@6.0.9) (2023-04-17)

### Bug Fixes

- **travel tag:** add missing aria label to TravelTag ([346e5ce](https://github.com/entur/design-system/commits/346e5ce1eecfcfce2181c3e7d756ee608fc4ffea))

## [6.0.8](https://github.com/entur/design-system/compare/@entur/travel@6.0.5...@entur/travel@6.0.8) (2023-04-13)

### Bug Fixes

- **travel tag:** remove console.log ([e2d3d78](https://github.com/entur/design-system/commits/e2d3d789d3105f8fa05ae7e7ea7cfb64ae04383b))

## [6.0.7](https://github.com/entur/design-system/compare/@entur/travel@6.0.5...@entur/travel@6.0.7) (2023-04-05)

### Bug Fixes

- **travel tag:** remove console.log ([dbb54e8](https://github.com/entur/design-system/commits/dbb54e8f6618defcc0e6fc703c9d8f579b838c07))

## [6.0.6](https://github.com/entur/design-system/compare/@entur/travel@6.0.5...@entur/travel@6.0.6) (2023-04-04)

**Note:** Version bump only for package @entur/travel

## [6.0.5](https://github.com/entur/design-system/compare/@entur/travel@6.0.4...@entur/travel@6.0.5) (2023-04-03)

**Note:** Version bump only for package @entur/travel

## [6.0.4](https://github.com/entur/design-system/compare/@entur/travel@6.0.3...@entur/travel@6.0.4) (2023-04-03)

**Note:** Version bump only for package @entur/travel

## [6.0.3](https://github.com/entur/design-system/compare/@entur/travel@6.0.2...@entur/travel@6.0.3) (2023-03-27)

**Note:** Version bump only for package @entur/travel

## [6.0.2](https://github.com/entur/design-system/compare/@entur/travel@6.0.1...@entur/travel@6.0.2) (2023-03-15)

**Note:** Version bump only for package @entur/travel

## [6.0.1](https://github.com/entur/design-system/compare/@entur/travel@6.0.0...@entur/travel@6.0.1) (2023-03-13)

**Note:** Version bump only for package @entur/travel

# [6.0.0](https://github.com/entur/design-system/compare/@entur/travel@5.0.30...@entur/travel@6.0.0) (2023-03-07)

### Code Refactoring

- **travel switch:** move travel switch from @entur/form to @entur/travel ([92e5d46](https://github.com/entur/design-system/commits/92e5d46d71ee7614e0b4ae02b5792e47abfae296))

### Features

- **travel components:** add missing transport types and change transport names to match tokens ([ea24598](https://github.com/entur/design-system/commits/ea2459832d39a0d625e2d2419c3b57a4c94d46fe))

### BREAKING CHANGES

- **travel components:** tranpsort types 'scooter', 'bike', 'car' and 'foot' are deprecated and replaced with 'mobility',
  'bicycle', 'taxi' and 'walk'
- **travel switch:** travelSwitch is no longer exported from @entur/form. You need to change the import to @entur/travel
  to continue using travelSwitch

## [5.0.30](https://github.com/entur/design-system/compare/@entur/travel@5.0.29...@entur/travel@5.0.30) (2023-03-03)

**Note:** Version bump only for package @entur/travel

## [5.0.29](https://github.com/entur/design-system/compare/@entur/travel@5.0.25...@entur/travel@5.0.29) (2023-02-17)

**Note:** Version bump only for package @entur/travel

## [5.0.28](https://github.com/entur/design-system/compare/@entur/travel@5.0.25...@entur/travel@5.0.28) (2023-02-15)

**Note:** Version bump only for package @entur/travel

## [5.0.27](https://github.com/entur/design-system/compare/@entur/travel@5.0.25...@entur/travel@5.0.27) (2023-02-15)

**Note:** Version bump only for package @entur/travel

## [5.0.26](https://github.com/entur/design-system/compare/@entur/travel@5.0.25...@entur/travel@5.0.26) (2023-02-09)

**Note:** Version bump only for package @entur/travel

## [5.0.25](https://github.com/entur/design-system/compare/@entur/travel@5.0.24...@entur/travel@5.0.25) (2023-02-02)

**Note:** Version bump only for package @entur/travel

## [5.0.23](https://github.com/entur/design-system/compare/@entur/travel@5.0.22...@entur/travel@5.0.23) (2023-01-19)

**Note:** Version bump only for package @entur/travel

## [5.0.22](https://github.com/entur/design-system/compare/@entur/travel@5.0.19...@entur/travel@5.0.22) (2022-12-09)

**Note:** Version bump only for package @entur/travel

## [5.0.21](https://github.com/entur/design-system/compare/@entur/travel@5.0.20...@entur/travel@5.0.21) (2022-11-24)

**Note:** Version bump only for package @entur/travel

## [5.0.20](https://github.com/entur/design-system/compare/@entur/travel@5.0.19...@entur/travel@5.0.20) (2022-10-31)

**Note:** Version bump only for package @entur/travel

## [5.0.19](https://github.com/entur/design-system/compare/@entur/travel@5.0.18...@entur/travel@5.0.19) (2022-10-31)

**Note:** Version bump only for package @entur/travel

## [5.0.18](https://github.com/entur/design-system/compare/@entur/travel@5.0.17...@entur/travel@5.0.18) (2022-10-31)

**Note:** Version bump only for package @entur/travel

## [5.0.17](https://github.com/entur/design-system/compare/@entur/travel@5.0.16...@entur/travel@5.0.17) (2022-10-20)

**Note:** Version bump only for package @entur/travel

## [5.0.16](https://github.com/entur/design-system/compare/@entur/travel@5.0.15...@entur/travel@5.0.16) (2022-10-20)

**Note:** Version bump only for package @entur/travel

## [5.0.15](https://github.com/entur/design-system/compare/@entur/travel@5.0.14...@entur/travel@5.0.15) (2022-10-12)

**Note:** Version bump only for package @entur/travel

## [5.0.13](https://github.com/entur/design-system/compare/@entur/travel@5.0.12...@entur/travel@5.0.13) (2022-08-31)

**Note:** Version bump only for package @entur/travel

## [5.0.12](https://github.com/entur/design-system/compare/@entur/travel@5.0.11...@entur/travel@5.0.12) (2022-08-24)

**Note:** Version bump only for package @entur/travel

## [5.0.11](https://github.com/entur/design-system/compare/@entur/travel@5.0.10...@entur/travel@5.0.11) (2022-08-09)

**Note:** Version bump only for package @entur/travel

## [5.0.10](https://github.com/entur/design-system/compare/@entur/travel@5.0.9...@entur/travel@5.0.10) (2022-07-05)

### Bug Fixes

- **validation exclamation icon:** fix icon colours for validation exclamation icon in react native ([4e64eb8](https://github.com/entur/design-system/commits/4e64eb86fd1b98731b47ac040ce578e8ee0aa956))

## [5.0.9](https://github.com/entur/design-system/compare/@entur/travel@5.0.8...@entur/travel@5.0.9) (2022-06-24)

**Note:** Version bump only for package @entur/travel

## [5.0.8](https://github.com/entur/design-system/compare/@entur/travel@5.0.7...@entur/travel@5.0.8) (2022-06-02)

**Note:** Version bump only for package @entur/travel

## [5.0.7](https://github.com/entur/design-system/compare/@entur/travel@5.0.6...@entur/travel@5.0.7) (2022-05-13)

**Note:** Version bump only for package @entur/travel

## [5.0.6](https://github.com/entur/design-system/compare/@entur/travel@5.0.5...@entur/travel@5.0.6) (2022-05-04)

### Bug Fixes

- **validation exclamation icon:** fix incorrect exclamation mark color for non-contrast validation ([22deff9](https://github.com/entur/design-system/commits/22deff9cac4f867a26a14ec51197f1c3be13d403))

## [5.0.5](https://github.com/entur/design-system/compare/@entur/travel@5.0.4...@entur/travel@5.0.5) (2022-04-27)

**Note:** Version bump only for package @entur/travel

## [5.0.4](https://github.com/entur/design-system/compare/@entur/travel@5.0.3...@entur/travel@5.0.4) (2022-04-20)

**Note:** Version bump only for package @entur/travel

## [5.0.3](https://github.com/entur/design-system/compare/@entur/travel@5.0.2...@entur/travel@5.0.3) (2022-04-19)

**Note:** Version bump only for package @entur/travel

## [5.0.2](https://github.com/entur/design-system/compare/@entur/travel@5.0.1...@entur/travel@5.0.2) (2022-03-01)

**Note:** Version bump only for package @entur/travel

## [5.0.1](https://github.com/entur/design-system/compare/@entur/travel@5.0.0...@entur/travel@5.0.1) (2022-02-09)

**Note:** Version bump only for package @entur/travel

# [5.0.0](https://github.com/entur/design-system/compare/@entur/travel@4.2.14...@entur/travel@5.0.0) (2022-01-05)

### Bug Fixes

- **travel tag:** fix 'warning' and 'error' alert prop being swapped, and colors in contrast ([0a08fb3](https://github.com/entur/design-system/commits/0a08fb37ec70b0a19cea2fd96a2a5b39295fe5e5))

### Features

- **travel tag:** add label and labelPlacement props ([8f63a0b](https://github.com/entur/design-system/commits/8f63a0bc23c16523fc976a1566ec3c8dec22dd48))
- **travel tag:** add transport icon automatically based on transport prop ([42a191a](https://github.com/entur/design-system/commits/42a191a2962f34696f2cfcb42c943e60c2738f4b))

### BREAKING CHANGES

- **travel tag:** If both an icon and transport prop is provided in previous code, you will now get two icos. Remove
  the child Icon to fix
- **travel tag:** alert prop options 'warning' and 'error' has been swapped and will now display the correct icon

## [4.2.14](https://github.com/entur/design-system/compare/@entur/travel@4.2.13...@entur/travel@4.2.14) (2021-11-17)

**Note:** Version bump only for package @entur/travel

## [4.2.13](https://github.com/entur/design-system/compare/@entur/travel@4.2.12...@entur/travel@4.2.13) (2021-10-18)

### Bug Fixes

- **travel tag:** fix focus styling for close button ([d9ec26e](https://github.com/entur/design-system/commits/d9ec26ea68ba9962a233291eb5e58920efab99b1))

## [4.2.12](https://github.com/entur/design-system/compare/@entur/travel@4.2.11...@entur/travel@4.2.12) (2021-09-23)

**Note:** Version bump only for package @entur/travel

## [4.2.11](https://github.com/entur/design-system/compare/@entur/travel@4.2.10...@entur/travel@4.2.11) (2021-09-13)

**Note:** Version bump only for package @entur/travel

## [4.2.10](https://github.com/entur/design-system/compare/@entur/travel@4.2.9...@entur/travel@4.2.10) (2021-09-07)

### Bug Fixes

- fix lint warnings and improve typings of components ([6ba0455](https://github.com/entur/design-system/commits/6ba045500191242edfd179c7439922dbe140949e))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [4.2.9](https://github.com/entur/design-system/compare/@entur/travel@4.2.8...@entur/travel@4.2.9) (2021-07-16)

**Note:** Version bump only for package @entur/travel

## [4.2.8](https://github.com/entur/design-system/compare/@entur/travel@4.2.7...@entur/travel@4.2.8) (2021-06-25)

### Bug Fixes

- update dependencies ([997708c](https://github.com/entur/design-system/commits/997708c2cd74b42af272e7d26b935f572fc52879))

## [4.2.7](https://github.com/entur/design-system/compare/@entur/travel@4.2.6...@entur/travel@4.2.7) (2021-06-04)

**Note:** Version bump only for package @entur/travel

## [4.2.6](https://github.com/entur/design-system/compare/@entur/travel@4.2.5...@entur/travel@4.2.6) (2021-05-19)

**Note:** Version bump only for package @entur/travel

## [4.2.5](https://github.com/entur/design-system/compare/@entur/travel@4.2.4...@entur/travel@4.2.5) (2021-05-05)

**Note:** Version bump only for package @entur/travel

## [4.2.4](https://github.com/entur/design-system/compare/@entur/travel@4.2.3...@entur/travel@4.2.4) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [4.2.3](https://github.com/entur/design-system/compare/@entur/travel@4.2.2...@entur/travel@4.2.3) (2021-04-09)

**Note:** Version bump only for package @entur/travel

## [4.2.2](https://github.com/entur/design-system/compare/@entur/travel@4.2.1...@entur/travel@4.2.2) (2021-03-02)

**Note:** Version bump only for package @entur/travel

## [4.2.1](https://github.com/entur/design-system/compare/@entur/travel@4.2.0...@entur/travel@4.2.1) (2021-02-17)

**Note:** Version bump only for package @entur/travel

# [4.2.0](https://github.com/entur/design-system/compare/@entur/travel@4.1.10...@entur/travel@4.2.0) (2021-01-29)

### Bug Fixes

- **travelheader:** fixed wrong spacing between from and to labels ([e5c15e5](https://github.com/entur/design-system/commits/e5c15e5e3bd4480943c1220c303110482e530ee8))

### Features

- **travelheader:** added support for inline mode ([f779541](https://github.com/entur/design-system/commits/f7795415c5004f9d4c143d77677684673c641906))

## [4.1.10](https://github.com/entur/design-system/compare/@entur/travel@4.1.9...@entur/travel@4.1.10) (2021-01-20)

**Note:** Version bump only for package @entur/travel

## [4.1.9](https://github.com/entur/design-system/compare/@entur/travel@4.1.8...@entur/travel@4.1.9) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

## [4.1.8](https://github.com/entur/design-system/compare/@entur/travel@4.1.7...@entur/travel@4.1.8) (2021-01-05)

**Note:** Version bump only for package @entur/travel

## [4.1.7](https://github.com/entur/design-system/compare/@entur/travel@4.1.6...@entur/travel@4.1.7) (2020-12-04)

### Bug Fixes

- **travel header:** more inclusive typing for to and from ([35bd772](https://github.com/entur/design-system/commits/35bd772812fe0e8c7a7310ff5191a89de4709a29))

## [4.1.6](https://github.com/entur/design-system/compare/@entur/travel@4.1.5...@entur/travel@4.1.6) (2020-11-05)

**Note:** Version bump only for package @entur/travel

## [4.1.5](https://github.com/entur/design-system/compare/@entur/travel@4.1.4...@entur/travel@4.1.5) (2020-10-23)

**Note:** Version bump only for package @entur/travel

## [4.1.4](https://github.com/entur/design-system/compare/@entur/travel@4.1.3...@entur/travel@4.1.4) (2020-10-16)

**Note:** Version bump only for package @entur/travel

## [4.1.3](https://github.com/entur/design-system/compare/@entur/travel@4.1.2...@entur/travel@4.1.3) (2020-10-09)

**Note:** Version bump only for package @entur/travel

## [4.1.2](https://github.com/entur/design-system/compare/@entur/travel@4.1.1...@entur/travel@4.1.2) (2020-09-25)

**Note:** Version bump only for package @entur/travel

## [4.1.1](https://github.com/entur/design-system/compare/@entur/travel@4.1.0...@entur/travel@4.1.1) (2020-09-14)

**Note:** Version bump only for package @entur/travel

# [4.1.0](https://github.com/entur/design-system/compare/@entur/travel@4.0.12...@entur/travel@4.1.0) (2020-09-02)

### Bug Fixes

- **travel header:** shift font size for new token ([d4602e7](https://github.com/entur/design-system/commits/d4602e7817cadd574a3dfc4895145bfd389f9932))
- **travel leg:** add error message in console if no transport ([e60c74d](https://github.com/entur/design-system/commits/e60c74df18cccc10602387501716ac888a435fdf))
- **travel leg:** remove strict error if undefined transport ([b00a11c](https://github.com/entur/design-system/commits/b00a11c14d479337f0cdb1c5022b87f9ed6fef29))
- **travel tag:** make transport prop optional ([64b7140](https://github.com/entur/design-system/commits/64b71409fa5ab9fc496a54430d81ebf4428e1e03))
- **travel tag:** shift font size for new token ([0ecfd78](https://github.com/entur/design-system/commits/0ecfd78dfb25cba3a924dd88186885722e1c830d))

### Features

- **travel tag:** add transport prop for travel tag ([3b32a13](https://github.com/entur/design-system/commits/3b32a130f4bb91cbef05385b7c1d11b9aa8b8575))

## [4.0.12](https://github.com/entur/design-system/compare/@entur/travel@4.0.11...@entur/travel@4.0.12) (2020-08-26)

**Note:** Version bump only for package @entur/travel

## [4.0.11](https://github.com/entur/design-system/compare/@entur/travel@4.0.10...@entur/travel@4.0.11) (2020-08-19)

**Note:** Version bump only for package @entur/travel

## [4.0.10](https://github.com/entur/design-system/compare/@entur/travel@4.0.9...@entur/travel@4.0.10) (2020-08-11)

### Bug Fixes

- **travelleg:** support for for TravelLeg view of transport=car ([e9edda4](https://github.com/entur/design-system/commits/e9edda49a875a9aace13ad8d5596deb34fe80e2e))

## [4.0.9](https://github.com/entur/design-system/compare/@entur/travel@4.0.8...@entur/travel@4.0.9) (2020-07-24)

**Note:** Version bump only for package @entur/travel

## [4.0.8](https://github.com/entur/design-system/compare/@entur/travel@4.0.7...@entur/travel@4.0.8) (2020-07-22)

**Note:** Version bump only for package @entur/travel

## [4.0.7](https://github.com/entur/design-system/compare/@entur/travel@4.0.6...@entur/travel@4.0.7) (2020-07-16)

**Note:** Version bump only for package @entur/travel

## [4.0.6](https://github.com/entur/design-system/compare/@entur/travel@4.0.5...@entur/travel@4.0.6) (2020-07-13)

**Note:** Version bump only for package @entur/travel

## [4.0.5](https://github.com/entur/design-system/compare/@entur/travel@4.0.4...@entur/travel@4.0.5) (2020-07-09)

**Note:** Version bump only for package @entur/travel

## [4.0.4](https://github.com/entur/design-system/compare/@entur/travel@4.0.3...@entur/travel@4.0.4) (2020-07-03)

**Note:** Version bump only for package @entur/travel

## [4.0.3](https://github.com/entur/design-system/compare/@entur/travel@4.0.2...@entur/travel@4.0.3) (2020-06-17)

**Note:** Version bump only for package @entur/travel

## [4.0.2](https://github.com/entur/design-system/compare/@entur/travel@4.0.1...@entur/travel@4.0.2) (2020-05-27)

**Note:** Version bump only for package @entur/travel

## [4.0.1](https://github.com/entur/design-system/compare/@entur/travel@4.0.0...@entur/travel@4.0.1) (2020-05-26)

**Note:** Version bump only for package @entur/travel

# [4.0.0](https://github.com/entur/design-system/compare/@entur/travel@3.0.0...@entur/travel@4.0.0) (2020-05-20)

### Code Refactoring

- **travelleg:** update plane to air ([a297451](https://github.com/entur/design-system/commits/a29745104ee8f4a8285659ecba2e864bf21a25c7))

### BREAKING CHANGES

- **travelleg:** plane -> air to follow the netex standard

# [3.0.0](https://github.com/entur/design-system/compare/@entur/travel@2.0.2...@entur/travel@3.0.0) (2020-04-27)

### Code Refactoring

- **travelleg:** follow the netex standard ([1424edc](https://github.com/entur/design-system/commits/1424edc181d2b8519ffafc5c13f4a1640c4b4a9b))

### BREAKING CHANGES

- **travelleg:** transport options in travelleg: train, ferry and walk renamed to rail, water and foot to follow the
  netex standard

## [2.0.2](https://github.com/entur/design-system/compare/@entur/travel@2.0.1...@entur/travel@2.0.2) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [2.0.1](https://github.com/entur/design-system/compare/@entur/travel@2.0.0...@entur/travel@2.0.1) (2020-04-08)

**Note:** Version bump only for package @entur/travel

# [2.0.0](https://github.com/entur/design-system/compare/@entur/travel@0.3.11...@entur/travel@2.0.0) (2020-03-25)

### Bug Fixes

- adjust spacing in traveltag ([d844ec1](https://github.com/entur/design-system/commits/d844ec1eb3fc2c8f95a94382d998402bd43bb9e5))
- improve contrast support for traveltag ([5178e0e](https://github.com/entur/design-system/commits/5178e0e3735dcd879a4a9af0485e154e5287813b))

### Features

- add alert prop for traveltag ([6b8925c](https://github.com/entur/design-system/commits/6b8925ce693a58db64b943099ffbd47e0b8a42ad))

### BREAKING CHANGES

- traveltags no longer need the inline prop on icons

# [1.0.0](https://github.com/entur/design-system/compare/@entur/travel@0.3.11...@entur/travel@1.0.0) (2020-03-25)

### Bug Fixes

- adjust spacing in traveltag ([d844ec1](https://github.com/entur/design-system/commits/d844ec1eb3fc2c8f95a94382d998402bd43bb9e5))
- improve contrast support for traveltag ([5178e0e](https://github.com/entur/design-system/commits/5178e0e3735dcd879a4a9af0485e154e5287813b))

### Features

- add alert prop for traveltag ([6b8925c](https://github.com/entur/design-system/commits/6b8925ce693a58db64b943099ffbd47e0b8a42ad))

### BREAKING CHANGES

- traveltags no longer need the inline prop on icons

## [0.3.11](https://github.com/entur/design-system/compare/@entur/travel@0.3.10...@entur/travel@0.3.11) (2020-03-20)

**Note:** Version bump only for package @entur/travel

## [0.3.10](https://github.com/entur/design-system/compare/@entur/travel@0.3.9...@entur/travel@0.3.10) (2020-03-18)

**Note:** Version bump only for package @entur/travel

## [0.3.9](https://github.com/entur/design-system/compare/@entur/travel@0.3.8...@entur/travel@0.3.9) (2020-03-05)

**Note:** Version bump only for package @entur/travel

## [0.3.8](https://github.com/entur/design-system/compare/@entur/travel@0.3.7...@entur/travel@0.3.8) (2020-02-26)

**Note:** Version bump only for package @entur/travel

## [0.3.7](https://github.com/entur/design-system/compare/@entur/travel@0.3.6...@entur/travel@0.3.7) (2020-02-20)

**Note:** Version bump only for package @entur/travel

## [0.3.6](https://github.com/entur/design-system/compare/@entur/travel@0.3.5...@entur/travel@0.3.6) (2020-02-14)

**Note:** Version bump only for package @entur/travel

## [0.3.5](https://github.com/entur/design-system/compare/@entur/travel@0.3.4...@entur/travel@0.3.5) (2020-02-12)

### Bug Fixes

- fix missing type for spreading of props ([0e5beba](https://github.com/entur/design-system/commits/0e5beba82ea7dde39915cd626e665aa6c15dafbf))

## [0.3.4](https://github.com/entur/design-system/compare/@entur/travel@0.3.3...@entur/travel@0.3.4) (2020-02-10)

**Note:** Version bump only for package @entur/travel

## [0.3.3](https://github.com/entur/design-system/compare/@entur/travel@0.3.2...@entur/travel@0.3.3) (2020-02-05)

**Note:** Version bump only for package @entur/travel

## [0.3.2](https://github.com/entur/design-system/compare/@entur/travel@0.3.1...@entur/travel@0.3.2) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.3.1](https://github.com/entur/design-system/compare/@entur/travel@0.3.0...@entur/travel@0.3.1) (2020-01-28)

**Note:** Version bump only for package @entur/travel

# [0.3.0](https://github.com/entur/design-system/compare/@entur/travel@0.2.2...@entur/travel@0.3.0) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))
- adding walk transport and fix contrast detection ([05e5e9f](https://github.com/entur/design-system/commits/05e5e9f10d4d562118f94593b773f624b077201e))
- fix styling for legline and legbone ([85489f3](https://github.com/entur/design-system/commits/85489f35a3995d308791453c7dd5b1a4862b4082))

### Features

- add new components legbone and legline ([01e7592](https://github.com/entur/design-system/commits/01e75923e98d70f4ec86bd73718b9dc8bc72644f))
- add travelleg component ([54e5504](https://github.com/entur/design-system/commits/54e55040bae2b21a22d2e9b9952ed140b9409e5b))

## [0.2.2](https://github.com/entur/design-system/compare/@entur/travel@0.2.1...@entur/travel@0.2.2) (2020-01-14)

### Bug Fixes

- fix regressions due to merge conflict ([d14529c](https://github.com/entur/design-system/commits/d14529c21d3cd3d7592960e2f0b4efbba650a6ad))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/travel@0.2.0...@entur/travel@0.2.1) (2020-01-13)

**Note:** Version bump only for package @entur/travel

# 0.2.0 (2020-01-10)

### Bug Fixes

- add documentation about travelheader props ([18715d4](https://github.com/entur/design-system/commits/18715d48e639049c42fbcec26fb990dd7f3bcde2))
- add font weight and refactor styles alphabetically ([ed6fcc6](https://github.com/entur/design-system/commits/ed6fcc6dd01c950e0528849d57fa6c5043857b65))
- adding travel package ([c3f04ac](https://github.com/entur/design-system/commits/c3f04ac89e4c45dd03418c07277462f663bd27c7))
- correct color for close-icon in contrast ([f7e2595](https://github.com/entur/design-system/commits/f7e2595829fd73fdbe4c3ab20a0a1eedd1258a5a))

### Features

- add travelheader component ([b7b9366](https://github.com/entur/design-system/commits/b7b93668ffd447acc7ed7b4cfe7f5609dc54e827))
- add traveltag component ([016787e](https://github.com/entur/design-system/commits/016787ebf20018fe79606f11efc05c88050f49be))
