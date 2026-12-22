# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.9.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.8.2...@entur/fileupload@0.9.0) (2026-12-22)

### Bug Fixes

- **fileupload:** announce upload status and keep focus after removing a file ([3295156](https://github.com/entur/design-system/commit/3295156691c6db22943240d495eb57ff66c54c23)) ([#565](https://github.com/entur/design-system/pull/565))

  Screen readers now hear the names of the uploaded files, for example "Opplasting fullført: route.txt", and the error text when `errorUpload` is set. Removing a file keeps focus on one of the remaining remove buttons, or moves it back to the upload area when no files are left. The file icon is no longer read as "File icon".

  `style` is now applied to the wrapper. If you pass `style`, check your layout, since it was ignored before.

- **fileupload:** show and announce an upload error even when files are already listed ([2e862d8](https://github.com/entur/design-system/commit/2e862d80e199bbae949b40b164482cbf7b4ade15)) ([#565](https://github.com/entur/design-system/pull/565))

  When `errorUpload` is set, the upload area now shows `errorText` instead of `successText`, also when files are already listed, and screen readers announce the error. Before, the area kept saying "Opplasting fullført" with only a red border to signal the error. The green success border is no longer shown together with the error border.

  Reset `errorUpload` after a successful upload, otherwise the error stays visible.

- **fileupload:** stop screen readers from finding an unlabelled file button inside FileUpload ([eaeab0f](https://github.com/entur/design-system/commit/eaeab0f88dfc39bb7499003e57908230332bf3a5)) ([#565](https://github.com/entur/design-system/pull/565))

  Screen readers found the hidden native file input as an extra button without a label, and its text was added to the name of the upload area. Users now only meet the upload area, named by its label and status text.

### Features

- **fileupload:** announce removed files to screen readers with fileRemovedText ([2f0adf8](https://github.com/entur/design-system/commit/2f0adf8d71924f8b3334f089018c30a14c34db52)) ([#565](https://github.com/entur/design-system/pull/565))

  Screen readers now hear "Fil fjernet: route.txt" when the user removes a file. Use the new `fileRemovedText` prop to change the text, for example in English solutions; the file name is added after it.

  Only files the user uploads or removes are announced. Files your code adds or clears on its own, for example when a form is reset or files are loaded from a server, are not.

## [0.8.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.8.1...@entur/fileupload@0.8.2) (2026-12-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#524-2026-12-11))
- **@entur/typography:** `^3.2.2` → `^3.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#330-2026-12-11))

## [0.8.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.8.0...@entur/fileupload@0.8.1) (2026-11-27)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.2` → `^0.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#043-2026-11-27))
- **@entur/button:** `^5.2.2` → `^5.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#523-2026-11-27))
- **@entur/icons:** `^10.1.2` → `^10.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1020-2026-11-27))
- **@entur/typography:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#322-2026-11-27))
- **@entur/utils:** `^0.16.0` → `^0.17.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0170-2026-11-27))

# [0.8.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.7.1...@entur/fileupload@0.8.0) (2026-11-11)

### Bug Fixes

- **fileupload:** support React 19 types by upgrading react-dropzone to 14 ([9f1c007](https://github.com/entur/design-system/commit/9f1c00789822e94b16efe2ae372c0129afa1d88c)) ([#551](https://github.com/entur/design-system/pull/551))

  FileUpload now builds on react-dropzone 14, whose types work with `@types/react` 19. No changes are needed in your code: `accept` still takes extensions and MIME types as a string or an array, and accepted files, rejections, error messages, texts and screen reader behaviour stay the same. Using extension-only values such as `".csv"` gives no new console warnings.

### Features

- **fileupload:** accept file types in react-dropzone's object format ([cf54877](https://github.com/entur/design-system/commit/cf54877bac4248132f9032d5e8db7df17875e2b9)) ([#551](https://github.com/entur/design-system/pull/551))

  `accept` now also takes an object that maps MIME types to file extensions, the same format react-dropzone uses, e.g. `accept={{ 'application/json': ['.json'] }}`. Strings and arrays work as before.

## [0.7.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.7.0...@entur/fileupload@0.7.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.0` → `^0.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#041-2026-11-02))
- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [0.7.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.7...@entur/fileupload@0.7.0) (2026-10-28)

### Features

- **fileupload:** add a stylesheet without base tokens ([3ff8f03](https://github.com/entur/design-system/commit/3ff8f03e799c885a776670cdb6549f098a51346c)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/fileupload/styles/no-base-tokens instead of @entur/fileupload/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [0.6.7](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.6...@entur/fileupload@0.6.7) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

## [0.6.6](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.5...@entur/fileupload@0.6.6) (2026-09-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.4` → `^0.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#035-2026-09-16))
- **@entur/button:** `^5.0.5` → `^5.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#510-2026-09-16))
- **@entur/icons:** `^10.0.4` → `^10.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1005-2026-09-16))
- **@entur/tokens:** `^4.1.1` → `^4.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#420-2026-09-16))
- **@entur/typography:** `^3.0.5` → `^3.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#306-2026-09-16))
- **@entur/utils:** `^0.15.1` → `^0.15.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0152-2026-09-16))

## [0.6.5](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.4...@entur/fileupload@0.6.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.3` → `^0.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#034-2026-09-08))
- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [0.6.4](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.3...@entur/fileupload@0.6.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.2` → `^0.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#033-2026-08-28))
- **@entur/button:** `^5.0.3` → `^5.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#504-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))
- **@entur/typography:** `^3.0.3` → `^3.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#304-2026-08-28))

## [0.6.3](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.2...@entur/fileupload@0.6.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/button:** `^5.0.2` → `^5.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#503-2026-08-20))
- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))
- **@entur/typography:** `^3.0.2` → `^3.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#303-2026-08-20))

## [0.6.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.1...@entur/fileupload@0.6.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.1` → `^0.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#032-2026-08-13))
- **@entur/button:** `^5.0.1` → `^5.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#502-2026-08-13))
- **@entur/typography:** `^3.0.1` → `^3.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#302-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [0.6.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.6.0...@entur/fileupload@0.6.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.0` → `^0.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#031-2026-08-06))
- **@entur/button:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#501-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/typography:** `^3.0.0` → `^3.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#301-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [0.6.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.13...@entur/fileupload@0.6.0) (2026-07-30)

### Bug Fixes

- **fileupload:** remove React.FC in favor of typed function parameters ([77540db](https://github.com/entur/design-system/commit/77540db34f6f5453134b5697141b28021afd37d2)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **fileupload:** add exports field for ESM-compatible module resolution ([2b2ad4b](https://github.com/entur/design-system/commit/2b2ad4b7937540a180ce6a285daeaba955254301)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **fileupload:** require React 18 as minimum peer dependency ([8438a95](https://github.com/entur/design-system/commit/8438a95518dc8be6a1ae39a11beb723e4e75699b)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **fileupload:** undocumented deep imports into dist/ may break.
- **fileupload:** require React 18 as minimum peer dependency

## [0.5.13](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.12...@entur/fileupload@0.5.13) (2026-07-03)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.112` → `^0.2.113` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02113-2026-07-03))
- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [0.5.12](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.10...@entur/fileupload@0.5.12) (2026-06-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.111` → `^0.2.112` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02112-2026-06-22))
- **@entur/button:** `^4.0.9` → `^4.0.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4010-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))
- **@entur/typography:** `^2.1.10` → `^2.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2111-2026-06-22))

## [0.5.11](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.10...@entur/fileupload@0.5.11) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [0.5.10](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.9...@entur/fileupload@0.5.10) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

## [0.5.9](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.7...@entur/fileupload@0.5.9) (2026-06-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.110` → `^0.2.111` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02111-2026-06-05))
- **@entur/button:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#407-2026-06-05))
- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/typography:** `^2.1.7` → `^2.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#218-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [0.5.8](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.7...@entur/fileupload@0.5.8) (2026-05-13)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.108` → `^0.2.110` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02110-2026-05-13))
- **@entur/button:** `^4.0.4` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/icons:** `^8.4.4` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/tokens:** `^3.22.3` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/typography:** `^2.1.5` → `^2.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#217-2026-05-13))
- **@entur/utils:** `^0.13.2` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [0.5.6](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.5...@entur/fileupload@0.5.6) (2026-03-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.107` → `^0.2.108` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02108-2026-03-16))
- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/typography:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#215-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [0.5.5](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.4...@entur/fileupload@0.5.5) (2026-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.106` → `^0.2.107` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02107-2026-02-20))
- **@entur/button:** `^4.0.2` → `^4.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#403-2026-02-20))
- **@entur/icons:** `^8.4.2` → `^8.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#843-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))
- **@entur/typography:** `^2.1.3` → `^2.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#214-2026-02-20))

## [0.5.4](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.3...@entur/fileupload@0.5.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.105` → `^0.2.106` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02106-2026-01-28))
- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [0.5.3](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.2...@entur/fileupload@0.5.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))

