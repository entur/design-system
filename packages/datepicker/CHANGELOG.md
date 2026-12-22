# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [12.3.7](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.6...@entur/datepicker@12.3.7) (2026-12-22)

### Bug Fixes

- **datepicker:** set the weight of the weekday and week number headers ([6c2cb16](https://github.com/entur/design-system/commit/6c2cb16b9bed655e403873670a98d02a8f780bf6)) ([#612](https://github.com/entur/design-system/pull/612))

  They looked right only because the typography reset cancels the browser's bold on th. They now keep the same weight without it.

## [12.3.6](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.5...@entur/datepicker@12.3.6) (2026-12-15)

### Entur Dependency Updates

- **@entur/form:** `^10.3.5` → `^10.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1036-2026-12-15))
- **@entur/modal:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#216-2026-12-15))
- **@entur/tooltip:** `^6.1.5` → `^6.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#616-2026-12-15))

## [12.3.5](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.4...@entur/datepicker@12.3.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/form:** `^10.3.4` → `^10.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1035-2026-12-15))
- **@entur/modal:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#215-2026-12-15))
- **@entur/tooltip:** `^6.1.4` → `^6.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#615-2026-12-15))

## [12.3.4](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.3...@entur/datepicker@12.3.4) (2026-12-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#524-2026-12-11))
- **@entur/form:** `^10.3.3` → `^10.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1034-2026-12-11))
- **@entur/modal:** `^2.1.3` → `^2.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#214-2026-12-11))
- **@entur/tooltip:** `^6.1.3` → `^6.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#614-2026-12-11))
- **@entur/typography:** removed (was `^3.2.2`)

## [12.3.3](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.2...@entur/datepicker@12.3.3) (2026-11-27)

### Bug Fixes

