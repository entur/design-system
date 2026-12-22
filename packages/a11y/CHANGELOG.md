# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.4.4](https://github.com/entur/design-system/compare/@entur/a11y@0.4.3...@entur/a11y@0.4.4) (2026-12-22)

### Entur Dependency Updates

- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [0.4.3](https://github.com/entur/design-system/compare/@entur/a11y@0.4.2...@entur/a11y@0.4.3) (2026-11-27)

### Bug Fixes

- **a11y/visually hidden:** keep the content hidden when you pass className ([e27afba](https://github.com/entur/design-system/commit/e27afba1246051bad49c5fc2a0f1b2b2ecfeee10)) ([#567](https://github.com/entur/design-system/pull/567))

  A `className` used to replace `eds-visually-hidden`, which made the content visible. It is now added next to it.

## [0.4.2](https://github.com/entur/design-system/compare/@entur/a11y@0.4.1...@entur/a11y@0.4.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/a11y@0.4.0...@entur/a11y@0.4.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/a11y@0.3.5...@entur/a11y@0.4.0) (2026-10-28)

### Features

- **a11y:** add a stylesheet without base tokens ([56ceb26](https://github.com/entur/design-system/commit/56ceb26eb50e4cfaf6a7a7d96e3397bb01f6d3a2)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/a11y/styles/no-base-tokens instead of @entur/a11y/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [0.3.5](https://github.com/entur/design-system/compare/@entur/a11y@0.3.4...@entur/a11y@0.3.5) (2026-09-16)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [0.3.4](https://github.com/entur/design-system/compare/@entur/a11y@0.3.3...@entur/a11y@0.3.4) (2026-09-08)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [0.3.3](https://github.com/entur/design-system/compare/@entur/a11y@0.3.2...@entur/a11y@0.3.3) (2026-08-28)

### Entur Dependency Updates

- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))

## [0.3.2](https://github.com/entur/design-system/compare/@entur/a11y@0.3.1...@entur/a11y@0.3.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [0.3.1](https://github.com/entur/design-system/compare/@entur/a11y@0.3.0...@entur/a11y@0.3.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/a11y@0.2.113...@entur/a11y@0.3.0) (2026-07-30)

### Bug Fixes

- **a11y:** remove React.FC in favor of typed function parameters ([7bf10f3](https://github.com/entur/design-system/commit/7bf10f3beb68b00477aa996c3a78adda6c314058)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **a11y:** add exports field for ESM-compatible module resolution ([2beb2f5](https://github.com/entur/design-system/commit/2beb2f56ba2b428f96b66d3a4140055d1a5f683d)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **a11y:** require React 18 as minimum peer dependency ([0596eba](https://github.com/entur/design-system/commit/0596eba5e95b376216bbbcf6c8981337b8e7785c)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **a11y:** undocumented deep imports into dist/ may break.
- **a11y:** require React 18 as minimum peer dependency

## [0.2.113](https://github.com/entur/design-system/compare/@entur/a11y@0.2.112...@entur/a11y@0.2.113) (2026-07-03)

### Entur Dependency Updates

- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [0.2.112](https://github.com/entur/design-system/compare/@entur/a11y@0.2.111...@entur/a11y@0.2.112) (2026-06-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [0.2.111](https://github.com/entur/design-system/compare/@entur/a11y@0.2.109...@entur/a11y@0.2.111) (2026-06-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [0.2.110](https://github.com/entur/design-system/compare/@entur/a11y@0.2.109...@entur/a11y@0.2.110) (2026-05-13)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [0.2.108](https://github.com/entur/design-system/compare/@entur/a11y@0.2.107...@entur/a11y@0.2.108) (2026-03-16)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [0.2.107](https://github.com/entur/design-system/compare/@entur/a11y@0.2.106...@entur/a11y@0.2.107) (2026-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))

## [0.2.106](https://github.com/entur/design-system/compare/@entur/a11y@0.2.105...@entur/a11y@0.2.106) (2026-01-28)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [0.2.105](https://github.com/entur/design-system/compare/@entur/a11y@0.2.104...@entur/a11y@0.2.105) (2026-01-23)

### Entur Dependency Updates

- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.2.103](https://github.com/entur/design-system/compare/@entur/a11y@0.2.102...@entur/a11y@0.2.103) (2025-12-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.20.0` → `^3.21.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3210-2025-12-05))
- **@entur/utils:** `^0.12.5` → `^0.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0130-2025-12-05))

## [0.2.102](https://github.com/entur/design-system/compare/@entur/a11y@0.2.101...@entur/a11y@0.2.102) (2025-09-30)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.2` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.2.100](https://github.com/entur/design-system/compare/@entur/a11y@0.2.99...@entur/a11y@0.2.100) (2025-08-29)

### Bug Fixes

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.2.99](https://github.com/entur/design-system/compare/@entur/a11y@0.2.98...@entur/a11y@0.2.99) (2025-05-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [0.2.98](https://github.com/entur/design-system/compare/@entur/a11y@0.2.97...@entur/a11y@0.2.98) (2025-03-24)

### Entur Dependency Updates

- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [0.2.97](https://github.com/entur/design-system/compare/@entur/a11y@0.2.96...@entur/a11y@0.2.97) (2025-03-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [0.2.96](https://github.com/entur/design-system/compare/@entur/a11y@0.2.95...@entur/a11y@0.2.96) (2025-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

## [0.2.95](https://github.com/entur/design-system/compare/@entur/a11y@0.2.94...@entur/a11y@0.2.95) (2025-01-15)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [0.2.94](https://github.com/entur/design-system/compare/@entur/a11y@0.2.94-RC.0...@entur/a11y@0.2.94) (2025-01-14)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [0.2.94-RC.0](https://github.com/entur/design-system/compare/@entur/a11y@0.2.93...@entur/a11y@0.2.94-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [0.2.93](https://github.com/entur/design-system/compare/@entur/a11y@0.2.92...@entur/a11y@0.2.93) (2024-11-12)

**Note:** Version bump only for package @entur/a11y

## [0.2.92](https://github.com/entur/design-system/compare/@entur/a11y@0.2.91...@entur/a11y@0.2.92) (2024-10-23)

**Note:** Version bump only for package @entur/a11y

## [0.2.91](https://github.com/entur/design-system/compare/@entur/a11y@0.2.90...@entur/a11y@0.2.91) (2024-10-03)

**Note:** Version bump only for package @entur/a11y

## [0.2.90](https://github.com/entur/design-system/compare/@entur/a11y@0.2.89...@entur/a11y@0.2.90) (2024-09-10)

**Note:** Version bump only for package @entur/a11y

## [0.2.89](https://github.com/entur/design-system/compare/@entur/a11y@0.2.88...@entur/a11y@0.2.89) (2024-08-28)

**Note:** Version bump only for package @entur/a11y

## [0.2.88](https://github.com/entur/design-system/compare/@entur/a11y@0.2.87...@entur/a11y@0.2.88) (2024-08-12)

**Note:** Version bump only for package @entur/a11y

## [0.2.87](https://github.com/entur/design-system/compare/@entur/a11y@0.2.86...@entur/a11y@0.2.87) (2024-07-11)

**Note:** Version bump only for package @entur/a11y

## [0.2.86](https://github.com/entur/design-system/compare/@entur/a11y@0.2.85...@entur/a11y@0.2.86) (2024-06-11)

**Note:** Version bump only for package @entur/a11y

## [0.2.85](https://github.com/entur/design-system/compare/@entur/a11y@0.2.84...@entur/a11y@0.2.85) (2024-05-07)

**Note:** Version bump only for package @entur/a11y

## [0.2.84](https://github.com/entur/design-system/compare/@entur/a11y@0.2.83...@entur/a11y@0.2.84) (2024-04-22)

**Note:** Version bump only for package @entur/a11y

## [0.2.83](https://github.com/entur/design-system/compare/@entur/a11y@0.2.82...@entur/a11y@0.2.83) (2024-04-18)

**Note:** Version bump only for package @entur/a11y

## [0.2.82](https://github.com/entur/design-system/compare/@entur/a11y@0.2.81...@entur/a11y@0.2.82) (2024-04-18)

**Note:** Version bump only for package @entur/a11y

## [0.2.81](https://github.com/entur/design-system/compare/@entur/a11y@0.2.80...@entur/a11y@0.2.81) (2024-04-12)

**Note:** Version bump only for package @entur/a11y

## [0.2.80](https://github.com/entur/design-system/compare/@entur/a11y@0.2.79...@entur/a11y@0.2.80) (2024-04-11)

**Note:** Version bump only for package @entur/a11y

## [0.2.79](https://github.com/entur/design-system/compare/@entur/a11y@0.2.78...@entur/a11y@0.2.79) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [0.2.78](https://github.com/entur/design-system/compare/@entur/a11y@0.2.77...@entur/a11y@0.2.78) (2024-03-27)

**Note:** Version bump only for package @entur/a11y

## [0.2.77](https://github.com/entur/design-system/compare/@entur/a11y@0.2.76...@entur/a11y@0.2.77) (2024-03-21)

**Note:** Version bump only for package @entur/a11y

## [0.2.76](https://github.com/entur/design-system/compare/@entur/a11y@0.2.75...@entur/a11y@0.2.76) (2024-03-06)

**Note:** Version bump only for package @entur/a11y

## [0.2.75](https://github.com/entur/design-system/compare/@entur/a11y@0.2.74...@entur/a11y@0.2.75) (2024-01-24)

**Note:** Version bump only for package @entur/a11y

## [0.2.74](https://github.com/entur/design-system/compare/@entur/a11y@0.2.73...@entur/a11y@0.2.74) (2023-12-22)

**Note:** Version bump only for package @entur/a11y

## [0.2.73](https://github.com/entur/design-system/compare/@entur/a11y@0.2.72...@entur/a11y@0.2.73) (2023-12-18)

**Note:** Version bump only for package @entur/a11y

## [0.2.71](https://github.com/entur/design-system/compare/@entur/a11y@0.2.70...@entur/a11y@0.2.71) (2023-10-23)

**Note:** Version bump only for package @entur/a11y

## [0.2.70](https://github.com/entur/design-system/compare/@entur/a11y@0.2.69...@entur/a11y@0.2.70) (2023-09-08)

**Note:** Version bump only for package @entur/a11y

## [0.2.69](https://github.com/entur/design-system/compare/@entur/a11y@0.2.68...@entur/a11y@0.2.69) (2023-08-28)

**Note:** Version bump only for package @entur/a11y

## [0.2.68](https://github.com/entur/design-system/compare/@entur/a11y@0.2.67...@entur/a11y@0.2.68) (2023-07-19)

**Note:** Version bump only for package @entur/a11y

## [0.2.67](https://github.com/entur/design-system/compare/@entur/a11y@0.2.66...@entur/a11y@0.2.67) (2023-07-19)

**Note:** Version bump only for package @entur/a11y

## [0.2.66](https://github.com/entur/design-system/compare/@entur/a11y@0.2.65...@entur/a11y@0.2.66) (2023-07-18)

**Note:** Version bump only for package @entur/a11y

## [0.2.65](https://github.com/entur/design-system/compare/@entur/a11y@0.2.64...@entur/a11y@0.2.65) (2023-04-21)

**Note:** Version bump only for package @entur/a11y

## [0.2.64](https://github.com/entur/design-system/compare/@entur/a11y@0.2.61...@entur/a11y@0.2.64) (2023-04-13)

**Note:** Version bump only for package @entur/a11y

## [0.2.63](https://github.com/entur/design-system/compare/@entur/a11y@0.2.61...@entur/a11y@0.2.63) (2023-04-05)

**Note:** Version bump only for package @entur/a11y

## [0.2.62](https://github.com/entur/design-system/compare/@entur/a11y@0.2.61...@entur/a11y@0.2.62) (2023-04-04)

**Note:** Version bump only for package @entur/a11y

## [0.2.61](https://github.com/entur/design-system/compare/@entur/a11y@0.2.60...@entur/a11y@0.2.61) (2023-03-27)

**Note:** Version bump only for package @entur/a11y

## [0.2.60](https://github.com/entur/design-system/compare/@entur/a11y@0.2.59...@entur/a11y@0.2.60) (2023-03-13)

**Note:** Version bump only for package @entur/a11y

## [0.2.59](https://github.com/entur/design-system/compare/@entur/a11y@0.2.55...@entur/a11y@0.2.59) (2023-02-17)

**Note:** Version bump only for package @entur/a11y

## [0.2.58](https://github.com/entur/design-system/compare/@entur/a11y@0.2.55...@entur/a11y@0.2.58) (2023-02-15)

**Note:** Version bump only for package @entur/a11y

## [0.2.57](https://github.com/entur/design-system/compare/@entur/a11y@0.2.55...@entur/a11y@0.2.57) (2023-02-15)

**Note:** Version bump only for package @entur/a11y

## [0.2.56](https://github.com/entur/design-system/compare/@entur/a11y@0.2.55...@entur/a11y@0.2.56) (2023-02-09)

**Note:** Version bump only for package @entur/a11y

## [0.2.55](https://github.com/entur/design-system/compare/@entur/a11y@0.2.54...@entur/a11y@0.2.55) (2023-02-02)

**Note:** Version bump only for package @entur/a11y

## [0.2.53](https://github.com/entur/design-system/compare/@entur/a11y@0.2.52...@entur/a11y@0.2.53) (2023-01-19)

**Note:** Version bump only for package @entur/a11y

## [0.2.52](https://github.com/entur/design-system/compare/@entur/a11y@0.2.49...@entur/a11y@0.2.52) (2022-12-09)

**Note:** Version bump only for package @entur/a11y

## [0.2.51](https://github.com/entur/design-system/compare/@entur/a11y@0.2.50...@entur/a11y@0.2.51) (2022-11-24)

**Note:** Version bump only for package @entur/a11y

## [0.2.50](https://github.com/entur/design-system/compare/@entur/a11y@0.2.49...@entur/a11y@0.2.50) (2022-10-31)

**Note:** Version bump only for package @entur/a11y

## [0.2.48](https://github.com/entur/design-system/compare/@entur/a11y@0.2.47...@entur/a11y@0.2.48) (2022-08-31)

**Note:** Version bump only for package @entur/a11y

## [0.2.47](https://github.com/entur/design-system/compare/@entur/a11y@0.2.46...@entur/a11y@0.2.47) (2022-08-24)

**Note:** Version bump only for package @entur/a11y

## [0.2.46](https://github.com/entur/design-system/compare/@entur/a11y@0.2.45...@entur/a11y@0.2.46) (2022-08-09)

**Note:** Version bump only for package @entur/a11y

## [0.2.45](https://github.com/entur/design-system/compare/@entur/a11y@0.2.44...@entur/a11y@0.2.45) (2022-06-02)

**Note:** Version bump only for package @entur/a11y

## [0.2.44](https://github.com/entur/design-system/compare/@entur/a11y@0.2.43...@entur/a11y@0.2.44) (2022-05-13)

**Note:** Version bump only for package @entur/a11y

## [0.2.43](https://github.com/entur/design-system/compare/@entur/a11y@0.2.42...@entur/a11y@0.2.43) (2022-04-27)

**Note:** Version bump only for package @entur/a11y

## [0.2.42](https://github.com/entur/design-system/compare/@entur/a11y@0.2.41...@entur/a11y@0.2.42) (2022-02-09)

**Note:** Version bump only for package @entur/a11y

## [0.2.41](https://github.com/entur/design-system/compare/@entur/a11y@0.2.40...@entur/a11y@0.2.41) (2021-11-17)

**Note:** Version bump only for package @entur/a11y

## [0.2.40](https://github.com/entur/design-system/compare/@entur/a11y@0.2.39...@entur/a11y@0.2.40) (2021-09-23)

**Note:** Version bump only for package @entur/a11y

## [0.2.39](https://github.com/entur/design-system/compare/@entur/a11y@0.2.38...@entur/a11y@0.2.39) (2021-09-07)

### Bug Fixes

- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [0.2.38](https://github.com/entur/design-system/compare/@entur/a11y@0.2.37...@entur/a11y@0.2.38) (2021-06-25)

**Note:** Version bump only for package @entur/a11y

## [0.2.37](https://github.com/entur/design-system/compare/@entur/a11y@0.2.36...@entur/a11y@0.2.37) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))
- **skiptocontent:** increase z index ([fc40d22](https://github.com/entur/design-system/commits/fc40d228cd4a303bffc2a176cfc75d2dde6c4f21))

## [0.2.36](https://github.com/entur/design-system/compare/@entur/a11y@0.2.35...@entur/a11y@0.2.36) (2021-03-02)

**Note:** Version bump only for package @entur/a11y

## [0.2.35](https://github.com/entur/design-system/compare/@entur/a11y@0.2.34...@entur/a11y@0.2.35) (2021-02-17)

**Note:** Version bump only for package @entur/a11y

## [0.2.34](https://github.com/entur/design-system/compare/@entur/a11y@0.2.33...@entur/a11y@0.2.34) (2021-01-20)

**Note:** Version bump only for package @entur/a11y

## [0.2.33](https://github.com/entur/design-system/compare/@entur/a11y@0.2.32...@entur/a11y@0.2.33) (2021-01-13)

**Note:** Version bump only for package @entur/a11y

## [0.2.32](https://github.com/entur/design-system/compare/@entur/a11y@0.2.31...@entur/a11y@0.2.32) (2021-01-05)

**Note:** Version bump only for package @entur/a11y

## [0.2.31](https://github.com/entur/design-system/compare/@entur/a11y@0.2.30...@entur/a11y@0.2.31) (2020-12-04)

**Note:** Version bump only for package @entur/a11y

## [0.2.30](https://github.com/entur/design-system/compare/@entur/a11y@0.2.29...@entur/a11y@0.2.30) (2020-10-23)

**Note:** Version bump only for package @entur/a11y

## [0.2.29](https://github.com/entur/design-system/compare/@entur/a11y@0.2.28...@entur/a11y@0.2.29) (2020-10-09)

**Note:** Version bump only for package @entur/a11y

## [0.2.28](https://github.com/entur/design-system/compare/@entur/a11y@0.2.27...@entur/a11y@0.2.28) (2020-09-14)

**Note:** Version bump only for package @entur/a11y

## [0.2.27](https://github.com/entur/design-system/compare/@entur/a11y@0.2.26...@entur/a11y@0.2.27) (2020-09-02)

**Note:** Version bump only for package @entur/a11y

## [0.2.26](https://github.com/entur/design-system/compare/@entur/a11y@0.2.25...@entur/a11y@0.2.26) (2020-08-19)

**Note:** Version bump only for package @entur/a11y

## [0.2.25](https://github.com/entur/design-system/compare/@entur/a11y@0.2.24...@entur/a11y@0.2.25) (2020-08-11)

**Note:** Version bump only for package @entur/a11y

## [0.2.24](https://github.com/entur/design-system/compare/@entur/a11y@0.2.23...@entur/a11y@0.2.24) (2020-07-03)

**Note:** Version bump only for package @entur/a11y

## [0.2.23](https://github.com/entur/design-system/compare/@entur/a11y@0.2.22...@entur/a11y@0.2.23) (2020-06-17)

**Note:** Version bump only for package @entur/a11y

## [0.2.22](https://github.com/entur/design-system/compare/@entur/a11y@0.2.21...@entur/a11y@0.2.22) (2020-05-27)

**Note:** Version bump only for package @entur/a11y

## [0.2.21](https://github.com/entur/design-system/compare/@entur/a11y@0.2.20...@entur/a11y@0.2.21) (2020-05-26)

**Note:** Version bump only for package @entur/a11y

## [0.2.20](https://github.com/entur/design-system/compare/@entur/a11y@0.2.19...@entur/a11y@0.2.20) (2020-05-20)

**Note:** Version bump only for package @entur/a11y

## [0.2.19](https://github.com/entur/design-system/compare/@entur/a11y@0.2.18...@entur/a11y@0.2.19) (2020-04-27)

**Note:** Version bump only for package @entur/a11y

## [0.2.18](https://github.com/entur/design-system/compare/@entur/a11y@0.2.17...@entur/a11y@0.2.18) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [0.2.17](https://github.com/entur/design-system/compare/@entur/a11y@0.2.16...@entur/a11y@0.2.17) (2020-03-20)

**Note:** Version bump only for package @entur/a11y

## [0.2.16](https://github.com/entur/design-system/compare/@entur/a11y@0.2.15...@entur/a11y@0.2.16) (2020-03-18)

**Note:** Version bump only for package @entur/a11y

## [0.2.15](https://github.com/entur/design-system/compare/@entur/a11y@0.2.14...@entur/a11y@0.2.15) (2020-02-20)

**Note:** Version bump only for package @entur/a11y

## [0.2.14](https://github.com/entur/design-system/compare/@entur/a11y@0.2.13...@entur/a11y@0.2.14) (2020-02-14)

**Note:** Version bump only for package @entur/a11y

## [0.2.13](https://github.com/entur/design-system/compare/@entur/a11y@0.2.12...@entur/a11y@0.2.13) (2020-02-10)

**Note:** Version bump only for package @entur/a11y

## [0.2.12](https://github.com/entur/design-system/compare/@entur/a11y@0.2.11...@entur/a11y@0.2.12) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.2.11](https://github.com/entur/design-system/compare/@entur/a11y@0.2.10...@entur/a11y@0.2.11) (2020-01-28)

**Note:** Version bump only for package @entur/a11y

## [0.2.10](https://github.com/entur/design-system/compare/@entur/a11y@0.2.9...@entur/a11y@0.2.10) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [0.2.9](https://github.com/entur/design-system/compare/@entur/a11y@0.2.8...@entur/a11y@0.2.9) (2020-01-20)

**Note:** Version bump only for package @entur/a11y

## [0.2.8](https://github.com/entur/design-system/compare/@entur/a11y@0.2.7...@entur/a11y@0.2.8) (2020-01-14)

**Note:** Version bump only for package @entur/a11y

## [0.2.7](https://github.com/entur/design-system/compare/@entur/a11y@0.2.6...@entur/a11y@0.2.7) (2020-01-13)

**Note:** Version bump only for package @entur/a11y

## [0.2.6](https://github.com/entur/design-system/compare/@entur/a11y@0.2.5...@entur/a11y@0.2.6) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [0.2.5](https://github.com/entur/design-system/compare/@entur/a11y@0.2.4...@entur/a11y@0.2.5) (2020-01-06)

**Note:** Version bump only for package @entur/a11y

## [0.2.4](https://github.com/entur/design-system/compare/@entur/a11y@0.2.3...@entur/a11y@0.2.4) (2019-12-17)

### Bug Fixes

- **VisuallyHidden:** make as prop optional ([d272e4d](https://github.com/entur/design-system/commits/d272e4d32bcf954f164e99c5b90aa5aabf98c365))

## [0.2.3](https://github.com/entur/design-system/compare/@entur/a11y@0.2.2...@entur/a11y@0.2.3) (2019-12-10)

### Bug Fixes

- **SkipToContent:** make sure the SkipToContent line is hidden on all screens ([c5a87db](https://github.com/entur/design-system/commits/c5a87dbf0bb35d8d86503abe9624db97a9060a41))

## [0.2.2](https://github.com/entur/design-system/compare/@entur/a11y@0.2.1...@entur/a11y@0.2.2) (2019-12-10)

### Bug Fixes

- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))
- improving visuallyhidden by spreading props ([fb6ef99](https://github.com/entur/design-system/commits/fb6ef995457a3921156114569ed4cac545566d58))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/a11y@0.2.0...@entur/a11y@0.2.1) (2019-11-29)

**Note:** Version bump only for package @entur/a11y

# 0.2.0 (2019-11-22)

### Bug Fixes

- **SkipToContent:** make sure the SkipToContent doesn't show up when using the modal ([c227e2a](https://github.com/entur/design-system/commits/c227e2a8224f2c8b12513fc17ca931c9c3596453))

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))
- add new package @entur/a11y ([9f54a30](https://github.com/entur/design-system/commits/9f54a3030cc133fa4968cd654b062a29cd411309))