## [0.5.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.5.1...@entur/fileupload@0.5.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.103` → `^0.2.105` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02105-2026-01-23))
- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [0.5.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.19...@entur/fileupload@0.5.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [0.4.19](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.18...@entur/fileupload@0.4.19) (2025-11-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.18` → `^3.3.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3319-2025-11-24))
- **@entur/icons:** `^8.2.0` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#830-2025-11-24))
- **@entur/typography:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#204-2025-11-24))

## [0.4.18](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.17...@entur/fileupload@0.4.18) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [0.4.17](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.16...@entur/fileupload@0.4.17) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

## [0.4.16](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.15...@entur/fileupload@0.4.16) (2025-09-30)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.101` → `^0.2.102` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02102-2025-09-30))
- **@entur/button:** `^3.3.15` → `^3.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3316-2025-09-30))
- **@entur/icons:** `^8.0.2` → `^8.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#810-2025-09-30))
- **@entur/tokens:** `^3.19.3` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/typography:** `^2.0.0` → `^2.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#201-2025-09-30))

## [0.4.15](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.14...@entur/fileupload@0.4.15) (2025-09-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.100` → `^0.2.101` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [0.4.13](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.12...@entur/fileupload@0.4.13) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [0.4.12](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.11...@entur/fileupload@0.4.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/button:** `^3.3.11` → `^3.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3312-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/typography:** `^1.9.11` → `^1.9.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1912-2025-06-27))