- **datepicker/datepicker:** close only the calendar on Escape inside a modal ([f97b67f](https://github.com/entur/design-system/commit/f97b67f248c7ee42944925e1b8a392a37ee21de6)) ([#580](https://github.com/entur/design-system/pull/580))

  Escape in an open `DatePicker` calendar inside a `Modal` closed both the calendar and the modal. It now closes only the calendar, and the next Escape closes the modal.

- **datepicker:** link the feedback text to the field ([faf391a](https://github.com/entur/design-system/commit/faf391a2d2d3d243d5b5e7dc0b8295d46d802a12)) ([#560](https://github.com/entur/design-system/pull/560))

  Screen readers now read the feedback text, such as an error message or "Ugyldig dato", when DatePicker, DateField, TimePicker, NativeDatePicker or NativeTimePicker gets focus. The field points to the feedback text with `aria-describedby` while the feedback is shown. An `aria-describedby` you pass yourself is kept on TimePicker's segments, and on DatePicker it no longer replaces the spoken selected date. SimpleTimePicker gets the link through TextField.

## [12.3.2](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.1...@entur/datepicker@12.3.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.1` → `^0.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#042-2026-11-11))
- **@entur/button:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#522-2026-11-11))
- **@entur/form:** `^10.3.1` → `^10.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1032-2026-11-11))
- **@entur/icons:** `^10.1.1` → `^10.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1012-2026-11-11))
- **@entur/modal:** `^2.1.1` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#212-2026-11-11))
- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/tooltip:** `^6.1.1` → `^6.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#612-2026-11-11))
- **@entur/typography:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#321-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [12.3.1](https://github.com/entur/design-system/compare/@entur/datepicker@12.3.0...@entur/datepicker@12.3.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.0` → `^0.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#041-2026-11-02))
- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/form:** `^10.3.0` → `^10.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1031-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/modal:** `^2.1.0` → `^2.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#211-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/tooltip:** `^6.1.0` → `^6.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#611-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [12.3.0](https://github.com/entur/design-system/compare/@entur/datepicker@12.2.1...@entur/datepicker@12.3.0) (2026-10-28)

### Features

- **datepicker:** add a stylesheet without base tokens ([ab47b56](https://github.com/entur/design-system/commit/ab47b561e23a29d74941d8a0c267fb7bf5e5bb96)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/datepicker/styles/no-base-tokens instead of @entur/datepicker/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [12.2.1](https://github.com/entur/design-system/compare/@entur/datepicker@12.2.0...@entur/datepicker@12.2.1) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/form:** `^10.2.0` → `^10.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1021-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/modal:** `^2.0.6` → `^2.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#207-2026-09-18))
- **@entur/tooltip:** `^6.0.6` → `^6.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#607-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

# [12.2.0](https://github.com/entur/design-system/compare/@entur/datepicker@12.1.2...@entur/datepicker@12.2.0) (2026-09-16)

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

## [12.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@12.1.1...@entur/datepicker@12.1.2) (2026-09-08)

### Bug Fixes

- **datepicker/date picker:** stop the calendar adding horizontal scroll to its container ([d0b23f1](https://github.com/entur/design-system/commit/d0b23f19abdee8314e1b998f6ec5b8238de066dd)) ([#475](https://github.com/entur/design-system/pull/475))

  The calendar is positioned with floating-ui's fixed strategy. A DatePicker
  inside a scroll container that is itself positioned no longer pushes a
  horizontal scrollbar onto that container when the calendar opens, and an
  ancestor with overflow: hidden no longer cuts the calendar off.

  An ancestor with a transform, filter or will-change still clips it, since
  it becomes the containing block for fixed positioning.

## [12.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@12.1.0...@entur/datepicker@12.1.1) (2026-08-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.2` → `^0.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#033-2026-08-28))
- **@entur/button:** `^5.0.3` → `^5.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#504-2026-08-28))
- **@entur/form:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#1011-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/modal:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#204-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))
- **@entur/tooltip:** `^6.0.3` → `^6.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#604-2026-08-28))
- **@entur/typography:** `^3.0.3` → `^3.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#304-2026-08-28))

# [12.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@12.0.2...@entur/datepicker@12.1.0) (2026-08-20)

### Bug Fixes

- **datepicker/date field:** dim unfilled date and time segments ([0693bb0](https://github.com/entur/design-system/commit/0693bb0859a0835d725101aecd87c26b2b2092a1)) ([#456](https://github.com/entur/design-system/pull/456))

  Placeholder segments referenced a custom property that does not exist and
  rendered in the normal text color. They now use the same placeholder color
  as other form fields.

- **datepicker:** set aria-invalid for the negative variant ([6b9ef16](https://github.com/entur/design-system/commit/6b9ef16b7d4ca7e5f5682906cf4959e97e14bcff)) ([#438](https://github.com/entur/design-system/pull/438))

  NativeDatePicker and NativeTimePicker only checked the deprecated
  variant="error", so variant="negative" was never marked invalid for screen
  readers.

- **form, datepicker:** announce feedback text to screen readers by default ([10783dd](https://github.com/entur/design-system/commit/10783ddfdb043bb8d0ebaf71743471ebf0290fcb)) ([#438](https://github.com/entur/design-system/pull/438))

  The live region is now rendered empty on mount and filled when a message
  appears, so screen readers pick up validation messages reliably.

  Messages default to role="status". Pass ariaAlertOnFeedback="alert" for
  messages that must interrupt what the screen reader is saying.

  Status icons are hidden from screen readers, so the feedback text needs to
  be understandable on its own.

  Note: datepicker feedback with variant negative or warning previously got
  role="alert" and now defaults to role="status".

### Features

- **datepicker:** control how feedback text is announced with ariaAlertOnFeedback and feedbackProps ([d8e96e5](https://github.com/entur/design-system/commit/d8e96e5e194a62b138b85770653f77d8f64b7a70)) ([#438](https://github.com/entur/design-system/pull/438))

  feedbackProps lets you set your own role or aria-live on the feedback text,
  and ariaAlertOnFeedback decides how the message is announced.

  Available on DateField, TimePicker, SimpleTimePicker, NativeDatePicker and
  NativeTimePicker. The two latter also accept ariaAlertOnFeedback now.

## [12.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@12.0.1...@entur/datepicker@12.0.2) (2026-08-13)

### Bug Fixes

- **datepicker/simple time picker:** keep a cleared field empty while it has focus inside shadow DOM ([cdf9ffb](https://github.com/entur/design-system/commit/cdf9ffb9ada7b7d95a96aabca75e4ea7caead15e)) ([#446](https://github.com/entur/design-system/pull/446))

  The placeholder is now only inserted when the field really is unfocused.

## [12.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@12.0.0...@entur/datepicker@12.0.1) (2026-08-06)

### Bug Fixes

- **datepicker:** treat undefined value as empty instead of crashing ([d244ce6](https://github.com/entur/design-system/commit/d244ce68f1f3538ada00a618a0562ecedf63e2db)) ([#442](https://github.com/entur/design-system/pull/442))

  All pickers now handle an undefined value like null: the field renders
  empty and stays controlled. Before, undefined threw a TypeError that
  could take down the whole page.

  Useful with react-hook-form >= 7.73.1, which gives undefined for nested
  fields under a null parent. No need for `value ?? null` at the call site.

# [12.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.8.1...@entur/datepicker@12.0.0) (2026-07-30)

### Features

- **datepicker:** add exports field for ESM-compatible module resolution ([6ea556f](https://github.com/entur/design-system/commit/6ea556f00ebb4926bd717a362dec48a37ad1fbfe)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **datepicker:** require React 18 as minimum peer dependency ([e04be77](https://github.com/entur/design-system/commit/e04be7720c2ee29714059a0928aeb17ecc3ad027)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **datepicker:** undocumented deep imports into dist/ may break.
- **datepicker:** require React 18 as minimum peer dependency

## [11.8.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.8.0...@entur/datepicker@11.8.1) (2026-07-03)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.112` → `^0.2.113` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02113-2026-07-03))
- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/form:** `^9.3.7` → `^9.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#938-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/modal:** `^1.8.15` → `^1.8.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1816-2026-07-03))
- **@entur/tooltip:** `^5.3.15` → `^5.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5316-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

# [11.8.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.7.0...@entur/datepicker@11.8.0) (2026-06-29)

### Bug Fixes

- **datepicker/calendar:** prevent :active styling on disabled cells ([b9b481c](https://github.com/entur/design-system/commit/b9b481cf996a6512b25a450e3968aca05f146bf8)) ([#427](https://github.com/entur/design-system/pull/427))
- **datepicker/calendar:** prevent duplicate interactive cells in multi-month view ([2d095a2](https://github.com/entur/design-system/commit/2d095a26654ae505056cb720cbffdd952ecf1400)) ([#427](https://github.com/entur/design-system/pull/427))

  When visibleDuration spans multiple months, overflow dates from adjacent
  months appeared in multiple grids as fully interactive cells. Adds
  isBetweenVisibleMonths handling to CalendarCell (matching RangeCalendarCell)
  to make such cells presentational and aria-hidden. Also adds tests for the
  visibleDuration prop.

### Features

- **datepicker/calendar:** add visibleDuration prop to Calendar component ([fa7be0e](https://github.com/entur/design-system/commit/fa7be0ec542cd0cc221d819d35ae8e497c961076)) ([#427](https://github.com/entur/design-system/pull/427))

  Makes visibleDuration available on Calendar, matching the existing
  implementation on RangeCalendar. Adds startDate prop to CalendarGrid
  so each grid instance renders the correct month offset.

# [11.7.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.6.1...@entur/datepicker@11.7.0) (2026-06-22)

### Bug Fixes

- **datepicker/calendar:** update SCSS vars to use renamed token names ([4945880](https://github.com/entur/design-system/commit/4945880de158c083d04b8a145e0dd6028564e5f2)) ([#423](https://github.com/entur/design-system/pull/423))
- **tokens:** rename TintDark to DarkTint and Calendar endpoint tokens to Selected ([1250370](https://github.com/entur/design-system/commit/1250370d3e4f8f6ad2a096d4855800498f474dfc)) ([#423](https://github.com/entur/design-system/pull/423))

  Rename color token variables to align with Figma:

  - Fill/Selected/Default/TintDark → Fill/Selected/Default/DarkTint
  - Fill/Selected/Hover/TintDark → Fill/Selected/Hover/DarkTint
  - DateFill-Range-Endpoint → removed (duplicate of DateFill-Selected)
  - DateFill-Range-Endpoint-Hover → DateFill-Selected-Hover
  - Text-Range-Endpoint → Text-Selected

### Features

- **datepicker/range calendar:** add RangeCalendar component ([62a8041](https://github.com/entur/design-system/commit/62a8041f66fcb378ca18d408121acc555b63fbc1)) ([#408](https://github.com/entur/design-system/pull/408))

  RangeCalendar lets users select a date range (start and end date). Supports visibleDuration prop to
  display multiple months simultaneously.

  The selected date styling for the existing Calendar component has also
  been updated — the selected date now uses a filled primary color instead
  of the previous lighter secondary tint.

- **datepicker/range calendar:** update docs ([becf816](https://github.com/entur/design-system/commit/becf816cb76578251b71b44fc3f341f7c7438134)) ([#408](https://github.com/entur/design-system/pull/408))

## [11.6.2](https://github.com/entur/design-system/compare/@entur/datepicker@11.6.1...@entur/datepicker@11.6.2) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/form:** `^9.3.5` → `^9.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#936-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/modal:** `^1.8.13` → `^1.8.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1814-2026-06-08))
- **@entur/tooltip:** `^5.3.13` → `^5.3.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5314-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [11.6.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.6.0...@entur/datepicker@11.6.1) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/form:** `^9.3.4` → `^9.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#935-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/modal:** `^1.8.12` → `^1.8.13` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1813-2026-06-08))
- **@entur/tooltip:** `^5.3.12` → `^5.3.13` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5313-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

# [11.6.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.10...@entur/datepicker@11.6.0) (2026-06-05)

### Bug Fixes

- **datepicker/calendar:** show selected color for outside-month dates ([1f2f7e0](https://github.com/entur/design-system/commit/1f2f7e0d9b4a68e90e2fa6ef3ef90a4b4fad0315)) ([#349](https://github.com/entur/design-system/pull/349))

  When showOutsideMonth is true, selected dates outside the current month
  now receive the selected fill color instead of the muted overflow background.

### Features

- **tokens:** update primitive, semantic, base and component color tokens ([3ef6220](https://github.com/entur/design-system/commit/3ef622059143f24dcf7c94b19d4b7337fbac3508)) ([#349](https://github.com/entur/design-system/pull/349))

  Updates primitive, semantic, base and component-level color tokens.
  Visual changes affect alert, datepicker, loader, menu, tab, and travel
  components.

## [11.5.11](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.10...@entur/datepicker@11.5.11) (2026-05-13)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.109` → `^0.2.110` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02110-2026-05-13))
- **@entur/button:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/form:** `^9.3.2` → `^9.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#933-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/modal:** `^1.8.10` → `^1.8.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1811-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/tooltip:** `^5.3.10` → `^5.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5311-2026-05-13))
- **@entur/typography:** `^2.1.6` → `^2.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#217-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [11.5.10](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.9...@entur/datepicker@11.5.10) (2026-04-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.108` → `^0.2.109` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/form:** `^9.3.0` → `^9.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#932-2026-04-16))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/modal:** `^1.8.8` → `^1.8.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1810-2026-04-16))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.3.8` → `^5.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5310-2026-04-16))
- **@entur/typography:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [11.5.8](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.7...@entur/datepicker@11.5.8) (2026-03-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.107` → `^0.2.108` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02108-2026-03-16))
- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/form:** `^9.2.6` → `^9.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#930-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/modal:** `^1.8.6` → `^1.8.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#188-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/tooltip:** `^5.3.6` → `^5.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#538-2026-03-16))
- **@entur/typography:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#215-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [11.5.6](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.5...@entur/datepicker@11.5.6) (2026-02-20)

### Bug Fixes

- **datepicker:** allow typing any day of month in date fields ([f152ef4](https://github.com/entur/design-system/commit/f152ef41f718bc17468a47ab4f7dc35a22276897)) ([#259](https://github.com/entur/design-system/pull/259))

  Previously, entering e.g. "31" in the day field would be clamped to 30
  if the current month placeholder had fewer days. Now the value is
  accepted as typed and validated on blur instead.

## [11.5.5](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.4...@entur/datepicker@11.5.5) (2026-02-05)

### Entur Dependency Updates

- **@entur/form:** `^9.2.4` → `^9.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#925-2026-02-05))
- **@entur/modal:** `^1.8.4` → `^1.8.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#185-2026-02-05))
- **@entur/tooltip:** `^5.3.4` → `^5.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#535-2026-02-05))

## [11.5.4](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.3...@entur/datepicker@11.5.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.105` → `^0.2.106` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02106-2026-01-28))
- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/form:** `^9.2.3` → `^9.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#924-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/modal:** `^1.8.3` → `^1.8.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#184-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/tooltip:** `^5.3.3` → `^5.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#534-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [11.5.3](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.2...@entur/datepicker@11.5.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))
- **@entur/form:** `^9.2.2` → `^9.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#923-2026-01-23))
- **@entur/modal:** `^1.8.2` → `^1.8.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#183-2026-01-23))
- **@entur/tooltip:** `^5.3.2` → `^5.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#533-2026-01-23))

## [11.5.2](https://github.com/entur/design-system/compare/@entur/datepicker@11.5.1...@entur/datepicker@11.5.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.103` → `^0.2.105` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02105-2026-01-23))
- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/form:** `^9.2.0` → `^9.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#922-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/modal:** `^1.8.0` → `^1.8.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#182-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/tooltip:** `^5.3.0` → `^5.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#532-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [11.5.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.4.4...@entur/datepicker@11.5.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [11.4.4](https://github.com/entur/design-system/compare/@entur/datepicker@11.4.3...@entur/datepicker@11.4.4) (2025-11-24)

### Bug Fixes

- **datepicker:** use aria-alert only on negative and warning variants ([352c6f6](https://github.com/entur/design-system/commit/352c6f6469661c681b89faf6fa8d993ecdd9db63)) ([#168](https://github.com/entur/design-system/pull/168))

## [11.4.3](https://github.com/entur/design-system/compare/@entur/datepicker@11.4.2...@entur/datepicker@11.4.3) (2025-10-27)

### Entur Dependency Updates

- **@entur/form:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#901-2025-10-27))

## [11.4.2](https://github.com/entur/design-system/compare/@entur/datepicker@11.4.1...@entur/datepicker@11.4.2) (2025-10-27)

### Entur Dependency Updates

- **@entur/form:** `^8.4.2` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#900-2025-10-27))

## [11.4.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.4.0...@entur/datepicker@11.4.1) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/form:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#842-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/modal:** `^1.7.77` → `^1.7.78` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1778-2025-10-20))
- **@entur/tooltip:** `^5.2.16` → `^5.2.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5217-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

# [11.4.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.3.0...@entur/datepicker@11.4.0) (2025-10-17)

### Features

- **datepicker:** add showOutsideMonth prop to DatePicker and Calendar ([3a2d2a7](https://github.com/entur/design-system/commit/3a2d2a7e869315c203bcc0dd8b99802fd52c6c6b)) ([#106](https://github.com/entur/design-system/pull/106))

  showOutsideMonth lets the user see and select dates which are outside the currently shown month.

# [11.3.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.2.3...@entur/datepicker@11.3.0) (2025-09-30)

### Features

- **add travel:** add detail section to TravelTag ([0185c7a](https://github.com/entur/design-system/commit/0185c7aa2c1e5961435d9d92c7a7020c24a27c4b)) ([#151](https://github.com/entur/design-system/pull/151))

  This field is useful for e.g. adding a departure number to the tag.

## [11.2.3](https://github.com/entur/design-system/compare/@entur/datepicker@11.2.2...@entur/datepicker@11.2.3) (2025-09-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.100` → `^0.2.101` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/form:** `^8.3.2` → `^8.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#834-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/modal:** `^1.7.73` → `^1.7.75` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1775-2025-09-24))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.2.13` → `^5.2.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [11.2.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.2.0...@entur/datepicker@11.2.1) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

# [11.2.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.1.2...@entur/datepicker@11.2.0) (2025-08-01)

### Bug Fixes

- **datefield, datepicker, timepicker:** fix incorrect focus when clicking below datefield, datepicker or timepicker ([309c8b4](https://github.com/entur/design-system/commit/309c8b47917803d38b336f4a219804b8a1be7f9b)) ([#105](https://github.com/entur/design-system/pull/105))

### Features

- **datepicker:** add onValidate prop ([85d9ed8](https://github.com/entur/design-system/commit/85d9ed803843eeaa5fb629487937d6072b7bda18)) ([#104](https://github.com/entur/design-system/pull/104))

  This callback emits the state of isValid based on minDate, maxDate and isDateUnavailable when the state changes.

## [11.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@11.1.1...@entur/datepicker@11.1.2) (2025-07-29)

### Entur Dependency Updates

- **@entur/form:** `^8.3.0` → `^8.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#831-2025-07-29))

## [11.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.1.0...@entur/datepicker@11.1.1) (2025-06-27)

### Bug Fixes

- **datepicker:** fix for calendar sometimes not closing on date select ([63dd844](https://github.com/entur/design-system/commit/63dd84410ba32586f14e25a6d2d0a82989ccf415)) ([#95](https://github.com/entur/design-system/pull/95))
- **datepicker:** fix forcedReturnType doesn't work in DatePicker ([4ac4ad5](https://github.com/entur/design-system/commit/4ac4ad5cde0c001112f4ff99f57ed147633e9b78)) ([#94](https://github.com/entur/design-system/pull/94))

# [11.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.6...@entur/datepicker@11.1.0) (2025-06-17)

### Bug Fixes

- **datepicker:** wrong type in timepicker, omit onchange ([6383f35](https://github.com/entur/design-system/commit/6383f356897c2e81d67664ebbe3331d15ebb7a28))

### Features

- **datepicker, timepicker:** improve types structure ([b79f00c](https://github.com/entur/design-system/commit/b79f00ce999437b9132aac6f80e33d21f7d8075c))

## [11.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.6-beta.0...@entur/datepicker@11.0.6) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/form:** `^8.2.10-beta.0` → `^8.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8210-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/modal:** `^1.7.70-beta.0` → `^1.7.70` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1770-2025-06-06))
- **@entur/tooltip:** `^5.2.10-beta.0` → `^5.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [11.0.6-beta.0](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.5...@entur/datepicker@11.0.6-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/form:** `^8.2.9` → `^8.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8210-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/modal:** `^1.7.69` → `^1.7.70-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1770-beta0-2025-06-06))
- **@entur/tooltip:** `^5.2.9` → `^5.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [11.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.4...@entur/datepicker@11.0.5) (2025-05-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.98` → `^0.2.99` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0299-2025-05-22))
- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/form:** `^8.2.8` → `^8.2.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#829-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/modal:** `^1.7.68` → `^1.7.69` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1769-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/tooltip:** `^5.2.8` → `^5.2.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#529-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [11.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.3...@entur/datepicker@11.0.4) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/form:** `^8.2.7` → `^8.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#828-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/modal:** `^1.7.67` → `^1.7.68` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1768-2025-04-29))
- **@entur/tooltip:** `^5.2.7` → `^5.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#528-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [11.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.2...@entur/datepicker@11.0.3) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/form:** `^8.2.6` → `^8.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#827-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/modal:** `^1.7.66` → `^1.7.67` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1767-2025-04-29))
- **@entur/tooltip:** `^5.2.6` → `^5.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#527-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [11.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.1...@entur/datepicker@11.0.2) (2025-04-23)

### Bug Fixes

- **datepicker:** add readOnly on datepicker and timepicker ([6c0de8c](https://github.com/entur/design-system/commit/6c0de8c25b52caa1cf0224cf97fa9a94de00e202))

## [11.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@11.0.0...@entur/datepicker@11.0.1) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/form:** `^8.2.4` → `^8.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#825-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/modal:** `^1.7.64` → `^1.7.65` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1765-2025-04-11))
- **@entur/tooltip:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#525-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

# [11.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@10.1.3...@entur/datepicker@11.0.0) (2025-03-24)

### Bug Fixes

- **datepicker:** change default datetime type to ZonedDateTime ([78443c9](https://github.com/entur/design-system/commit/78443c9568c4f8e82e26a7c65ffee9a164a21bf5)) ([#59](https://github.com/entur/design-system/pull/59))

  This is done to avoid unexpected issues where a date without time is selected and sometimes leads to
  a crash.

### Features

- **datepicker:** add "second" granularity support to datepicker ([4233035](https://github.com/entur/design-system/commit/42330359e450855effd241e3c3d9b22ebc282ffc)) ([#59](https://github.com/entur/design-system/pull/59))

  Also includes small styling tweeks to time selection segments

### BREAKING CHANGES

- **datepicker:** ZonedDateTime is now returned from onChange if previous value was null.
  Previously return type was conditionned by component type.

## [10.1.3](https://github.com/entur/design-system/compare/@entur/datepicker@10.1.2...@entur/datepicker@10.1.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.96` → `^0.2.97` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0297-2025-03-05))
- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/form:** `^8.2.2` → `^8.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#823-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/modal:** `^1.7.62` → `^1.7.63` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1763-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))
- **@entur/tooltip:** `^5.2.2` → `^5.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#523-2025-03-05))
- **@entur/typography:** `^1.9.2` → `^1.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#193-2025-03-05))

## [10.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@10.1.1...@entur/datepicker@10.1.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/form:** `^8.2.1` → `^8.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#822-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/modal:** `^1.7.61` → `^1.7.62` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1762-2025-02-25))
- **@entur/tooltip:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#522-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [10.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@10.1.0...@entur/datepicker@10.1.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.95` → `^0.2.96` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0296-2025-02-20))
- **@entur/button:** `^3.3.0` → `^3.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#331-2025-02-20))
- **@entur/form:** `^8.2.0` → `^8.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#821-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/modal:** `^1.7.60` → `^1.7.61` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1761-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))
- **@entur/tooltip:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#521-2025-02-20))
- **@entur/typography:** `^1.9.0` → `^1.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#191-2025-02-20))

# [10.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.13...@entur/datepicker@10.1.0) (2025-01-24)

### Features

- **datepicker:** replace focus with focus-visible ([de811a0](https://github.com/entur/design-system/commit/de811a06c0a590c82dc99d996789e7d4abe2e43a)) ([#41](https://github.com/entur/design-system/pull/41))

## [10.0.13](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.12...@entur/datepicker@10.0.13) (2025-01-15)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94` → `^0.2.95` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0295-2025-01-15))
- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/form:** `^8.1.9` → `^8.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#8110-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/modal:** `^1.7.58` → `^1.7.59` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1759-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/tooltip:** `^5.1.5` → `^5.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#516-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [10.0.12](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.12-RC.0...@entur/datepicker@10.0.12) (2025-01-14)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94-RC.0` → `^0.2.94` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-2025-01-14))
- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/form:** `^8.1.9-RC.0` → `^8.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#819-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/modal:** `^1.7.58-RC.0` → `^1.7.58` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1758-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/tooltip:** `^5.1.5-RC.0` → `^5.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [10.0.12-RC.0](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.11...@entur/datepicker@10.0.12-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.93` → `^0.2.94-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-rc0-2025-01-09))
- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/form:** `^8.1.8` → `^8.1.9-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/form/CHANGELOG.md#819-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/modal:** `^1.7.57` → `^1.7.58-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/modal/CHANGELOG.md#1758-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/tooltip:** `^5.1.4` → `^5.1.5-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [10.0.11](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.10...@entur/datepicker@10.0.11) (2024-12-06)

**Note:** Version bump only for package @entur/datepicker

## [10.0.10](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.9...@entur/datepicker@10.0.10) (2024-11-20)

**Note:** Version bump only for package @entur/datepicker

## [10.0.9](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.8...@entur/datepicker@10.0.9) (2024-11-12)

**Note:** Version bump only for package @entur/datepicker

## [10.0.8](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.7...@entur/datepicker@10.0.8) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [10.0.7](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.6...@entur/datepicker@10.0.7) (2024-10-16)

### Bug Fixes

- **datepicker:** fix styling for disabled datepicker ([089597f](https://github.com/entur/design-system/commits/089597fa29f30bb6fd4c7bd49e09305c7d52e4ce))

## [10.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.4...@entur/datepicker@10.0.6) (2024-10-03)

### Bug Fixes

- **datepicker:** incorrect width for datepicker when feedback text is longer than input field ([b0eacef](https://github.com/entur/design-system/commits/b0eacef23491c5d7dc8bd16b53842c508e6fce07))

## [10.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.4...@entur/datepicker@10.0.5) (2024-09-23)

### Bug Fixes

- **datepicker:** incorrect width for datepicker when feedback text is longer than input field ([5ce28bb](https://github.com/entur/design-system/commits/5ce28bbc512c25b109d56d6fe9f129d9911d8358))

## [10.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.3...@entur/datepicker@10.0.4) (2024-09-19)

**Note:** Version bump only for package @entur/datepicker

## [10.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.2...@entur/datepicker@10.0.3) (2024-09-10)

**Note:** Version bump only for package @entur/datepicker

## [10.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.1...@entur/datepicker@10.0.2) (2024-08-28)

**Note:** Version bump only for package @entur/datepicker

## [10.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@10.0.0...@entur/datepicker@10.0.1) (2024-08-12)

**Note:** Version bump only for package @entur/datepicker

# [10.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.13...@entur/datepicker@10.0.0) (2024-07-11)

### Bug Fixes

- **datepicker:** make date- and timepicker work with improved base form control ([862c0d4](https://github.com/entur/design-system/commits/862c0d477fa43b3eeeebf2369d60183e83c42215))

### BREAKING CHANGES

- **datepicker:** Some wrappers and styling classes are removed.|If you override internal styling classes, make sure
  the look as expected after this update!

## [9.4.13](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.12...@entur/datepicker@9.4.13) (2024-07-11)

**Note:** Version bump only for package @entur/datepicker

## [9.4.12](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.11...@entur/datepicker@9.4.12) (2024-06-24)

### Performance Improvements

- **datepicker:** small fixes to datepicker ([b73467b](https://github.com/entur/design-system/commits/b73467be00a4dfce38bc0c775dff9a77e6fd5ff6))

## [9.4.11](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.10...@entur/datepicker@9.4.11) (2024-06-11)

### Bug Fixes

- limit datepicker popover layout shifts ([76db444](https://github.com/entur/design-system/commits/76db4449348119b2c202e34a9f1dcc1b7cb9bf0d))

### Performance Improvements

- **datepicker:** upgrade floating-ui ([01372b6](https://github.com/entur/design-system/commits/01372b6222a38f69a11834cf39bcb011ef730780))

## [9.4.10](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.9...@entur/datepicker@9.4.10) (2024-05-29)

**Note:** Version bump only for package @entur/datepicker

## [9.4.9](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.8...@entur/datepicker@9.4.9) (2024-05-21)

**Note:** Version bump only for package @entur/datepicker

## [9.4.8](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.7...@entur/datepicker@9.4.8) (2024-05-13)

**Note:** Version bump only for package @entur/datepicker

## [9.4.7](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.6...@entur/datepicker@9.4.7) (2024-05-07)

**Note:** Version bump only for package @entur/datepicker

## [9.4.6](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.5...@entur/datepicker@9.4.6) (2024-05-06)

**Note:** Version bump only for package @entur/datepicker

## [9.4.5](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.4...@entur/datepicker@9.4.5) (2024-04-24)

**Note:** Version bump only for package @entur/datepicker

## [9.4.4](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.3...@entur/datepicker@9.4.4) (2024-04-22)

**Note:** Version bump only for package @entur/datepicker

## [9.4.3](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.2...@entur/datepicker@9.4.3) (2024-04-18)

**Note:** Version bump only for package @entur/datepicker

## [9.4.2](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.1...@entur/datepicker@9.4.2) (2024-04-18)

**Note:** Version bump only for package @entur/datepicker

## [9.4.1](https://github.com/entur/design-system/compare/@entur/datepicker@9.4.0...@entur/datepicker@9.4.1) (2024-04-12)

**Note:** Version bump only for package @entur/datepicker

# [9.4.0](https://github.com/entur/design-system/compare/@entur/datepicker@9.3.4...@entur/datepicker@9.4.0) (2024-04-11)

### Features

- **datepicker:** add new VariantType and deprecate the old ones ([606e788](https://github.com/entur/design-system/commits/606e7887abb61196d347f6acd6e0d1c110441665))

## [9.3.4](https://github.com/entur/design-system/compare/@entur/datepicker@9.3.3...@entur/datepicker@9.3.4) (2024-04-10)

### Bug Fixes

- **datepicker utils:** conserve milliseconds when converting date and time objects ([98c89c9](https://github.com/entur/design-system/commits/98c89c9de669809c1e0d176f1e76bbd26a72cb3a))
- **datepicker utils:** fix incorrect handling of dates with two-digit years and no timezone ([a27e449](https://github.com/entur/design-system/commits/a27e449a889be5ed1e11a50ed6e662bd7f7f5fd5))
- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [9.3.3](https://github.com/entur/design-system/compare/@entur/datepicker@9.3.2...@entur/datepicker@9.3.3) (2024-03-27)

**Note:** Version bump only for package @entur/datepicker

## [9.3.2](https://github.com/entur/design-system/compare/@entur/datepicker@9.3.1...@entur/datepicker@9.3.2) (2024-03-25)

**Note:** Version bump only for package @entur/datepicker

## [9.3.1](https://github.com/entur/design-system/compare/@entur/datepicker@9.3.0...@entur/datepicker@9.3.1) (2024-03-21)

**Note:** Version bump only for package @entur/datepicker

# [9.3.0](https://github.com/entur/design-system/compare/@entur/datepicker@9.2.0...@entur/datepicker@9.3.0) (2024-03-15)

### Bug Fixes

- **calendar:** fix error with locale prop not being applied correctly ([fdd442d](https://github.com/entur/design-system/commits/fdd442d5b010bd611453c687e40ff405cc15c770))

### Features

- **datepicker:** add new props 'showWeekNumbers' and 'weekNumberHeader' ([f7c2766](https://github.com/entur/design-system/commits/f7c2766847008223726dd9bee9ec8e251e000e57))

# [9.2.0](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.6...@entur/datepicker@9.2.0) (2024-03-06)

### Features

- **calendar:** add classNameForDate prop to DatePicker and Calendar ([702d2d5](https://github.com/entur/design-system/commits/702d2d5bcc5d8e36fba853426c5b964844b64872))
- **datepicker:** add ariaLabelForDate prop to DatePicker and Calendar ([767136b](https://github.com/entur/design-system/commits/767136bd249f360c7aaa59466f9a938f1469994a))

## [9.1.6](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.5...@entur/datepicker@9.1.6) (2024-02-22)

### Bug Fixes

- **datepicker:** fix feedback and variant prop not working correctly ([ca56175](https://github.com/entur/design-system/commits/ca561754a9398472416344f7c0206e1782a749e6))
- **timepicker:** fix feedback text not displayed correctly ([517309e](https://github.com/entur/design-system/commits/517309e86add2eef7fe69fb42669de27287bc82c))
- **timepicker:** improve screen reader accesibility ([b148514](https://github.com/entur/design-system/commits/b148514101e00e55f38f1644c9a31515ef5ad002))

## [9.1.5](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.4...@entur/datepicker@9.1.5) (2024-02-12)

**Note:** Version bump only for package @entur/datepicker

## [9.1.4](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.3...@entur/datepicker@9.1.4) (2024-02-01)

**Note:** Version bump only for package @entur/datepicker

## [9.1.3](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.2...@entur/datepicker@9.1.3) (2024-01-24)

**Note:** Version bump only for package @entur/datepicker

## [9.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.1...@entur/datepicker@9.1.2) (2024-01-08)

### Bug Fixes

- **iconbutton:** replaces border with outline ([ad8a877](https://github.com/entur/design-system/commits/ad8a877400388e5983263397791d81afec5b2212))

## [9.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@9.1.0...@entur/datepicker@9.1.1) (2023-12-22)

**Note:** Version bump only for package @entur/datepicker

# [9.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@9.0.3...@entur/datepicker@9.1.0) (2023-12-18)

### Features

- **datepicker:** add new prop forcedReturnType ([7967442](https://github.com/entur/design-system/commits/79674421db100b8da96a4327bb0b1b90bdde1917))

## [9.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@9.0.2...@entur/datepicker@9.0.3) (2023-12-11)

**Note:** Version bump only for package @entur/datepicker

## [9.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@9.0.0...@entur/datepicker@9.0.1) (2023-12-04)

**Note:** Version bump only for package @entur/datepicker

# [9.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.7...@entur/datepicker@9.0.0) (2023-11-16)

### Bug Fixes

- **datefield:** fix disabled state in DateField ([ba5a279](https://github.com/entur/design-system/commits/ba5a27971617c3e7893b716ba9d81e7aa2480da2))
- **datepicker utils:** add support for null value in datepicker util functions ([76220f7](https://github.com/entur/design-system/commits/76220f7e2619a77450dcb72d89db80c0072f79b4))
- **datepicker:** fix modal calendar not working on touch screens ([bf38dc0](https://github.com/entur/design-system/commits/bf38dc0018f7c52415719704125b0d06fb48b7b9))
- **datepicker:** fix value not visually updating when set to null ([75ded17](https://github.com/entur/design-system/commits/75ded176796a443839b6d00bcfca7915831fe5a9))
- **timepicker:** fix unpredictable behaviour when inputing text in time picker ([1a65c99](https://github.com/entur/design-system/commits/1a65c9905cc4df4421a8b2bdac6e1116d5f4d980))

### Features

- **datepicker:** make maxDate and minDate inclusive ([99475e0](https://github.com/entur/design-system/commits/99475e04bec140263a9d83c1fcca773d5fd0fe3a))

### BREAKING CHANGES

- **datepicker:** maxDate is now inclusive and might need changes to not include one extra day.
- **datepicker utils:** nativeDateToDateValue, nativeDateToTimeValue, timeOrDateValueToNativeDate may now return null

## [8.1.7](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.6...@entur/datepicker@8.1.7) (2023-10-30)

**Note:** Version bump only for package @entur/datepicker

## [8.1.6](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.5...@entur/datepicker@8.1.6) (2023-10-23)

**Note:** Version bump only for package @entur/datepicker

## [8.1.5](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.4...@entur/datepicker@8.1.5) (2023-10-20)

### Bug Fixes

- **datepicker:** fix height bug ([9eb7d4c](https://github.com/entur/design-system/commits/9eb7d4cb71f439cd60c46d203453e657f4239295))

## [8.1.4](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.3...@entur/datepicker@8.1.4) (2023-10-11)

**Note:** Version bump only for package @entur/datepicker

## [8.1.3](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.2...@entur/datepicker@8.1.3) (2023-10-11)

**Note:** Version bump only for package @entur/datepicker

## [8.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.1...@entur/datepicker@8.1.2) (2023-10-06)

**Note:** Version bump only for package @entur/datepicker

## [8.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.0...@entur/datepicker@8.1.1) (2023-10-06)

**Note:** Version bump only for package @entur/datepicker

# [8.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.17...@entur/datepicker@8.1.0) (2023-09-29)

### Bug Fixes

- **simple time picker:** change width for field and add left adjustment option for clock icon ([5912064](https://github.com/entur/design-system/commits/591206423c7ed50f782626b1c71b753c901a874a))
- **simple time picker:** clean up props and add padding prop ([3fd4077](https://github.com/entur/design-system/commits/3fd407707d371399dbf3678ec92b4517b3257e26))
- **simple time picker:** fix wrong type for append and prepend ([2fdb561](https://github.com/entur/design-system/commits/2fdb5611a2827e0eef6cf82a2e45e5990e3f98f3))

### Features

- **datepicker:** add new SimpleTimePicker component ([80fac4d](https://github.com/entur/design-system/commits/80fac4da489fe7cfee8e3accc7c1228042264123))

## [8.0.17](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.13...@entur/datepicker@8.0.17) (2023-09-25)

**Note:** Version bump only for package @entur/datepicker

## [8.0.16](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.13...@entur/datepicker@8.0.16) (2023-09-25)

**Note:** Version bump only for package @entur/datepicker

## [8.0.15](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.15-beta.0...@entur/datepicker@8.0.15) (2023-09-12)

**Note:** Version bump only for package @entur/datepicker

## [8.0.15-beta.0](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.14...@entur/datepicker@8.0.15-beta.0) (2023-09-12)

**Note:** Version bump only for package @entur/datepicker

## [8.0.14](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.13...@entur/datepicker@8.0.14) (2023-09-08)

**Note:** Version bump only for package @entur/datepicker

## [8.0.13](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.12...@entur/datepicker@8.0.13) (2023-09-08)

**Note:** Version bump only for package @entur/datepicker

## [8.0.12](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.11...@entur/datepicker@8.0.12) (2023-08-28)

### Bug Fixes

- **datepicker:** add check for window width being undefined ([6c608c9](https://github.com/entur/design-system/commits/6c608c94593310053a590b96a1754ae27438cab8))

# [8.1.0-beta.2](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.0-beta.1...@entur/datepicker@8.1.0-beta.2) (2023-08-25)

### Bug Fixes

- **simple time picker:** change width for field and add left adjustment option for clock icon ([c0e6fe3](https://github.com/entur/design-system/commits/c0e6fe392eb33f3975db3e65152a514c58074982))

# [8.1.0-beta.1](https://github.com/entur/design-system/compare/@entur/datepicker@8.1.0-beta.0...@entur/datepicker@8.1.0-beta.1) (2023-08-22)

### Bug Fixes

- **simple time picker:** clean up props and add padding prop ([aaf7585](https://github.com/entur/design-system/commits/aaf7585c6a8938daaa5102708674e7691ea6ce50))

# [8.1.0-beta.0](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.11...@entur/datepicker@8.1.0-beta.0) (2023-08-21)

### Features

- **datepicker:** add new SimpleTimePicker component ([561a9a5](https://github.com/entur/design-system/commits/561a9a5de79f33ad12eabfa766730c3bc0a64f17))

## [8.0.10](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.9...@entur/datepicker@8.0.10) (2023-08-10)

**Note:** Version bump only for package @entur/datepicker

## [8.0.9](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.8...@entur/datepicker@8.0.9) (2023-08-09)

**Note:** Version bump only for package @entur/datepicker

## [8.0.8](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.7...@entur/datepicker@8.0.8) (2023-07-19)

**Note:** Version bump only for package @entur/datepicker

## [8.0.7](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.6...@entur/datepicker@8.0.7) (2023-07-19)

**Note:** Version bump only for package @entur/datepicker

## [8.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.5...@entur/datepicker@8.0.6) (2023-07-18)

**Note:** Version bump only for package @entur/datepicker

## [8.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.4...@entur/datepicker@8.0.5) (2023-05-11)

**Note:** Version bump only for package @entur/datepicker

## [8.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.3...@entur/datepicker@8.0.4) (2023-04-28)

**Note:** Version bump only for package @entur/datepicker

## [8.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.2...@entur/datepicker@8.0.3) (2023-04-24)

**Note:** Version bump only for package @entur/datepicker

## [8.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.1...@entur/datepicker@8.0.2) (2023-04-21)

**Note:** Version bump only for package @entur/datepicker

## [8.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@8.0.0...@entur/datepicker@8.0.1) (2023-04-17)

**Note:** Version bump only for package @entur/datepicker

# [8.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.3...@entur/datepicker@8.0.0) (2023-04-13)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([5c247f9](https://github.com/entur/design-system/commits/5c247f952d8dc00b2a17bc7a1ef83dcbcc4c7c71))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

# [7.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.3...@entur/datepicker@7.0.0) (2023-04-05)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([5c247f9](https://github.com/entur/design-system/commits/5c247f952d8dc00b2a17bc7a1ef83dcbcc4c7c71))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

# [6.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.3...@entur/datepicker@6.0.0) (2023-04-04)

### Bug Fixes

- **timepicker:** fix typings for selectedTime and onChange-props ([a29cd4c](https://github.com/entur/design-system/commits/a29cd4c9f8ac0115a48fac1ff85a072d3a3393d5))

### BREAKING CHANGES

- **timepicker:** ref prop has changed name to inputProp

## [5.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.2...@entur/datepicker@5.0.3) (2023-04-03)

**Note:** Version bump only for package @entur/datepicker

## [5.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.1...@entur/datepicker@5.0.2) (2023-04-03)

### Bug Fixes

- **datepicker:** fix crash when initial value is null with showTime and a date is selected from cale ([a918719](https://github.com/entur/design-system/commits/a9187196cd3156f0cb0a731b305db3f2d661ed6f))

## [5.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@5.0.0...@entur/datepicker@5.0.1) (2023-04-03)

**Note:** Version bump only for package @entur/datepicker

# [5.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.10...@entur/datepicker@5.0.0) (2023-03-27)

### Features

- add exported types from @internationalized/date ([1c73071](https://github.com/entur/design-system/commits/1c73071d95da12029f8a56172b4ec370b44fcb38))
- **datepicker utils:** split js date util function into separate functions for date and time conver ([d4c06a4](https://github.com/entur/design-system/commits/d4c06a4647305ffccb96c2704a75e4aa50da451b))

### BREAKING CHANGES

- **datepicker utils:** the function names as well as their api has changed and requires manual changes to work

## [4.0.10](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.9...@entur/datepicker@4.0.10) (2023-03-27)

**Note:** Version bump only for package @entur/datepicker

## [4.0.9](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.8...@entur/datepicker@4.0.9) (2023-03-15)

**Note:** Version bump only for package @entur/datepicker

## [4.0.8](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.7...@entur/datepicker@4.0.8) (2023-03-13)

**Note:** Version bump only for package @entur/datepicker

## [4.0.7](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.6...@entur/datepicker@4.0.7) (2023-03-07)

**Note:** Version bump only for package @entur/datepicker

## [4.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.5...@entur/datepicker@4.0.6) (2023-03-03)

**Note:** Version bump only for package @entur/datepicker

## [4.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.4...@entur/datepicker@4.0.5) (2023-02-17)

**Note:** Version bump only for package @entur/datepicker

## [4.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.1...@entur/datepicker@4.0.4) (2023-02-17)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [4.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.1...@entur/datepicker@4.0.3) (2023-02-15)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [4.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.1...@entur/datepicker@4.0.2) (2023-02-09)

### Performance Improvements

- **sass:** change from node-sass to dart-sass ([390a77f](https://github.com/entur/design-system/commits/390a77f0c28e9da56642d80dded2293d86ab65b2))

## [4.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@4.0.0...@entur/datepicker@4.0.1) (2023-02-02)

**Note:** Version bump only for package @entur/datepicker

# [4.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.10...@entur/datepicker@4.0.0) (2022-10-26)

### Features

- **datepicker:** add modal view for calendar when using small screen widths ([05d9325](https://github.com/entur/design-system/commits/05d9325a83dbc8d7d2e62050e7d6bbecbe2f665e))
- **calendar:** add new calendar component ([6cd168c](https://github.com/entur/design-system/commits/6cd168caf3d2e634fc2248abe728ab6a91e44ef8))
- **date field:** add new date field component ([3f1348d](https://github.com/entur/design-system/commits/3f1348d53e0d7dc5381f613633791bcd7565689e))
- **datepicker:** add new datepicker component ([7d53075](https://github.com/entur/design-system/commits/7d5307509bfc3f7d6bf00d47be80eef6550404fb))

### BREAKING CHANGES

- **datepicker:** complete rewrite

## [3.0.10](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.9...@entur/datepicker@3.0.10) (2023-01-19)

**Note:** Version bump only for package @entur/datepicker

## [3.0.9](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.6...@entur/datepicker@3.0.9) (2022-12-09)

**Note:** Version bump only for package @entur/datepicker

## [3.0.8](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.7...@entur/datepicker@3.0.8) (2022-11-24)

**Note:** Version bump only for package @entur/datepicker

## [3.0.7](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.6...@entur/datepicker@3.0.7) (2022-10-31)

**Note:** Version bump only for package @entur/datepicker

## [3.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.5...@entur/datepicker@3.0.6) (2022-10-31)

**Note:** Version bump only for package @entur/datepicker

## [3.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.4...@entur/datepicker@3.0.5) (2022-10-31)

**Note:** Version bump only for package @entur/datepicker

## [3.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.3...@entur/datepicker@3.0.4) (2022-10-20)

**Note:** Version bump only for package @entur/datepicker

## [3.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.2...@entur/datepicker@3.0.3) (2022-10-20)

**Note:** Version bump only for package @entur/datepicker

## [3.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.1...@entur/datepicker@3.0.2) (2022-10-12)

**Note:** Version bump only for package @entur/datepicker

## [3.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@3.0.0...@entur/datepicker@3.0.1) (2022-09-27)

**Note:** Version bump only for package @entur/datepicker

# [3.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@2.1.3...@entur/datepicker@3.0.0-alpha.1) (2022-09-06)

### Bug Fixes

- **timepicker:** fix bugs with disabled state in new TimePicker ([b82a9ca](https://github.com/entur/design-system/commits/b82a9ca2bfb9611b07c8f244035a5309438555e2))

### Features

- **native time picker:** update native timepicker with small tweaks ([9d72bf7](https://github.com/entur/design-system/commits/9d72bf79951aed9b236fb55a007fc96d019b9c46))
- **timepicker:** add new timepicker component using react-aria ([cd90a09](https://github.com/entur/design-system/commits/cd90a092de72ebf1cf1cef61147ada5f42fb67b4))
- **timepicker utils:** add utility functions for converting between TimeValue and JS Date ([f5ee77e](https://github.com/entur/design-system/commits/f5ee77e9b3666816bda82b7e0deceaf27672f536))

### BREAKING CHANGES

- **native time picker:** disableLabelAnimation prop has been removed (is always true now)
- **timepicker:** This is a complete rewrite. Changes in the API will need to be accounted for when using this new
  version

## [2.1.3](https://github.com/entur/design-system/compare/@entur/datepicker@2.1.2...@entur/datepicker@2.1.3) (2022-08-31)

**Note:** Version bump only for package @entur/datepicker

## [2.1.2](https://github.com/entur/design-system/compare/@entur/datepicker@2.1.1...@entur/datepicker@2.1.2) (2022-08-24)

**Note:** Version bump only for package @entur/datepicker

## [2.1.1](https://github.com/entur/design-system/compare/@entur/datepicker@2.1.0...@entur/datepicker@2.1.1) (2022-08-12)

**Note:** Version bump only for package @entur/datepicker

# [2.1.0](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.9...@entur/datepicker@2.1.0) (2022-08-09)

### Bug Fixes

- **datepicker:** fix current date read wrong on screen reader for mac ([2162571](https://github.com/entur/design-system/commits/21625715db0b121c977cdd36e60a014af91f3a01))
- **datepicker:** fix focus change to calendar not working when no date is selected ([a429843](https://github.com/entur/design-system/commits/a4298437d344a36e77eb1ee6a34af7b04c61e036))
- **datepicker:** fix focus handling for screen readers when using calendar GUI ([be698b3](https://github.com/entur/design-system/commits/be698b317748d9f9d6b2da0a9ba5d0a68c2e7a48))
- **datepicker:** fix selected date outside of month colour ([36bd1c0](https://github.com/entur/design-system/commits/36bd1c041867e8959702ce257d515c149a67b2e9))
- **datepicker:** misc fixes for datepicker when using screen reader ([d076cff](https://github.com/entur/design-system/commits/d076cffb01ac2b04369aff2f8abb6c3a27bcd3cc))

### Features

- **datepicker:** add alert for screenreader when invalid date is inputed ([f21a0d9](https://github.com/entur/design-system/commits/f21a0d9a50eb83ce8e7ae0acc876d2a465ea42d0))
- **datepicker:** add screen reader labels and props for the labels ([da0617f](https://github.com/entur/design-system/commits/da0617f829e4ada05ff0b85f1eb4e8e8950e9fe5))

## [2.0.9](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.8...@entur/datepicker@2.0.9) (2022-08-09)

**Note:** Version bump only for package @entur/datepicker

## [2.0.8](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.7...@entur/datepicker@2.0.8) (2022-07-05)

**Note:** Version bump only for package @entur/datepicker

## [2.0.7](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.6...@entur/datepicker@2.0.7) (2022-06-28)

**Note:** Version bump only for package @entur/datepicker

## [2.0.6](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.5...@entur/datepicker@2.0.6) (2022-06-24)

**Note:** Version bump only for package @entur/datepicker

## [2.0.5](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.4...@entur/datepicker@2.0.5) (2022-06-02)

### Bug Fixes

- **datepicker:** make keyboard navigation in datepicker more accessible ([ec7be40](https://github.com/entur/design-system/commits/ec7be4018bfbdab9da48b996e83968297c6d4f4b))

## [2.0.4](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.3...@entur/datepicker@2.0.4) (2022-05-13)

**Note:** Version bump only for package @entur/datepicker

## [2.0.3](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.2...@entur/datepicker@2.0.3) (2022-05-04)

### Bug Fixes

- **datepicker:** fix form being submitted on clicking month change buttons ([6c3a32d](https://github.com/entur/design-system/commits/6c3a32de335a07c0ebbe06e2c7107a9c08cc7135))

## [2.0.2](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.1...@entur/datepicker@2.0.2) (2022-04-27)

**Note:** Version bump only for package @entur/datepicker

## [2.0.1](https://github.com/entur/design-system/compare/@entur/datepicker@2.0.0...@entur/datepicker@2.0.1) (2022-04-20)

**Note:** Version bump only for package @entur/datepicker

# [2.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@1.0.0...@entur/datepicker@2.0.0) (2022-04-19)

### Bug Fixes

- **datepicker:** fix validation in datepicker breaking if other locale than nb is used ([aa13c15](https://github.com/entur/design-system/commits/aa13c15ff76afe8946aec40c87992e564626dcdb))

### BREAKING CHANGES

- **datepicker:** locale prop is changed to only accept a date-fns Locale object, previously a string was also
  accepted

# [1.0.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.6...@entur/datepicker@1.0.0) (2022-04-13)

### Features

- **datepicker:** add custom header to datepicker ([6c9c863](https://github.com/entur/design-system/commits/6c9c8636a4eec59b86db928aceb9e4e01c1fa07e))
- **datepicker:** rewrite custom input in datepicker to use TextField component ([3cc2e51](https://github.com/entur/design-system/commits/3cc2e51948080f21b0ec343c06e886b8d285ffbc))
- **datepicker:** rewrite styling for datepicker calendar popover ([3f10c85](https://github.com/entur/design-system/commits/3f10c85aceb02f46d93035ee6b7a9f9e8b26d024))
- **datepicker:** rewrite validation logic for datepicker ([db25f30](https://github.com/entur/design-system/commits/db25f30f009c32018d3707ac53cca2c6f30e9f0a))

### BREAKING CHANGES

- **datepicker:** - selectedDate is now a required prop

* Complete rewrite of component may have introduced unnoticed bugs

- **datepicker:** - Calendar button design has changed

* Complete rewrite of component may have introduced unnoticed bugs

- **datepicker:** Complete rewrite of component may have introduced unnoticed bugs
- **datepicker:** Complete rewrite of component may have introduced unnoticed bugs

## [0.11.6](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.5...@entur/datepicker@0.11.6) (2022-03-24)

### Bug Fixes

- **datepicker:** manual input should respect validation with regards to minDate and maxDate ([cb2eecd](https://github.com/entur/design-system/commits/cb2eecd71a962494a0414ce68a544d03bbccfbca))

## [0.11.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.4...@entur/datepicker@0.11.5) (2022-03-17)

### Bug Fixes

- **datepicker:** fix visuals not updating when changing selectedDate prop ([c6882ad](https://github.com/entur/design-system/commits/c6882ad4629282797faf16f597e26c18284440af))

## [0.11.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.3...@entur/datepicker@0.11.4) (2022-03-14)

**Note:** Version bump only for package @entur/datepicker

## [0.11.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.2...@entur/datepicker@0.11.3) (2022-03-08)

### Bug Fixes

- **datepicker:** change feedback and variant prop to work as in 0.10.8 ([af84259](https://github.com/entur/design-system/commits/af842597395c4279bc502b04de9e84cc3a2db3ab))

### Reverts

- Revert "chore(release): publish" ([cb0b756](https://github.com/entur/design-system/commits/cb0b75692eeb5614317b333dc0b0437e68a6b6cf))

## [0.11.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.1...@entur/datepicker@0.11.2) (2022-03-01)

**Note:** Version bump only for package @entur/datepicker

## [0.11.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.11.0...@entur/datepicker@0.11.1) (2022-02-14)

### Bug Fixes

- **datepicker:** fix default value for date not working ([283734a](https://github.com/entur/design-system/commits/283734af696c1ed5ddb13232c8a7c3a4916551b0))

# [0.11.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.8...@entur/datepicker@0.11.0) (2022-02-09)

### Features

- **date picker:** add visual date validation to date picker and hideCalendar prop ([aae7cbf](https://github.com/entur/design-system/commits/aae7cbfe4e02c1e5ebc676c1e083f74c54bafbbb))

### BREAKING CHANGES

- **date picker:** - Validation icon introduces visual changes. Use hideFeedback to remove.

* dateFormat prop removed

## [0.10.8](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.7...@entur/datepicker@0.10.8) (2022-01-21)

**Note:** Version bump only for package @entur/datepicker

## [0.10.7](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.6...@entur/datepicker@0.10.7) (2022-01-05)

**Note:** Version bump only for package @entur/datepicker

## [0.10.6](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.5...@entur/datepicker@0.10.6) (2021-12-10)

**Note:** Version bump only for package @entur/datepicker

## [0.10.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.4...@entur/datepicker@0.10.5) (2021-11-17)

### Bug Fixes

- **nativedatepicker:** fix label position bug ([dfa18f4](https://github.com/entur/design-system/commits/dfa18f4cbac6e19a2e093f04d447c25b6956bf6d))
- **timepicker:** adjust styling of arrow buttons ([4f23bbc](https://github.com/entur/design-system/commits/4f23bbc0b7907e59bad8679a98ea0be622423658))

## [0.10.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.3...@entur/datepicker@0.10.4) (2021-10-25)

**Note:** Version bump only for package @entur/datepicker

## [0.10.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.2...@entur/datepicker@0.10.3) (2021-10-18)

### Bug Fixes

- **datepicker:** adjust month button color ([f043577](https://github.com/entur/design-system/commits/f043577e981ba00fc6df48529b5687e8c6a20085))
- **datepicker:** improve id prop usage ([4a5bca9](https://github.com/entur/design-system/commits/4a5bca9064f2623a038a86a414ca5494fc246f59))
- **timepicker:** add hover-styling for arrow buttons ([960bdff](https://github.com/entur/design-system/commits/960bdffc1af52af92d549b4b514209f04f7c8c36))

## [0.10.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.1...@entur/datepicker@0.10.2) (2021-09-23)

**Note:** Version bump only for package @entur/datepicker

## [0.10.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.10.0...@entur/datepicker@0.10.1) (2021-09-13)

### Bug Fixes

- **datepicker:** fix feedback prop not rendering text ([620ccfd](https://github.com/entur/design-system/commits/620ccfd578d7acaa2e47738fe56f42a26de094e0))

# [0.10.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.9.3...@entur/datepicker@0.10.0) (2021-09-07)

### Bug Fixes

- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))
- **datepicker:** fix classname prop ([6e85e91](https://github.com/entur/design-system/commits/6e85e916b25bab0264871b22182a9a5c4079dce9))
- **datepicker:** update dependencies ([58ce892](https://github.com/entur/design-system/commits/58ce89230a339178c557680138bb5801e65780e8))
- **timepicker:** remove prepend prop ([fb8ad76](https://github.com/entur/design-system/commits/fb8ad7667cedf97b1f7bdf0d7bb59c4e1ab10b84))

### Features

- **datepicker:** add hideCalendarButton prop ([5228910](https://github.com/entur/design-system/commits/5228910eff6ce09632ecd466bda326014f576fe9))

### BREAKING CHANGES

- **timepicker:** prepend prop is no longer supported for timepicker

## [0.9.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.9.2...@entur/datepicker@0.9.3) (2021-08-13)

### Bug Fixes

- **datepicker:** fix issues with locale and weeklabel prop ([8a0ec92](https://github.com/entur/design-system/commits/8a0ec92b7026a828b99d40dcdf6463555429b467))
- **datepicker:** update datepicker dependency ([e58c5a5](https://github.com/entur/design-system/commits/e58c5a51066d97fdd193708bd50dc1a344fc5265))

## [0.9.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.9.1...@entur/datepicker@0.9.2) (2021-07-16)

### Bug Fixes

- **datepicker:** open calendar button is now type="button" ([a778341](https://github.com/entur/design-system/commits/a7783419045912e361506092a5e493c521789406))

## [0.9.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.9.0...@entur/datepicker@0.9.1) (2021-07-16)

### Bug Fixes

- **datepicker:** adjust styling of dates in calendar ([1a68332](https://github.com/entur/design-system/commits/1a68332ae769a2bc991f8a4d0e93cd5d903a5303))
- **datepicker:** change calendar icon import name change ([d9ed6a1](https://github.com/entur/design-system/commits/d9ed6a1339537a631cc4126e0f909eb2daa7e0f1))

# [0.9.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.6...@entur/datepicker@0.9.0) (2021-07-07)

### Bug Fixes

- **datepicker:** add support for data cy ([b22129e](https://github.com/entur/design-system/commits/b22129e402853e448890238cc2e60a61f834010f))
- **datepicker:** improve internal structure and style ([30b411b](https://github.com/entur/design-system/commits/30b411bdd969f47d8d4e3f08093cbfb7b1a3d9e5))
- **datepicker:** update dependency for types ([b65a58e](https://github.com/entur/design-system/commits/b65a58ecdf317888b19facc6b88a9592b99641cc))

### Features

- **datepicker:** datepicker with calendar button and styling overhaul ([c049398](https://github.com/entur/design-system/commits/c049398cb6d96acbae3fcb0f12fd61f71a3c60a9))

## [0.8.6](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.5...@entur/datepicker@0.8.6) (2021-06-25)

### Bug Fixes

- update dependencies ([30ebcbd](https://github.com/entur/design-system/commits/30ebcbdbcf6acdf31130c8b30bce2dc7163592d0))

## [0.8.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.4...@entur/datepicker@0.8.5) (2021-06-04)

### Bug Fixes

- **datepicker:** fix disabled prop ([13952f7](https://github.com/entur/design-system/commits/13952f7ea1c7acdc922057ffd6011890fd78d4bb))
- **datepicker:** reduce internal padding ([1b0d79c](https://github.com/entur/design-system/commits/1b0d79cc1dd4ce5ca10c77af4e0635900bda4f54))
- **timepicker:** fix disabled prop ([ea40de6](https://github.com/entur/design-system/commits/ea40de6eaaa829ede67070e9504da376d0c41123))
- **timepicker:** reduce internal padding ([0e19c8d](https://github.com/entur/design-system/commits/0e19c8d58d8f88b7d7b1a7763b5c4c59fbb4d319))

## [0.8.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.3...@entur/datepicker@0.8.4) (2021-05-26)

### Bug Fixes

- **datepicker:** improve defaults for dateformat prop ([da95ded](https://github.com/entur/design-system/commits/da95ded77314aa1e929b550afaabc6dea4d3f37a))

## [0.8.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.2...@entur/datepicker@0.8.3) (2021-05-19)

**Note:** Version bump only for package @entur/datepicker

## [0.8.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.1...@entur/datepicker@0.8.2) (2021-05-05)

**Note:** Version bump only for package @entur/datepicker

## [0.8.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.8.0...@entur/datepicker@0.8.1) (2021-04-23)

### Bug Fixes

- **timepicker:** add type=button on timepicker arrow buttons ([aaa98a3](https://github.com/entur/design-system/commits/aaa98a351c2aed5ff6cb45f0e808b53f0ad1ba4f))
- **timepicker:** fix onblur not being called on blur ([bea36e1](https://github.com/entur/design-system/commits/bea36e1fc358a823e73d8d3cf3e6149449df842a))
- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

# [0.8.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.7.2...@entur/datepicker@0.8.0) (2021-04-09)

### Bug Fixes

- update datepicker dependency ([2f57daf](https://github.com/entur/design-system/commits/2f57daf567c9f665e5958b04311851c4aed4d74b))

### Features

- **timepicker:** remove dropdown and add time skip buttons ([59d7e55](https://github.com/entur/design-system/commits/59d7e55a50a6b3d8157a6cb432876c6810bdcf31))

## [0.7.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.7.1...@entur/datepicker@0.7.2) (2021-03-02)

**Note:** Version bump only for package @entur/datepicker

## [0.7.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.7.0...@entur/datepicker@0.7.1) (2021-02-17)

### Bug Fixes

- **date and timepicker:** fix usage of id and aria labelledby ([cc54924](https://github.com/entur/design-system/commits/cc549240ff4f4580b58832a2c4cd6ce6dcc7db9b))
- update styles from dependency to latest version ([eba5023](https://github.com/entur/design-system/commits/eba5023a64c1bede02b30209ee3faa44c0f49058))
- **datepicker:** lock dependency at newest version ([7461b71](https://github.com/entur/design-system/commits/7461b7174bd265a7fdd9a44bcad98c2c413b62ed))
- **datepicker:** update dependency for datepicker & timepicker ([51b3733](https://github.com/entur/design-system/commits/51b3733dc7f474807634a8d76cdd14f6dec6c959))
- **timepicker:** adjust height on timepicker list items ([a6ab9d0](https://github.com/entur/design-system/commits/a6ab9d0893afee5ccefbbb9f1942945611bd136f))

# [0.7.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.6.0...@entur/datepicker@0.7.0) (2021-02-05)

### Bug Fixes

- **timepicker:** adjust styling for timepicker list ([8327f50](https://github.com/entur/design-system/commits/8327f5088a00e2ee8a0478db18656a4c5153ab8c))

### Features

- **datepicker:** add support for prepend prop ([6027030](https://github.com/entur/design-system/commits/602703077e22bfe7b56d85388e4dbf55e7ad90fd))
- **timepicker:** add support for prepend prop ([aab70fa](https://github.com/entur/design-system/commits/aab70fa55e21de10bae4cff664ad4c526cab2cbb))

# [0.6.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.5.1...@entur/datepicker@0.6.0) (2021-01-29)

### Bug Fixes

- **datepicker:** changed to correct z-index for date / time pickers ([9cdf145](https://github.com/entur/design-system/commits/9cdf14549734a5592fc12782a191151b571721d0))
- **datepicker:** fix label position bug for async values ([8902190](https://github.com/entur/design-system/commits/8902190ead5725f0ca206262384fdc0b9007f43c))
- **datepicker:** fix linting error ([f49ed6c](https://github.com/entur/design-system/commits/f49ed6c1e3cf7cb571e992093a0de9f6d8192d96))
- **nativedatepicker:** fix label position for async values ([bc1cfff](https://github.com/entur/design-system/commits/bc1cfff98c11082bad99b438bc720b7f8085340b))
- **nativetimepicker:** fix label position for async values ([88f3201](https://github.com/entur/design-system/commits/88f320139d09e4cce231f53cc56aa65542a774e2))
- **timepicker:** fix label position bug for async values ([8d34a3c](https://github.com/entur/design-system/commits/8d34a3c6c387edd2f52f68f00e05c5c75754cfb8))
- **timepicker:** fix linting error ([e984c47](https://github.com/entur/design-system/commits/e984c4767da358c52395722466b9814ccd162b65))

### Features

- **datepicker:** add support to overwrite locale prop ([0874b2a](https://github.com/entur/design-system/commits/0874b2a5d18f7d55e94f21d5717e07b41281e1e8))
- **timepicker:** add support to overwrite default locale ([b7a4f46](https://github.com/entur/design-system/commits/b7a4f4606544f72f9c45f01e2fcd364d64db70ee))

## [0.5.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.5.0...@entur/datepicker@0.5.1) (2021-01-20)

**Note:** Version bump only for package @entur/datepicker

# [0.5.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.9...@entur/datepicker@0.5.0) (2021-01-13)

### Bug Fixes

- **nativetimepicker:** fix onchange bug ([c657561](https://github.com/entur/design-system/commits/c65756127b3f7b4d5e515b6718d95f80fe5071eb))
- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

### Features

- **datepicker:** add disable label animation prop ([118496c](https://github.com/entur/design-system/commits/118496c6b291778d8e23c17e38a0f822708ef052))
- **timepicker:** add disable label animation prop ([df55cae](https://github.com/entur/design-system/commits/df55cae3fdd31d51909916171138a9502b43081e))

## [0.4.9](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.8...@entur/datepicker@0.4.9) (2021-01-05)

### Bug Fixes

- **timepicker:** improve internal labelId usage ([3a799a3](https://github.com/entur/design-system/commits/3a799a3b30d09ac563df3c121801888bc2eb03fe))

## [0.4.8](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.7...@entur/datepicker@0.4.8) (2020-12-04)

### Bug Fixes

- **datepicker:** improve typings ([f591482](https://github.com/entur/design-system/commits/f591482f637515b3326769e0ab63a274a369de40))
- **nativedatepicker:** improve typings ([540a727](https://github.com/entur/design-system/commits/540a72746bf2904549ad9d0c5f9f3ddc0834823c))
- **nativetimepicker:** improve typings ([65ce080](https://github.com/entur/design-system/commits/65ce0804e934ae06196de9281b2d32a741350bbc))
- **timepicker:** improve typings ([75515c7](https://github.com/entur/design-system/commits/75515c750683e094a543bc158ee02048a08216ad))

## [0.4.7](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.6...@entur/datepicker@0.4.7) (2020-11-26)

### Bug Fixes

- **date/timepicker:** make lighter in contrast mode ([02d2ee8](https://github.com/entur/design-system/commits/02d2ee8074a4b7cd25839c00bf48afcb99de86da))

## [0.4.6](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.5...@entur/datepicker@0.4.6) (2020-11-10)

**Note:** Version bump only for package @entur/datepicker

## [0.4.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.4...@entur/datepicker@0.4.5) (2020-11-05)

**Note:** Version bump only for package @entur/datepicker

## [0.4.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.3...@entur/datepicker@0.4.4) (2020-10-28)

**Note:** Version bump only for package @entur/datepicker

## [0.4.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.2...@entur/datepicker@0.4.3) (2020-10-23)

**Note:** Version bump only for package @entur/datepicker

## [0.4.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.1...@entur/datepicker@0.4.2) (2020-10-16)

**Note:** Version bump only for package @entur/datepicker

## [0.4.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.4.0...@entur/datepicker@0.4.1) (2020-10-09)

**Note:** Version bump only for package @entur/datepicker

# [0.4.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.36...@entur/datepicker@0.4.0) (2020-10-09)

### Bug Fixes

- **datepicker:** improve a11y ([9035970](https://github.com/entur/design-system/commits/903597084f8b110d07c3550a5e3782422c27abd7))

### Features

- **datepicker:** add inputgroup props to component ([81f0fec](https://github.com/entur/design-system/commits/81f0fec76b089e13a5d781a7af82ea3201ef9a62))
- **nativedatepicker:** add input group props to nativedatepicker ([6f09ad3](https://github.com/entur/design-system/commits/6f09ad3fc09d976d0807bf2abc91f0763f02b654))
- **nativetimepicker:** add input group props to native time picker ([20d773f](https://github.com/entur/design-system/commits/20d773f63d5e2163f2091e1174490cbb2830386a))
- **timepicker:** add inputgroup props to timepicker ([41004ca](https://github.com/entur/design-system/commits/41004ca9d7ba8df2928486a73f699c6f475ad0bf))

### BREAKING CHANGES

- **nativedatepicker:** label is required
- **nativetimepicker:** label is required
- **timepicker:** label is required
- **datepicker:** label prop is required

## [0.3.36](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.35...@entur/datepicker@0.3.36) (2020-09-25)

**Note:** Version bump only for package @entur/datepicker

## [0.3.35](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.34...@entur/datepicker@0.3.35) (2020-09-14)

**Note:** Version bump only for package @entur/datepicker

## [0.3.34](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.33...@entur/datepicker@0.3.34) (2020-09-10)

**Note:** Version bump only for package @entur/datepicker

## [0.3.33](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.32...@entur/datepicker@0.3.33) (2020-09-02)

**Note:** Version bump only for package @entur/datepicker

## [0.3.32](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.31...@entur/datepicker@0.3.32) (2020-08-26)

### Bug Fixes

- **datepicker:** forward referencing for datepicker ([511aa8c](https://github.com/entur/design-system/commits/511aa8cf834347e1a18a0d5c576509c998b2c729))
- **timepicker:** forward referencing for timepicker ([6626315](https://github.com/entur/design-system/commits/66263155db7b8b03914d60f02d52824cdbbc0e61))

## [0.3.31](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.30...@entur/datepicker@0.3.31) (2020-08-20)

**Note:** Version bump only for package @entur/datepicker

## [0.3.30](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.29...@entur/datepicker@0.3.30) (2020-08-19)

**Note:** Version bump only for package @entur/datepicker

## [0.3.29](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.28...@entur/datepicker@0.3.29) (2020-08-14)

**Note:** Version bump only for package @entur/datepicker

## [0.3.28](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.27...@entur/datepicker@0.3.28) (2020-08-11)

**Note:** Version bump only for package @entur/datepicker

## [0.3.27](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.26...@entur/datepicker@0.3.27) (2020-07-24)

**Note:** Version bump only for package @entur/datepicker

## [0.3.26](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.25...@entur/datepicker@0.3.26) (2020-07-22)

**Note:** Version bump only for package @entur/datepicker

## [0.3.25](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.24...@entur/datepicker@0.3.25) (2020-07-16)

**Note:** Version bump only for package @entur/datepicker

## [0.3.24](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.23...@entur/datepicker@0.3.24) (2020-07-13)

**Note:** Version bump only for package @entur/datepicker

## [0.3.23](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.22...@entur/datepicker@0.3.23) (2020-07-09)

### Bug Fixes

- lock datepicker dependancy to avoid focus lock ([8ae96e9](https://github.com/entur/design-system/commits/8ae96e9d58c7a2441447c93a607f4f9e33d04f06))

## [0.3.22](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.21...@entur/datepicker@0.3.22) (2020-07-03)

**Note:** Version bump only for package @entur/datepicker

## [0.3.21](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.20...@entur/datepicker@0.3.21) (2020-06-17)

### Bug Fixes

- fix readonly styling for datepicker ([f0ed1e5](https://github.com/entur/design-system/commits/f0ed1e50a3e0c576e717df3faf4604e74f694d62))
- fix wrong definition of forward referencing ([e5cad92](https://github.com/entur/design-system/commits/e5cad92c59bc6453ab4dbe9a18c4c7e42dd7e00d))

## [0.3.20](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.19...@entur/datepicker@0.3.20) (2020-05-27)

**Note:** Version bump only for package @entur/datepicker

## [0.3.19](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.18...@entur/datepicker@0.3.19) (2020-05-26)

**Note:** Version bump only for package @entur/datepicker

## [0.3.18](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.17...@entur/datepicker@0.3.18) (2020-05-20)

**Note:** Version bump only for package @entur/datepicker

## [0.3.17](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.16...@entur/datepicker@0.3.17) (2020-04-27)

**Note:** Version bump only for package @entur/datepicker

## [0.3.16](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.15...@entur/datepicker@0.3.16) (2020-04-23)

**Note:** Version bump only for package @entur/datepicker

## [0.3.15](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.14...@entur/datepicker@0.3.15) (2020-04-08)

**Note:** Version bump only for package @entur/datepicker

## [0.3.14](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.12...@entur/datepicker@0.3.14) (2020-03-25)

**Note:** Version bump only for package @entur/datepicker

## [0.3.13](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.12...@entur/datepicker@0.3.13) (2020-03-25)

**Note:** Version bump only for package @entur/datepicker

## [0.3.12](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.11...@entur/datepicker@0.3.12) (2020-03-20)

**Note:** Version bump only for package @entur/datepicker

## [0.3.11](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.10...@entur/datepicker@0.3.11) (2020-03-18)

### Bug Fixes

- update to use new shadow tokens ([37dfe1c](https://github.com/entur/design-system/commits/37dfe1c887cbb0357609bbc482ee8a306ba91d20))

## [0.3.10](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.9...@entur/datepicker@0.3.10) (2020-03-05)

**Note:** Version bump only for package @entur/datepicker

## [0.3.9](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.8...@entur/datepicker@0.3.9) (2020-02-26)

**Note:** Version bump only for package @entur/datepicker

## [0.3.8](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.7...@entur/datepicker@0.3.8) (2020-02-20)

### Bug Fixes

- include react datepicker css directly ([29e8402](https://github.com/entur/design-system/commits/29e84028b43c2d4664bcf7b71eaac4dea78e59c9))

## [0.3.7](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.6...@entur/datepicker@0.3.7) (2020-02-14)

**Note:** Version bump only for package @entur/datepicker

## [0.3.6](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.5...@entur/datepicker@0.3.6) (2020-02-12)

**Note:** Version bump only for package @entur/datepicker

## [0.3.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.4...@entur/datepicker@0.3.5) (2020-02-10)

**Note:** Version bump only for package @entur/datepicker

## [0.3.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.3...@entur/datepicker@0.3.4) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [0.3.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.2...@entur/datepicker@0.3.3) (2020-01-31)

### Bug Fixes

- fix overflow design bug of timepicker ([258a748](https://github.com/entur/design-system/commits/258a7486b3ee4ee28af96a3b73356423b6c57cd3))

## [0.3.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.1...@entur/datepicker@0.3.2) (2020-01-28)

**Note:** Version bump only for package @entur/datepicker

## [0.3.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.3.0...@entur/datepicker@0.3.1) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.5...@entur/datepicker@0.3.0) (2020-01-20)

### Bug Fixes

- fixing styling of datepicker ([7a12dba](https://github.com/entur/design-system/commits/7a12dbafc4a2bfdf4fff9684d7eb28ff13b06329))
- fixing styling of timepicker component ([0f721db](https://github.com/entur/design-system/commits/0f721db28057d8789686df06ef6624f51310df48))
- remove popper arrow for datepicker ([5f169e1](https://github.com/entur/design-system/commits/5f169e1eddb6f1bb89631cbb697e76f74bb7e421))
- similar styling for datepicker in normal and contrast ([2697b66](https://github.com/entur/design-system/commits/2697b6681347b92a00a1d380680995e8f15dfd26))

### Features

- adding native timepicker ([205a3de](https://github.com/entur/design-system/commits/205a3de6d2d302e22676443753a50be2e0b0912a))
- adding the timepicker component ([6279a95](https://github.com/entur/design-system/commits/6279a9506f69838e0c8691b58bc1d2e774235fdd))

## [0.2.5](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.4...@entur/datepicker@0.2.5) (2020-01-14)

**Note:** Version bump only for package @entur/datepicker

## [0.2.4](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.3...@entur/datepicker@0.2.4) (2020-01-13)

### Bug Fixes

- fix offset of datepicker to align with input ([ee68af2](https://github.com/entur/design-system/commits/ee68af2111b475692dfec6f47461083c730b3004))

## [0.2.3](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.2...@entur/datepicker@0.2.3) (2020-01-10)

**Note:** Version bump only for package @entur/datepicker

## [0.2.2](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.1...@entur/datepicker@0.2.2) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/datepicker@0.2.0...@entur/datepicker@0.2.1) (2020-01-06)

**Note:** Version bump only for package @entur/datepicker

# 0.2.0 (2019-12-20)

### Bug Fixes

- finalizing styling for datepicker components ([b73888d](https://github.com/entur/design-system/commits/b73888db97eb9ef815042b61006cccc103167c04))

### Features

- add datepicker package and component ([c016cbe](https://github.com/entur/design-system/commits/c016cbef7dc01b09b60d2e123bef55de80c24b82))
- adding native datepicker ([7eb290f](https://github.com/entur/design-system/commits/7eb290f73a364d446e26fcd68343cd39c2f4cdd0))
