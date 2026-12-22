# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.5.4](https://github.com/entur/design-system/compare/@entur/grid@0.5.3...@entur/grid@0.5.4) (2026-12-22)

### Entur Dependency Updates

- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [0.5.3](https://github.com/entur/design-system/compare/@entur/grid@0.5.2...@entur/grid@0.5.3) (2026-11-27)

### Entur Dependency Updates

- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

## [0.5.2](https://github.com/entur/design-system/compare/@entur/grid@0.5.1...@entur/grid@0.5.2) (2026-11-11)

### Bug Fixes

- **grid:** keep component types working with React 19 types ([0e3275e](https://github.com/entur/design-system/commit/0e3275e3bd1f0113930229abdffd4f2dc9ce6dee)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

## [0.5.1](https://github.com/entur/design-system/compare/@entur/grid@0.5.0...@entur/grid@0.5.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [0.5.0](https://github.com/entur/design-system/compare/@entur/grid@0.4.5...@entur/grid@0.5.0) (2026-10-28)

### Features

- **grid:** add a stylesheet without base tokens ([ad8bed8](https://github.com/entur/design-system/commit/ad8bed852daa6bd014f7b7562b779fbe37d6fc2b)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/grid/styles/no-base-tokens instead of @entur/grid/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [0.4.5](https://github.com/entur/design-system/compare/@entur/grid@0.4.4...@entur/grid@0.4.5) (2026-09-16)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [0.4.4](https://github.com/entur/design-system/compare/@entur/grid@0.4.3...@entur/grid@0.4.4) (2026-09-08)

### Entur Dependency Updates

- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [0.4.3](https://github.com/entur/design-system/compare/@entur/grid@0.4.2...@entur/grid@0.4.3) (2026-08-28)

### Entur Dependency Updates

- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))

## [0.4.2](https://github.com/entur/design-system/compare/@entur/grid@0.4.1...@entur/grid@0.4.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/grid@0.4.0...@entur/grid@0.4.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/grid@0.3.79...@entur/grid@0.4.0) (2026-07-30)

### Features

- **grid:** add exports field for ESM-compatible module resolution ([cfa4b6f](https://github.com/entur/design-system/commit/cfa4b6fe6eb0043fe5f4316935598544dcba2767)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **grid:** require React 18 as minimum peer dependency ([a516a71](https://github.com/entur/design-system/commit/a516a7156eca267cb7ad09ea57d4e2f949332013)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **grid:** undocumented deep imports into dist/ may break.
- **grid:** require React 18 as minimum peer dependency

## [0.3.79](https://github.com/entur/design-system/compare/@entur/grid@0.3.78...@entur/grid@0.3.79) (2026-07-03)

### Entur Dependency Updates

- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [0.3.78](https://github.com/entur/design-system/compare/@entur/grid@0.3.77...@entur/grid@0.3.78) (2026-06-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))

## [0.3.77](https://github.com/entur/design-system/compare/@entur/grid@0.3.75...@entur/grid@0.3.77) (2026-06-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [0.3.76](https://github.com/entur/design-system/compare/@entur/grid@0.3.75...@entur/grid@0.3.76) (2026-05-13)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [0.3.74](https://github.com/entur/design-system/compare/@entur/grid@0.3.73...@entur/grid@0.3.74) (2026-03-16)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [0.3.73](https://github.com/entur/design-system/compare/@entur/grid@0.3.72...@entur/grid@0.3.73) (2026-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))

## [0.3.72](https://github.com/entur/design-system/compare/@entur/grid@0.3.71...@entur/grid@0.3.72) (2026-01-28)

### Entur Dependency Updates

- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))

## [0.3.71](https://github.com/entur/design-system/compare/@entur/grid@0.3.70...@entur/grid@0.3.71) (2026-01-23)

### Entur Dependency Updates

- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.3.69](https://github.com/entur/design-system/compare/@entur/grid@0.3.68...@entur/grid@0.3.69) (2025-12-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.20.0` → `^3.21.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3210-2025-12-05))
- **@entur/utils:** `^0.12.5` → `^0.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0130-2025-12-05))

## [0.3.68](https://github.com/entur/design-system/compare/@entur/grid@0.3.67...@entur/grid@0.3.68) (2025-09-30)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.2` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.3.66](https://github.com/entur/design-system/compare/@entur/grid@0.3.65...@entur/grid@0.3.66) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.3.65](https://github.com/entur/design-system/compare/@entur/grid@0.3.64...@entur/grid@0.3.65) (2025-05-22)

### Entur Dependency Updates

- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))

## [0.3.64](https://github.com/entur/design-system/compare/@entur/grid@0.3.63...@entur/grid@0.3.64) (2025-03-24)

### Entur Dependency Updates

- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [0.3.63](https://github.com/entur/design-system/compare/@entur/grid@0.3.62...@entur/grid@0.3.63) (2025-03-05)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))

## [0.3.62](https://github.com/entur/design-system/compare/@entur/grid@0.3.61...@entur/grid@0.3.62) (2025-02-20)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))

## [0.3.61](https://github.com/entur/design-system/compare/@entur/grid@0.3.60...@entur/grid@0.3.61) (2025-01-15)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))

## [0.3.60](https://github.com/entur/design-system/compare/@entur/grid@0.3.60-RC.0...@entur/grid@0.3.60) (2025-01-14)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [0.3.60-RC.0](https://github.com/entur/design-system/compare/@entur/grid@0.3.59...@entur/grid@0.3.60-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [0.3.59](https://github.com/entur/design-system/compare/@entur/grid@0.3.58...@entur/grid@0.3.59) (2024-11-12)

**Note:** Version bump only for package @entur/grid

## [0.3.58](https://github.com/entur/design-system/compare/@entur/grid@0.3.57...@entur/grid@0.3.58) (2024-10-23)

**Note:** Version bump only for package @entur/grid

## [0.3.57](https://github.com/entur/design-system/compare/@entur/grid@0.3.56...@entur/grid@0.3.57) (2024-10-03)

**Note:** Version bump only for package @entur/grid

## [0.3.56](https://github.com/entur/design-system/compare/@entur/grid@0.3.55...@entur/grid@0.3.56) (2024-09-10)

**Note:** Version bump only for package @entur/grid

## [0.3.55](https://github.com/entur/design-system/compare/@entur/grid@0.3.54...@entur/grid@0.3.55) (2024-08-28)

**Note:** Version bump only for package @entur/grid

## [0.3.54](https://github.com/entur/design-system/compare/@entur/grid@0.3.53...@entur/grid@0.3.54) (2024-08-12)

**Note:** Version bump only for package @entur/grid

## [0.3.53](https://github.com/entur/design-system/compare/@entur/grid@0.3.52...@entur/grid@0.3.53) (2024-07-11)

**Note:** Version bump only for package @entur/grid

## [0.3.52](https://github.com/entur/design-system/compare/@entur/grid@0.3.51...@entur/grid@0.3.52) (2024-06-11)

**Note:** Version bump only for package @entur/grid

## [0.3.51](https://github.com/entur/design-system/compare/@entur/grid@0.3.50...@entur/grid@0.3.51) (2024-05-07)

**Note:** Version bump only for package @entur/grid

## [0.3.50](https://github.com/entur/design-system/compare/@entur/grid@0.3.49...@entur/grid@0.3.50) (2024-04-22)

**Note:** Version bump only for package @entur/grid

## [0.3.49](https://github.com/entur/design-system/compare/@entur/grid@0.3.48...@entur/grid@0.3.49) (2024-04-18)

**Note:** Version bump only for package @entur/grid

## [0.3.48](https://github.com/entur/design-system/compare/@entur/grid@0.3.47...@entur/grid@0.3.48) (2024-04-18)

**Note:** Version bump only for package @entur/grid

## [0.3.47](https://github.com/entur/design-system/compare/@entur/grid@0.3.46...@entur/grid@0.3.47) (2024-04-12)

**Note:** Version bump only for package @entur/grid

## [0.3.46](https://github.com/entur/design-system/compare/@entur/grid@0.3.45...@entur/grid@0.3.46) (2024-04-11)

**Note:** Version bump only for package @entur/grid

## [0.3.45](https://github.com/entur/design-system/compare/@entur/grid@0.3.44...@entur/grid@0.3.45) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [0.3.44](https://github.com/entur/design-system/compare/@entur/grid@0.3.43...@entur/grid@0.3.44) (2024-03-27)

**Note:** Version bump only for package @entur/grid

## [0.3.43](https://github.com/entur/design-system/compare/@entur/grid@0.3.42...@entur/grid@0.3.43) (2024-03-21)

**Note:** Version bump only for package @entur/grid

## [0.3.42](https://github.com/entur/design-system/compare/@entur/grid@0.3.41...@entur/grid@0.3.42) (2024-03-06)

**Note:** Version bump only for package @entur/grid

## [0.3.41](https://github.com/entur/design-system/compare/@entur/grid@0.3.40...@entur/grid@0.3.41) (2024-01-24)

**Note:** Version bump only for package @entur/grid

## [0.3.40](https://github.com/entur/design-system/compare/@entur/grid@0.3.39...@entur/grid@0.3.40) (2023-12-22)

**Note:** Version bump only for package @entur/grid

## [0.3.39](https://github.com/entur/design-system/compare/@entur/grid@0.3.38...@entur/grid@0.3.39) (2023-12-18)

**Note:** Version bump only for package @entur/grid

## [0.3.37](https://github.com/entur/design-system/compare/@entur/grid@0.3.36...@entur/grid@0.3.37) (2023-10-23)

**Note:** Version bump only for package @entur/grid

## [0.3.36](https://github.com/entur/design-system/compare/@entur/grid@0.3.35...@entur/grid@0.3.36) (2023-09-08)

**Note:** Version bump only for package @entur/grid

## [0.3.35](https://github.com/entur/design-system/compare/@entur/grid@0.3.34...@entur/grid@0.3.35) (2023-08-28)

**Note:** Version bump only for package @entur/grid

## [0.3.34](https://github.com/entur/design-system/compare/@entur/grid@0.3.33...@entur/grid@0.3.34) (2023-07-19)

**Note:** Version bump only for package @entur/grid

## [0.3.33](https://github.com/entur/design-system/compare/@entur/grid@0.3.32...@entur/grid@0.3.33) (2023-07-19)

**Note:** Version bump only for package @entur/grid

## [0.3.32](https://github.com/entur/design-system/compare/@entur/grid@0.3.31...@entur/grid@0.3.32) (2023-07-18)

**Note:** Version bump only for package @entur/grid

## [0.3.31](https://github.com/entur/design-system/compare/@entur/grid@0.3.30...@entur/grid@0.3.31) (2023-04-21)

**Note:** Version bump only for package @entur/grid

## [0.3.30](https://github.com/entur/design-system/compare/@entur/grid@0.3.27...@entur/grid@0.3.30) (2023-04-13)

**Note:** Version bump only for package @entur/grid

## [0.3.29](https://github.com/entur/design-system/compare/@entur/grid@0.3.27...@entur/grid@0.3.29) (2023-04-05)

**Note:** Version bump only for package @entur/grid

## [0.3.28](https://github.com/entur/design-system/compare/@entur/grid@0.3.27...@entur/grid@0.3.28) (2023-04-04)

**Note:** Version bump only for package @entur/grid

## [0.3.27](https://github.com/entur/design-system/compare/@entur/grid@0.3.26...@entur/grid@0.3.27) (2023-03-31)

**Note:** Version bump only for package @entur/grid

## [0.3.26](https://github.com/entur/design-system/compare/@entur/grid@0.3.25...@entur/grid@0.3.26) (2023-03-27)

**Note:** Version bump only for package @entur/grid

## [0.3.25](https://github.com/entur/design-system/compare/@entur/grid@0.3.24...@entur/grid@0.3.25) (2023-03-13)

**Note:** Version bump only for package @entur/grid

## [0.3.24](https://github.com/entur/design-system/compare/@entur/grid@0.3.20...@entur/grid@0.3.24) (2023-02-17)

**Note:** Version bump only for package @entur/grid

## [0.3.23](https://github.com/entur/design-system/compare/@entur/grid@0.3.20...@entur/grid@0.3.23) (2023-02-15)

**Note:** Version bump only for package @entur/grid

## [0.3.22](https://github.com/entur/design-system/compare/@entur/grid@0.3.20...@entur/grid@0.3.22) (2023-02-15)

**Note:** Version bump only for package @entur/grid

## [0.3.21](https://github.com/entur/design-system/compare/@entur/grid@0.3.20...@entur/grid@0.3.21) (2023-02-09)

**Note:** Version bump only for package @entur/grid

## [0.3.20](https://github.com/entur/design-system/compare/@entur/grid@0.3.19...@entur/grid@0.3.20) (2023-02-02)

**Note:** Version bump only for package @entur/grid

## [0.3.18](https://github.com/entur/design-system/compare/@entur/grid@0.3.17...@entur/grid@0.3.18) (2023-01-19)

### Performance Improvements

- **packages:** remove all referenves to react-polymorphic-types npm-package ([e47a304](https://github.com/entur/design-system/commits/e47a304d87eb77adae5dd002e89f03026c7eadce))

## [0.3.17](https://github.com/entur/design-system/compare/@entur/grid@0.3.14...@entur/grid@0.3.17) (2022-12-09)

**Note:** Version bump only for package @entur/grid

## [0.3.16](https://github.com/entur/design-system/compare/@entur/grid@0.3.15...@entur/grid@0.3.16) (2022-11-24)

**Note:** Version bump only for package @entur/grid

## [0.3.15](https://github.com/entur/design-system/compare/@entur/grid@0.3.14...@entur/grid@0.3.15) (2022-10-31)

**Note:** Version bump only for package @entur/grid

## [0.3.14](https://github.com/entur/design-system/compare/@entur/grid@0.3.13...@entur/grid@0.3.14) (2022-08-31)

**Note:** Version bump only for package @entur/grid

## [0.3.13](https://github.com/entur/design-system/compare/@entur/grid@0.3.12...@entur/grid@0.3.13) (2022-08-24)

**Note:** Version bump only for package @entur/grid

## [0.3.12](https://github.com/entur/design-system/compare/@entur/grid@0.3.11...@entur/grid@0.3.12) (2022-08-09)

**Note:** Version bump only for package @entur/grid

## [0.3.11](https://github.com/entur/design-system/compare/@entur/grid@0.3.10...@entur/grid@0.3.11) (2022-04-27)

**Note:** Version bump only for package @entur/grid

## [0.3.10](https://github.com/entur/design-system/compare/@entur/grid@0.3.9...@entur/grid@0.3.10) (2022-02-09)

**Note:** Version bump only for package @entur/grid

## [0.3.9](https://github.com/entur/design-system/compare/@entur/grid@0.3.8...@entur/grid@0.3.9) (2021-11-17)

**Note:** Version bump only for package @entur/grid

## [0.3.8](https://github.com/entur/design-system/compare/@entur/grid@0.3.7...@entur/grid@0.3.8) (2021-09-23)

**Note:** Version bump only for package @entur/grid

## [0.3.7](https://github.com/entur/design-system/compare/@entur/grid@0.3.6...@entur/grid@0.3.7) (2021-09-07)

### Bug Fixes

- fix lint warnings ([6007bac](https://github.com/entur/design-system/commits/6007bac502253a1a81f803f511d7e87097822528))

## [0.3.6](https://github.com/entur/design-system/compare/@entur/grid@0.3.5...@entur/grid@0.3.6) (2021-06-25)

### Bug Fixes

- update dependencies ([a49ee42](https://github.com/entur/design-system/commits/a49ee4289a6ad56a9b799e1c766ea461667ddced))

## [0.3.5](https://github.com/entur/design-system/compare/@entur/grid@0.3.4...@entur/grid@0.3.5) (2021-05-05)

### Bug Fixes

- **griditem:** fix large prop not following grid ([fc09ab9](https://github.com/entur/design-system/commits/fc09ab9555f7496601bd084cbcd39117dc51d717))

## [0.3.4](https://github.com/entur/design-system/compare/@entur/grid@0.3.3...@entur/grid@0.3.4) (2021-04-23)

**Note:** Version bump only for package @entur/grid

## [0.3.3](https://github.com/entur/design-system/compare/@entur/grid@0.3.2...@entur/grid@0.3.3) (2021-02-17)

### Bug Fixes

- **polymorphism:** update polymorphism dependency ([dc4c31d](https://github.com/entur/design-system/commits/dc4c31d8e891a46c1f0c1fbd0a6a026c1638accc))
- update grid components to new polymorphism dependency ([011b8a5](https://github.com/entur/design-system/commits/011b8a5be61f27f8d4f6bcee65fcd42352d7a68e))

## [0.3.2](https://github.com/entur/design-system/compare/@entur/grid@0.3.1...@entur/grid@0.3.2) (2021-01-20)

**Note:** Version bump only for package @entur/grid

## [0.3.1](https://github.com/entur/design-system/compare/@entur/grid@0.3.0...@entur/grid@0.3.1) (2021-01-13)

**Note:** Version bump only for package @entur/grid

# [0.3.0](https://github.com/entur/design-system/compare/@entur/grid@0.2.11...@entur/grid@0.3.0) (2020-12-04)

### Features

- **grid:** add support for polymorphic component typings ([627406f](https://github.com/entur/design-system/commits/627406f1390338c82cd5bdfa9cfd15f023f51221))

## [0.2.11](https://github.com/entur/design-system/compare/@entur/grid@0.2.10...@entur/grid@0.2.11) (2020-10-09)

**Note:** Version bump only for package @entur/grid

## [0.2.10](https://github.com/entur/design-system/compare/@entur/grid@0.2.9...@entur/grid@0.2.10) (2020-09-02)

**Note:** Version bump only for package @entur/grid

## [0.2.9](https://github.com/entur/design-system/compare/@entur/grid@0.2.8...@entur/grid@0.2.9) (2020-08-11)

**Note:** Version bump only for package @entur/grid

## [0.2.8](https://github.com/entur/design-system/compare/@entur/grid@0.2.7...@entur/grid@0.2.8) (2020-07-03)

**Note:** Version bump only for package @entur/grid

## [0.2.7](https://github.com/entur/design-system/compare/@entur/grid@0.2.6...@entur/grid@0.2.7) (2020-06-17)

**Note:** Version bump only for package @entur/grid

## [0.2.6](https://github.com/entur/design-system/compare/@entur/grid@0.2.5...@entur/grid@0.2.6) (2020-05-27)

**Note:** Version bump only for package @entur/grid

## [0.2.5](https://github.com/entur/design-system/compare/@entur/grid@0.2.4...@entur/grid@0.2.5) (2020-05-26)

**Note:** Version bump only for package @entur/grid

## [0.2.4](https://github.com/entur/design-system/compare/@entur/grid@0.2.3...@entur/grid@0.2.4) (2020-05-20)

**Note:** Version bump only for package @entur/grid

## [0.2.3](https://github.com/entur/design-system/compare/@entur/grid@0.2.2...@entur/grid@0.2.3) (2020-04-27)

**Note:** Version bump only for package @entur/grid

## [0.2.2](https://github.com/entur/design-system/compare/@entur/grid@0.2.1...@entur/grid@0.2.2) (2020-04-23)

**Note:** Version bump only for package @entur/grid

## [0.2.1](https://github.com/entur/design-system/compare/@entur/grid@0.2.0...@entur/grid@0.2.1) (2020-03-20)

**Note:** Version bump only for package @entur/grid

# 0.2.0 (2020-03-18)

### Features

- add gridcontainer and griditem components ([3bee945](https://github.com/entur/design-system/commits/3bee945397b57fe26f8e1d9a629aa5a404eca3e1))
- adding the grid component ([74d89d4](https://github.com/entur/design-system/commits/74d89d4bb9ef515ca741855dc7737d60d221f29b))