## [0.4.11](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.10...@entur/fileupload@0.4.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [0.4.10](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.10-beta.0...@entur/fileupload@0.4.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [0.4.10-beta.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.9...@entur/fileupload@0.4.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [0.4.9](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.8...@entur/fileupload@0.4.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.98` → `^0.2.99` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0299-2025-05-22))
- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [0.4.8](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.7...@entur/fileupload@0.4.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [0.4.7](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.6...@entur/fileupload@0.4.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [0.4.6](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.5...@entur/fileupload@0.4.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/button:** `^3.3.5` → `^3.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#336-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/typography:** `^1.9.5` → `^1.9.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#196-2025-04-23))

## [0.4.5](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.4...@entur/fileupload@0.4.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

## [0.4.4](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.3...@entur/fileupload@0.4.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.97` → `^0.2.98` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0298-2025-03-24))
- **@entur/button:** `^3.3.3` → `^3.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#334-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/typography:** `^1.9.3` → `^1.9.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#194-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [0.4.3](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.2...@entur/fileupload@0.4.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.96` → `^0.2.97` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0297-2025-03-05))
- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))
- **@entur/typography:** `^1.9.2` → `^1.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#193-2025-03-05))

## [0.4.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.1...@entur/fileupload@0.4.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.4.0...@entur/fileupload@0.4.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.95` → `^0.2.96` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0296-2025-02-20))
- **@entur/button:** `^3.3.0` → `^3.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#331-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))
- **@entur/typography:** `^1.9.0` → `^1.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#191-2025-02-20))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.132...@entur/fileupload@0.4.0) (2025-01-24)

### Features

- **fileupload:** replace focus with focus-visible ([f998930](https://github.com/entur/design-system/commit/f998930d51352651908616411bdd0a4e107ef12d)) ([#41](https://github.com/entur/design-system/pull/41))

## [0.3.132](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.131...@entur/fileupload@0.3.132) (2025-01-15)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94` → `^0.2.95` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0295-2025-01-15))
- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [0.3.131](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.131-RC.0...@entur/fileupload@0.3.131) (2025-01-14)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94-RC.0` → `^0.2.94` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-2025-01-14))
- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [0.3.131-RC.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.130...@entur/fileupload@0.3.131-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.93` → `^0.2.94-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-rc0-2025-01-09))
- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [0.3.130](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.129...@entur/fileupload@0.3.130) (2024-11-20)

**Note:** Version bump only for package @entur/fileupload

## [0.3.129](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.128...@entur/fileupload@0.3.129) (2024-11-12)

**Note:** Version bump only for package @entur/fileupload

## [0.3.128](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.127...@entur/fileupload@0.3.128) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [0.3.127](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.126...@entur/fileupload@0.3.127) (2024-10-03)

**Note:** Version bump only for package @entur/fileupload

## [0.3.126](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.125...@entur/fileupload@0.3.126) (2024-09-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.125](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.124...@entur/fileupload@0.3.125) (2024-09-10)

**Note:** Version bump only for package @entur/fileupload

## [0.3.124](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.123...@entur/fileupload@0.3.124) (2024-08-28)

**Note:** Version bump only for package @entur/fileupload

## [0.3.123](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.122...@entur/fileupload@0.3.123) (2024-08-12)

**Note:** Version bump only for package @entur/fileupload

## [0.3.122](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.121...@entur/fileupload@0.3.122) (2024-07-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.121](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.120...@entur/fileupload@0.3.121) (2024-07-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.120](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.119...@entur/fileupload@0.3.120) (2024-06-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.119](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.118...@entur/fileupload@0.3.119) (2024-05-29)

**Note:** Version bump only for package @entur/fileupload

## [0.3.118](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.117...@entur/fileupload@0.3.118) (2024-05-21)

**Note:** Version bump only for package @entur/fileupload

## [0.3.117](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.116...@entur/fileupload@0.3.117) (2024-05-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.116](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.115...@entur/fileupload@0.3.116) (2024-05-07)

**Note:** Version bump only for package @entur/fileupload

## [0.3.115](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.114...@entur/fileupload@0.3.115) (2024-04-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.114](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.113...@entur/fileupload@0.3.114) (2024-04-22)

**Note:** Version bump only for package @entur/fileupload

## [0.3.113](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.112...@entur/fileupload@0.3.113) (2024-04-18)

**Note:** Version bump only for package @entur/fileupload

## [0.3.112](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.111...@entur/fileupload@0.3.112) (2024-04-18)

**Note:** Version bump only for package @entur/fileupload

## [0.3.111](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.110...@entur/fileupload@0.3.111) (2024-04-12)

**Note:** Version bump only for package @entur/fileupload

## [0.3.110](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.109...@entur/fileupload@0.3.110) (2024-04-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.109](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.108...@entur/fileupload@0.3.109) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [0.3.108](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.107...@entur/fileupload@0.3.108) (2024-03-27)

**Note:** Version bump only for package @entur/fileupload

## [0.3.107](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.106...@entur/fileupload@0.3.107) (2024-03-25)

**Note:** Version bump only for package @entur/fileupload

## [0.3.106](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.105...@entur/fileupload@0.3.106) (2024-03-21)

**Note:** Version bump only for package @entur/fileupload

## [0.3.105](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.104...@entur/fileupload@0.3.105) (2024-03-06)

**Note:** Version bump only for package @entur/fileupload

## [0.3.104](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.103...@entur/fileupload@0.3.104) (2024-02-22)

**Note:** Version bump only for package @entur/fileupload

## [0.3.103](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.102...@entur/fileupload@0.3.103) (2024-02-12)

**Note:** Version bump only for package @entur/fileupload

## [0.3.102](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.101...@entur/fileupload@0.3.102) (2024-02-01)

**Note:** Version bump only for package @entur/fileupload

## [0.3.101](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.100...@entur/fileupload@0.3.101) (2024-01-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.100](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.99...@entur/fileupload@0.3.100) (2024-01-08)

**Note:** Version bump only for package @entur/fileupload

## [0.3.99](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.98...@entur/fileupload@0.3.99) (2023-12-22)

**Note:** Version bump only for package @entur/fileupload

## [0.3.98](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.97...@entur/fileupload@0.3.98) (2023-12-18)

**Note:** Version bump only for package @entur/fileupload

## [0.3.97](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.96...@entur/fileupload@0.3.97) (2023-12-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.95](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.94...@entur/fileupload@0.3.95) (2023-12-04)

**Note:** Version bump only for package @entur/fileupload

## [0.3.94](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.93...@entur/fileupload@0.3.94) (2023-11-16)

### Bug Fixes

- **file upload:** add type button to delete file buttons to prevent form submit ([125870b](https://github.com/entur/design-system/commits/125870ba53456375ec842d0083d2eb8d92f50439))

## [0.3.93](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.92...@entur/fileupload@0.3.93) (2023-10-30)

**Note:** Version bump only for package @entur/fileupload

## [0.3.92](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.91...@entur/fileupload@0.3.92) (2023-10-23)

**Note:** Version bump only for package @entur/fileupload

## [0.3.91](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.90...@entur/fileupload@0.3.91) (2023-10-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.90](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.89...@entur/fileupload@0.3.90) (2023-10-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.89](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.88...@entur/fileupload@0.3.89) (2023-10-06)

**Note:** Version bump only for package @entur/fileupload

## [0.3.88](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.87...@entur/fileupload@0.3.88) (2023-10-06)

**Note:** Version bump only for package @entur/fileupload

## [0.3.87](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.85...@entur/fileupload@0.3.87) (2023-09-25)

**Note:** Version bump only for package @entur/fileupload

## [0.3.86](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.85...@entur/fileupload@0.3.86) (2023-09-25)

**Note:** Version bump only for package @entur/fileupload

## [0.3.85](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.84...@entur/fileupload@0.3.85) (2023-09-08)

**Note:** Version bump only for package @entur/fileupload

## [0.3.84](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.83...@entur/fileupload@0.3.84) (2023-08-28)

**Note:** Version bump only for package @entur/fileupload

## [0.3.82](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.81...@entur/fileupload@0.3.82) (2023-08-10)

**Note:** Version bump only for package @entur/fileupload

## [0.3.81](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.80...@entur/fileupload@0.3.81) (2023-08-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.80](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.79...@entur/fileupload@0.3.80) (2023-07-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.79](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.78...@entur/fileupload@0.3.79) (2023-07-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.78](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.77...@entur/fileupload@0.3.78) (2023-07-18)

**Note:** Version bump only for package @entur/fileupload

## [0.3.77](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.76...@entur/fileupload@0.3.77) (2023-05-11)

### Bug Fixes

- **fileupload:** change onDelete type back to correct type File ([3596196](https://github.com/entur/design-system/commits/35961960ec44c756223e93a27260b5a35963bad8))

## [0.3.76](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.75...@entur/fileupload@0.3.76) (2023-04-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.75](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.74...@entur/fileupload@0.3.75) (2023-04-21)

**Note:** Version bump only for package @entur/fileupload

## [0.3.74](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.73...@entur/fileupload@0.3.74) (2023-04-17)

**Note:** Version bump only for package @entur/fileupload

## [0.3.73](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.70...@entur/fileupload@0.3.73) (2023-04-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.72](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.70...@entur/fileupload@0.3.72) (2023-04-05)

**Note:** Version bump only for package @entur/fileupload

## [0.3.71](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.70...@entur/fileupload@0.3.71) (2023-04-04)

**Note:** Version bump only for package @entur/fileupload

## [0.3.70](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.69...@entur/fileupload@0.3.70) (2023-04-03)

**Note:** Version bump only for package @entur/fileupload

## [0.3.69](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.68...@entur/fileupload@0.3.69) (2023-04-03)

**Note:** Version bump only for package @entur/fileupload

## [0.3.68](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.67...@entur/fileupload@0.3.68) (2023-03-27)

**Note:** Version bump only for package @entur/fileupload

## [0.3.67](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.66...@entur/fileupload@0.3.67) (2023-03-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.66](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.65...@entur/fileupload@0.3.66) (2023-03-07)

**Note:** Version bump only for package @entur/fileupload

## [0.3.65](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.64...@entur/fileupload@0.3.65) (2023-03-03)

**Note:** Version bump only for package @entur/fileupload

## [0.3.64](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.60...@entur/fileupload@0.3.64) (2023-02-17)

**Note:** Version bump only for package @entur/fileupload

## [0.3.63](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.60...@entur/fileupload@0.3.63) (2023-02-15)

**Note:** Version bump only for package @entur/fileupload

## [0.3.62](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.60...@entur/fileupload@0.3.62) (2023-02-15)

**Note:** Version bump only for package @entur/fileupload

## [0.3.61](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.60...@entur/fileupload@0.3.61) (2023-02-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.60](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.59...@entur/fileupload@0.3.60) (2023-02-02)

**Note:** Version bump only for package @entur/fileupload

## [0.3.58](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.57...@entur/fileupload@0.3.58) (2023-01-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.57](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.54...@entur/fileupload@0.3.57) (2022-12-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.56](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.55...@entur/fileupload@0.3.56) (2022-11-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.55](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.54...@entur/fileupload@0.3.55) (2022-10-31)

**Note:** Version bump only for package @entur/fileupload

## [0.3.54](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.53...@entur/fileupload@0.3.54) (2022-10-31)

### Bug Fixes

- **file upload:** set onDelete type to be optional as it actually is ([1248b59](https://github.com/entur/design-system/commits/1248b597c795459c484d788c077d9c3a58f0a1a2))

## [0.3.53](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.52...@entur/fileupload@0.3.53) (2022-10-31)

**Note:** Version bump only for package @entur/fileupload

## [0.3.52](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.51...@entur/fileupload@0.3.52) (2022-10-31)

**Note:** Version bump only for package @entur/fileupload

## [0.3.51](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.50...@entur/fileupload@0.3.51) (2022-10-20)

**Note:** Version bump only for package @entur/fileupload

## [0.3.50](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.49...@entur/fileupload@0.3.50) (2022-10-20)

**Note:** Version bump only for package @entur/fileupload

## [0.3.49](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.48...@entur/fileupload@0.3.49) (2022-10-12)

**Note:** Version bump only for package @entur/fileupload

## [0.3.47](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.46...@entur/fileupload@0.3.47) (2022-08-31)

**Note:** Version bump only for package @entur/fileupload

## [0.3.46](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.45...@entur/fileupload@0.3.46) (2022-08-31)

### Bug Fixes

- **file upload:** add descriptive screen reader text to remove file button ([42c37d1](https://github.com/entur/design-system/commits/42c37d131e2db5f712b1ce7cf3336b6d536cadd2))

## [0.3.45](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.44...@entur/fileupload@0.3.45) (2022-08-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.44](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.43...@entur/fileupload@0.3.44) (2022-08-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.43](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.42...@entur/fileupload@0.3.43) (2022-07-05)

**Note:** Version bump only for package @entur/fileupload

## [0.3.42](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.41...@entur/fileupload@0.3.42) (2022-06-28)

**Note:** Version bump only for package @entur/fileupload

## [0.3.41](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.40...@entur/fileupload@0.3.41) (2022-06-24)

**Note:** Version bump only for package @entur/fileupload

## [0.3.40](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.39...@entur/fileupload@0.3.40) (2022-06-02)

**Note:** Version bump only for package @entur/fileupload

## [0.3.39](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.38...@entur/fileupload@0.3.39) (2022-05-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.38](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.37...@entur/fileupload@0.3.38) (2022-05-04)

**Note:** Version bump only for package @entur/fileupload

## [0.3.37](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.36...@entur/fileupload@0.3.37) (2022-04-27)

**Note:** Version bump only for package @entur/fileupload

## [0.3.36](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.35...@entur/fileupload@0.3.36) (2022-04-20)

**Note:** Version bump only for package @entur/fileupload

## [0.3.35](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.34...@entur/fileupload@0.3.35) (2022-04-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.34](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.33...@entur/fileupload@0.3.34) (2022-03-01)

**Note:** Version bump only for package @entur/fileupload

## [0.3.33](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.32...@entur/fileupload@0.3.33) (2022-02-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.32](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.31...@entur/fileupload@0.3.32) (2021-11-17)

**Note:** Version bump only for package @entur/fileupload

## [0.3.31](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.30...@entur/fileupload@0.3.31) (2021-09-23)

**Note:** Version bump only for package @entur/fileupload

## [0.3.30](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.29...@entur/fileupload@0.3.30) (2021-09-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.29](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.28...@entur/fileupload@0.3.29) (2021-09-07)

### Bug Fixes

- fix lint warning ([6d8d06e](https://github.com/entur/design-system/commits/6d8d06e7f2a088d2e857d41d52aa08f4ab50a49f))
- update dependencies ([d99dbde](https://github.com/entur/design-system/commits/d99dbde566107589902f7f19bde3286a7195a600))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

## [0.3.28](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.27...@entur/fileupload@0.3.28) (2021-08-13)

**Note:** Version bump only for package @entur/fileupload

## [0.3.27](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.26...@entur/fileupload@0.3.27) (2021-07-16)

**Note:** Version bump only for package @entur/fileupload

## [0.3.26](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.25...@entur/fileupload@0.3.26) (2021-06-25)

### Bug Fixes

- update dependencies ([30a33f7](https://github.com/entur/design-system/commits/30a33f773e488c64c4cec2d1d07a9d617412f46a))

## [0.3.25](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.24...@entur/fileupload@0.3.25) (2021-05-05)

**Note:** Version bump only for package @entur/fileupload

## [0.3.24](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.23...@entur/fileupload@0.3.24) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [0.3.23](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.22...@entur/fileupload@0.3.23) (2021-04-09)

**Note:** Version bump only for package @entur/fileupload

## [0.3.22](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.21...@entur/fileupload@0.3.22) (2021-03-02)

**Note:** Version bump only for package @entur/fileupload

## [0.3.21](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.20...@entur/fileupload@0.3.21) (2021-02-17)

**Note:** Version bump only for package @entur/fileupload

## [0.3.20](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.19...@entur/fileupload@0.3.20) (2021-01-29)

**Note:** Version bump only for package @entur/fileupload

## [0.3.19](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.18...@entur/fileupload@0.3.19) (2021-01-20)

**Note:** Version bump only for package @entur/fileupload

## [0.3.18](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.17...@entur/fileupload@0.3.18) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

## [0.3.17](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.16...@entur/fileupload@0.3.17) (2021-01-05)

**Note:** Version bump only for package @entur/fileupload

## [0.3.16](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.15...@entur/fileupload@0.3.16) (2020-12-04)

**Note:** Version bump only for package @entur/fileupload

## [0.3.15](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.14...@entur/fileupload@0.3.15) (2020-11-10)

### Bug Fixes

- **fileupload:** improve typing for onDrop prop ([29005c0](https://github.com/entur/design-system/commits/29005c0a37dd2ad2c539072a0b22741ab98b6a3c))

## [0.3.14](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.13...@entur/fileupload@0.3.14) (2020-11-05)

**Note:** Version bump only for package @entur/fileupload

## [0.3.13](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.12...@entur/fileupload@0.3.13) (2020-10-28)

**Note:** Version bump only for package @entur/fileupload

## [0.3.12](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.11...@entur/fileupload@0.3.12) (2020-10-23)

**Note:** Version bump only for package @entur/fileupload

## [0.3.11](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.10...@entur/fileupload@0.3.11) (2020-10-16)

**Note:** Version bump only for package @entur/fileupload

## [0.3.10](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.9...@entur/fileupload@0.3.10) (2020-10-09)

### Bug Fixes

- **fileupload:** adjust size to accomadate new input fields ([640ab33](https://github.com/entur/design-system/commits/640ab33d45b11a325d03e2328eb1b1752a9d47d2))

## [0.3.9](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.8...@entur/fileupload@0.3.9) (2020-09-25)

**Note:** Version bump only for package @entur/fileupload

## [0.3.8](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.7...@entur/fileupload@0.3.8) (2020-09-14)

**Note:** Version bump only for package @entur/fileupload

## [0.3.7](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.6...@entur/fileupload@0.3.7) (2020-09-02)

**Note:** Version bump only for package @entur/fileupload

## [0.3.6](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.5...@entur/fileupload@0.3.6) (2020-08-26)

**Note:** Version bump only for package @entur/fileupload

## [0.3.5](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.4...@entur/fileupload@0.3.5) (2020-08-19)

**Note:** Version bump only for package @entur/fileupload

## [0.3.4](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.3...@entur/fileupload@0.3.4) (2020-08-11)

**Note:** Version bump only for package @entur/fileupload

## [0.3.3](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.2...@entur/fileupload@0.3.3) (2020-07-22)

**Note:** Version bump only for package @entur/fileupload

## [0.3.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.1...@entur/fileupload@0.3.2) (2020-07-16)

**Note:** Version bump only for package @entur/fileupload

## [0.3.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.3.0...@entur/fileupload@0.3.1) (2020-07-09)

### Bug Fixes

- fix styling bugs for fileupload ([c194c71](https://github.com/entur/design-system/commits/c194c71b55cc1e6511959f063928dfbec1c00b47))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/fileupload@0.2.3...@entur/fileupload@0.3.0) (2020-07-03)

### Features

- add label prop to fileupload component ([ec235b5](https://github.com/entur/design-system/commits/ec235b5b4babc7571a809102528f829df01c526d))

## [0.2.3](https://github.com/entur/design-system/compare/@entur/fileupload@0.2.2...@entur/fileupload@0.2.3) (2020-06-17)

**Note:** Version bump only for package @entur/fileupload

## [0.2.2](https://github.com/entur/design-system/compare/@entur/fileupload@0.2.1...@entur/fileupload@0.2.2) (2020-05-27)

**Note:** Version bump only for package @entur/fileupload

## [0.2.1](https://github.com/entur/design-system/compare/@entur/fileupload@0.2.0...@entur/fileupload@0.2.1) (2020-05-26)

**Note:** Version bump only for package @entur/fileupload

# 0.2.0 (2020-05-20)

### Features

- add fileuploading component ([06f408d](https://github.com/entur/design-system/commits/06f408d575fb2ed03aedfdac5df5d329b3d5895d))
