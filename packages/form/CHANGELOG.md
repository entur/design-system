# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [10.3.7](https://github.com/entur/design-system/compare/@entur/form@10.3.6...@entur/form@10.3.7) (2026-12-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.3` → `^0.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#044-2026-12-22))
- **@entur/button:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#525-2026-12-22))
- **@entur/tooltip:** `^6.1.6` → `^6.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#617-2026-12-22))
- **@entur/typography:** `^3.3.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#400-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

## [10.3.6](https://github.com/entur/design-system/compare/@entur/form@10.3.5...@entur/form@10.3.6) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.5` → `^6.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#616-2026-12-15))

## [10.3.5](https://github.com/entur/design-system/compare/@entur/form@10.3.4...@entur/form@10.3.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.4` → `^6.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#615-2026-12-15))

## [10.3.4](https://github.com/entur/design-system/compare/@entur/form@10.3.3...@entur/form@10.3.4) (2026-12-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#524-2026-12-11))
- **@entur/tooltip:** `^6.1.3` → `^6.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#614-2026-12-11))
- **@entur/typography:** `^3.2.2` → `^3.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#330-2026-12-11))

## [10.3.3](https://github.com/entur/design-system/compare/@entur/form@10.3.2...@entur/form@10.3.3) (2026-11-27)

### Bug Fixes

- **form/checkbox:** stop mouse clicks from changing a read-only checkbox ([0644ae4](https://github.com/entur/design-system/commit/0644ae48c3f269b9d3205768ddaa759a0e883bc6)) ([#560](https://github.com/entur/design-system/pull/560))

  A `readOnly` Checkbox already ignored Space and Enter, but a click still toggled it and called `onChange`. Clicks are now blocked too, the same way as for Radio, CheckboxPanel and RadioPanel.

- **form/segmented control:** let Escape close a surrounding modal or drawer ([92f59fd](https://github.com/entur/design-system/commit/92f59fd7a3d1497b6a0cb9bd16add595a04e2848)) ([#580](https://github.com/entur/design-system/pull/580))

  `SegmentedControl` blocked every Escape, so a surrounding `Modal` or `Drawer` did not close while focus was in it. Escape now passes through. The selection is unchanged.

- **form/text field, form/text area:** link the feedback text to the field ([867d399](https://github.com/entur/design-system/commit/867d399aeef495db5c7836a8c5822ccd241c6bff)) ([#560](https://github.com/entur/design-system/pull/560))

  Screen readers now read the feedback text, such as an error message, when the field gets focus, instead of only saying that the field is invalid. The field points to the feedback text with `aria-describedby` while the feedback is shown. An `aria-describedby` you pass yourself is kept, with the feedback text added after it.

## [10.3.2](https://github.com/entur/design-system/compare/@entur/form@10.3.1...@entur/form@10.3.2) (2026-11-11)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.1` → `^0.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#042-2026-11-11))
- **@entur/button:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#522-2026-11-11))
- **@entur/icons:** `^10.1.1` → `^10.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1012-2026-11-11))
- **@entur/tokens:** `^4.3.1` → `^4.4.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#440-2026-11-11))
- **@entur/tooltip:** `^6.1.1` → `^6.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#612-2026-11-11))
- **@entur/typography:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#321-2026-11-11))
- **@entur/utils:** `^0.15.4` → `^0.16.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0160-2026-11-11))

## [10.3.1](https://github.com/entur/design-system/compare/@entur/form@10.3.0...@entur/form@10.3.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.0` → `^0.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#041-2026-11-02))
- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/tooltip:** `^6.1.0` → `^6.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#611-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [10.3.0](https://github.com/entur/design-system/compare/@entur/form@10.2.1...@entur/form@10.3.0) (2026-10-28)

### Bug Fixes

- **form/checkbox panel, form/radio panel:** announce readOnly state in CheckboxPanel and RadioPanel ([c2d8247](https://github.com/entur/design-system/commit/c2d824725d8cd52abc519430f6e54d7b90430d72)) ([#490](https://github.com/entur/design-system/pull/490))

  A readOnly panel now gets a visually hidden description, "Kan ikke endres"
  by default and configurable through readOnlyLabelDescription like Radio,
  linked to the input with aria-describedby.

  The input is named with aria-labelledby pointing at the title and
  secondaryLabel elements, so ReactNode values work and the additional
  content and readOnly description stay out of the name and only describe
  it. A consumer's own aria-label or aria-labelledby takes precedence, and
  their aria-describedby is merged with the generated description IDs.

### Features

- **form:** add a stylesheet without base tokens ([eae1f92](https://github.com/entur/design-system/commit/eae1f92d46719feced95db0446704dab98c4798c)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/form/styles/no-base-tokens instead of @entur/form/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [10.2.1](https://github.com/entur/design-system/compare/@entur/form@10.2.0...@entur/form@10.2.1) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/tooltip:** `^6.0.6` → `^6.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#607-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

# [10.2.0](https://github.com/entur/design-system/compare/@entur/form@10.1.2...@entur/form@10.2.0) (2026-09-16)

### Bug Fixes

- **form:** hide the native search cancel button on input[type=search] ([c6987a5](https://github.com/entur/design-system/commit/c6987a543d01e9ff62987e62f5d9bc7e0fcc41f4)) ([#469](https://github.com/entur/design-system/pull/469))

  Chrome and Safari add their own clear ("x") button for
  input[type="search"], which duplicates the clear button consumers get
  via clearable. Scoped with :has() so a consumer using type="search"
  without clearable keeps the native button as their only way to clear
  the field.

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

## [10.1.2](https://github.com/entur/design-system/compare/@entur/form@10.1.1...@entur/form@10.1.2) (2026-09-08)

### Entur Dependency Updates

- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/tooltip:** `^6.0.4` → `^6.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#605-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [10.1.1](https://github.com/entur/design-system/compare/@entur/form@10.1.0...@entur/form@10.1.1) (2026-08-28)

### Entur Dependency Updates

- **@entur/button:** `^5.0.3` → `^5.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#504-2026-08-28))
- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))
- **@entur/tooltip:** `^6.0.3` → `^6.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#604-2026-08-28))
- **@entur/typography:** `^3.0.3` → `^3.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#304-2026-08-28))

# [10.1.0](https://github.com/entur/design-system/compare/@entur/form@10.0.2...@entur/form@10.1.0) (2026-08-20)

### Bug Fixes

- **form, datepicker:** announce feedback text to screen readers by default ([10783dd](https://github.com/entur/design-system/commit/10783ddfdb043bb8d0ebaf71743471ebf0290fcb)) ([#438](https://github.com/entur/design-system/pull/438))

  The live region is now rendered empty on mount and filled when a message
  appears, so screen readers pick up validation messages reliably.

  Messages default to role="status". Pass ariaAlertOnFeedback="alert" for
  messages that must interrupt what the screen reader is saying.

  Status icons are hidden from screen readers, so the feedback text needs to
  be understandable on its own.

  Note: datepicker feedback with variant negative or warning previously got
  role="alert" and now defaults to role="status".

- **form/feedback text:** restore the symbol inside the error icon ([4abb000](https://github.com/entur/design-system/commit/4abb0000824565545c50617aab7f06752b774354)) ([#456](https://github.com/entur/design-system/pull/456))

  The inner circle of the error and negative icon referenced a custom
  property that does not exist, so the symbol lost its fill and blended
  into the icon background.

- **form/text field, form/text area:** set aria-invalid for the negative variant ([a932ec3](https://github.com/entur/design-system/commit/a932ec38328d720bb7573ebababf7938448ae9bb)) ([#438](https://github.com/entur/design-system/pull/438))

  aria-invalid only checked the deprecated variant="error", so fields using
  variant="negative" were never marked invalid for screen readers.

### Features

- **form/text area:** forward ariaAlertOnFeedback so feedback is announced ([440f401](https://github.com/entur/design-system/commit/440f401e46bec2b746bf3817025c026e880fad41)) ([#438](https://github.com/entur/design-system/pull/438))

  TextArea never passed the prop on to BaseFormControl, so its feedback text
  was never announced to screen readers.

- **form:** control how feedback text is announced with ariaAlertOnFeedback and feedbackProps ([f555018](https://github.com/entur/design-system/commit/f5550189f3189485113d45bd7803b5b241c4a241)) ([#438](https://github.com/entur/design-system/pull/438))

  ariaAlertOnFeedback now defaults to 'status', so the feedback text is
  announced politely without setting any props. Pass true or 'alert' for
  role="alert" on messages that must interrupt the screen reader, or false to
  drop the live region entirely.

  feedbackProps forwards extra props to the feedback text. Your own role or
  aria-live there wins over ariaAlertOnFeedback.

## [10.0.2](https://github.com/entur/design-system/compare/@entur/form@10.0.1...@entur/form@10.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/button:** `^5.0.1` → `^5.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#502-2026-08-13))
- **@entur/tooltip:** `^6.0.1` → `^6.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#602-2026-08-13))
- **@entur/typography:** `^3.0.1` → `^3.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#302-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [10.0.1](https://github.com/entur/design-system/compare/@entur/form@10.0.0...@entur/form@10.0.1) (2026-08-06)

### Bug Fixes

- **form/text area:** keep the label legible on any background ([5309457](https://github.com/entur/design-system/commit/5309457cd04558dc2add88db202f043a1a1558ec)) ([#382](https://github.com/entur/design-system/pull/382))

  The label no longer paints its own background patch. Text scrolling under it
  fades out instead, so the label reads correctly in light mode, dark mode,
  inside Contrast and on custom background colours.

# [10.0.0](https://github.com/entur/design-system/compare/@entur/form@9.3.8...@entur/form@10.0.0) (2026-07-30)

### Bug Fixes

- **form:** remove React.FC in favor of typed function parameters ([8cca9de](https://github.com/entur/design-system/commit/8cca9de7a89e31b0df07ffe9b1a1bcd1794fb73f)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.
  Add explicit children prop to VariantProviderProps.

### Features

- **form:** add exports field for ESM-compatible module resolution ([eea2a52](https://github.com/entur/design-system/commit/eea2a52a2239e55413476dfd5248ec9fe73a11ae)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **form:** require React 18 as minimum peer dependency ([372e013](https://github.com/entur/design-system/commit/372e0135acdd70dad40cda12ebb63d2661fd8a84)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **form:** undocumented deep imports into dist/ may break.
- **form:** require React 18 as minimum peer dependency

## [9.3.8](https://github.com/entur/design-system/compare/@entur/form@9.3.7...@entur/form@9.3.8) (2026-07-03)

### Entur Dependency Updates

- **@entur/button:** `^4.0.10` → `^4.0.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4011-2026-07-03))
- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/tooltip:** `^5.3.15` → `^5.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5316-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [9.3.7](https://github.com/entur/design-system/compare/@entur/form@9.3.5...@entur/form@9.3.7) (2026-06-22)

### Entur Dependency Updates

- **@entur/button:** `^4.0.9` → `^4.0.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#4010-2026-06-22))
- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))
- **@entur/tooltip:** `^5.3.14` → `^5.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5315-2026-06-22))
- **@entur/typography:** `^2.1.10` → `^2.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2111-2026-06-22))

## [9.3.6](https://github.com/entur/design-system/compare/@entur/form@9.3.5...@entur/form@9.3.6) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/tooltip:** `^5.3.13` → `^5.3.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5314-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [9.3.5](https://github.com/entur/design-system/compare/@entur/form@9.3.4...@entur/form@9.3.5) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/tooltip:** `^5.3.12` → `^5.3.13` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5313-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

## [9.3.4](https://github.com/entur/design-system/compare/@entur/form@9.3.2...@entur/form@9.3.4) (2026-06-05)

### Entur Dependency Updates

- **@entur/button:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#407-2026-06-05))
- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/tooltip:** `^5.3.11` → `^5.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5312-2026-06-05))
- **@entur/typography:** `^2.1.7` → `^2.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#218-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

## [9.3.3](https://github.com/entur/design-system/compare/@entur/form@9.3.2...@entur/form@9.3.3) (2026-05-13)

### Entur Dependency Updates

- **@entur/button:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/tooltip:** `^5.3.10` → `^5.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5311-2026-05-13))
- **@entur/typography:** `^2.1.6` → `^2.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#217-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [9.3.2](https://github.com/entur/design-system/compare/@entur/form@9.3.1...@entur/form@9.3.2) (2026-04-16)

### Entur Dependency Updates

- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.3.8` → `^5.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5310-2026-04-16))
- **@entur/typography:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [9.3.0](https://github.com/entur/design-system/compare/@entur/form@9.2.7...@entur/form@9.3.0) (2026-03-16)

### Bug Fixes

- **form/segmented control:** correct onChange type to not include FormEventHandler ([4f07bc5](https://github.com/entur/design-system/commit/4f07bc55cd88b3e2ea59ed6e7b87174a31803615)) ([#288](https://github.com/entur/design-system/pull/288))

  onChange is now correctly typed as (value: string | null) => void instead
  of an intersection with `React.FormEventHandler<HTMLDivElement>`.

### Features

- **form/text area:** add resize prop to TextArea ([c382a05](https://github.com/entur/design-system/commit/c382a05fcb7fcfd454ab977594a427580bda98c2)) ([#301](https://github.com/entur/design-system/pull/301))

  Adds a `resize` prop that controls the CSS resize behavior of the textarea element. Accepts resize values "none" or "vertical". Defaults to "vertical" (unchanged from current behavior).

## [9.2.6](https://github.com/entur/design-system/compare/@entur/form@9.2.5...@entur/form@9.2.6) (2026-02-20)

### Bug Fixes

- **form/segmented control:** fix keyboad navigation not working when using tooltip wrapper ([79b32de](https://github.com/entur/design-system/commit/79b32de394edc3bfe44c7b02d2d62cdecb35bb8d))

  Fixed by making sure keyboard foucus only moves between actual segmented options.

## [9.2.5](https://github.com/entur/design-system/compare/@entur/form@9.2.4...@entur/form@9.2.5) (2026-02-05)

### Bug Fixes

- **tooltip:** fix typo. `disableClickListner` --> `disableClickListener` ([a996613](https://github.com/entur/design-system/commit/a996613f6fb2324037228c65dc90b298451b048f)) ([#249](https://github.com/entur/design-system/pull/249))

## [9.2.4](https://github.com/entur/design-system/compare/@entur/form@9.2.3...@entur/form@9.2.4) (2026-01-28)

### Entur Dependency Updates

- **@entur/button:** `^4.0.1` → `^4.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#402-2026-01-28))
- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/tooltip:** `^5.3.3` → `^5.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#534-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [9.2.3](https://github.com/entur/design-system/compare/@entur/form@9.2.2...@entur/form@9.2.3) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))
- **@entur/tooltip:** `^5.3.2` → `^5.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#533-2026-01-23))

## [9.2.2](https://github.com/entur/design-system/compare/@entur/form@9.2.1...@entur/form@9.2.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^3.4.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#400-2026-01-23))
- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/tooltip:** `^5.3.0` → `^5.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#532-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [9.2.0](https://github.com/entur/design-system/compare/@entur/form@9.1.0...@entur/form@9.2.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

# [9.1.0](https://github.com/entur/design-system/compare/@entur/form@9.0.1...@entur/form@9.1.0) (2025-11-24)

### Bug Fixes

- **datepicker:** use aria-alert only on negative and warning variants ([352c6f6](https://github.com/entur/design-system/commit/352c6f6469661c681b89faf6fa8d993ecdd9db63)) ([#168](https://github.com/entur/design-system/pull/168))
- **form/text field:** only add extra wrapper around append elements when clearable is true ([22ef49d](https://github.com/entur/design-system/commit/22ef49d0fd594854c7f5466413cc36091abbeacc))
- **form/textfield:** clearable prop not working for uncontrolled input ([b1eba6d](https://github.com/entur/design-system/commit/b1eba6d2056a6b63f11edc5540b2d489c9b36375)) ([#156](https://github.com/entur/design-system/pull/156))

  Clear button is now keyboard accessible and onClear is not needed for
  the clear button to work.

  Before: The clear button only appeared if both clearable AND onClear were provided. After: The clear
  button appears whenever clearable={true}, and uses onClear if provided

- **form/textfield:** use icon button component for clear button ([0a402a6](https://github.com/entur/design-system/commit/0a402a65ed23e77c721e41445acef801c29af4af)) ([#156](https://github.com/entur/design-system/pull/156))

  Append now works together with clearable.

### Features

- **form/checkboxpanel,form/radiopanel:** add support for readOnly prop ([688db72](https://github.com/entur/design-system/commit/688db7243999ff768a283a88c09afef0bd39dbe9)) ([#181](https://github.com/entur/design-system/pull/181))
- **form/radio group:** add disabled prop to radio group ([b8fe500](https://github.com/entur/design-system/commit/b8fe50050e0a3d04fbffe541fd14ee6a8db0f74e)) ([#181](https://github.com/entur/design-system/pull/181))

## [9.0.1](https://github.com/entur/design-system/compare/@entur/form@9.0.0...@entur/form@9.0.1) (2025-10-27)

**Note:** Version bump only for package @entur/form

# [9.0.0](https://github.com/entur/design-system/compare/@entur/form@8.4.2...@entur/form@9.0.0) (2025-10-27)

### Bug Fixes

- **form/checkbox:** fix invalid css selectors ([99ae2c8](https://github.com/entur/design-system/commit/99ae2c828581f4acde7a3f7becb3026fb4b8a024)) ([#174](https://github.com/entur/design-system/pull/174))

### Features

- **form/segmented control:** add polymorphic `as` prop to SegmentedChoice ([1c77768](https://github.com/entur/design-system/commit/1c77768bcb78abb401e23a5c19af6d20e94140c9)) ([#162](https://github.com/entur/design-system/pull/162))
- **form/segmented control:** add support for uncontrolled behavior ([00671b0](https://github.com/entur/design-system/commit/00671b09c797ea511c16dc7e212484300d0cece5)) ([#162](https://github.com/entur/design-system/pull/162))

  Deprecate `selectedValue` and add `value` and `defaultValue` to follow HTML standards.

- **segmented control:** add support for new subcomponent API with SegmentedControl.Item ([caae72a](https://github.com/entur/design-system/commit/caae72a570d052e8f5848ea7ea6f79d91194860f)) ([#162](https://github.com/entur/design-system/pull/162))

### BREAKING CHANGES

- **segmented control:** Structural and API changes in this release might be breaking.

## [8.4.2](https://github.com/entur/design-system/compare/@entur/form@8.4.1...@entur/form@8.4.2) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/tooltip:** `^5.2.16` → `^5.2.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5217-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [8.4.1](https://github.com/entur/design-system/compare/@entur/form@8.4.0...@entur/form@8.4.1) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/tooltip:** `^5.2.15` → `^5.2.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5216-2025-10-17))
- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

# [8.4.0](https://github.com/entur/design-system/compare/@entur/form@8.3.4...@entur/form@8.4.0) (2025-09-30)

### Features

- **add travel:** add detail section to TravelTag ([0185c7a](https://github.com/entur/design-system/commit/0185c7aa2c1e5961435d9d92c7a7020c24a27c4b)) ([#151](https://github.com/entur/design-system/pull/151))

  This field is useful for e.g. adding a departure number to the tag.

## [8.3.4](https://github.com/entur/design-system/compare/@entur/form@8.3.3...@entur/form@8.3.4) (2025-09-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.2.13` → `^5.2.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [8.3.2](https://github.com/entur/design-system/compare/@entur/form@8.3.1...@entur/form@8.3.2) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [8.3.1](https://github.com/entur/design-system/compare/@entur/form@8.3.0...@entur/form@8.3.1) (2025-07-29)

### Bug Fixes

- **textfield:** fix double tab to exit input field ([4c87e16](https://github.com/entur/design-system/commit/4c87e166d91725f62f4c568b09233c68384572c1)) ([#101](https://github.com/entur/design-system/pull/101))

# [8.3.0](https://github.com/entur/design-system/compare/@entur/form@8.2.11...@entur/form@8.3.0) (2025-06-27)

### Bug Fixes

- **checkbox:** add arialabel if readonly ([5f01d54](https://github.com/entur/design-system/commit/5f01d545e6c5a2d16e3158d8b8167d82c79a5cf4))
- **dropdown:** fixes after review - searcabledropdown readonly ([d979be4](https://github.com/entur/design-system/commit/d979be45d5c059eb112ac94513fe5fd2e81597a9))
- **form:** add user-select text for textcopy in checkbox and radio ([ac37b85](https://github.com/entur/design-system/commit/ac37b8528874a967b6ad7676b885b00ede45dfd4))
- **form:** fix text copy on readonly in form and dropdown ([3c786fd](https://github.com/entur/design-system/commit/3c786fdf68b4e83b70f40a9aff3779ca78d6d617))

### Features

- **form:** add new prop disableanimation on checkbox ([fc4a2ec](https://github.com/entur/design-system/commit/fc4a2ec3ed71736b84adaadea621fa0b2ba248c5))
- **form:** add readonly on radio and checkbox ([cdf3008](https://github.com/entur/design-system/commit/cdf3008759f1030b28232a11bbdff8d86a5fa9b2))
- **form:** add readonly on radio and checkbox ([af575a6](https://github.com/entur/design-system/commit/af575a6c4a91c307606ee44adb6ebd2397a3dd19))

## [8.2.11](https://github.com/entur/design-system/compare/@entur/form@8.2.10...@entur/form@8.2.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/tooltip:** `^5.2.10` → `^5.2.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5211-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [8.2.10](https://github.com/entur/design-system/compare/@entur/form@8.2.10-beta.0...@entur/form@8.2.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/tooltip:** `^5.2.10-beta.0` → `^5.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [8.2.10-beta.0](https://github.com/entur/design-system/compare/@entur/form@8.2.9...@entur/form@8.2.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/tooltip:** `^5.2.9` → `^5.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [8.2.9](https://github.com/entur/design-system/compare/@entur/form@8.2.8...@entur/form@8.2.9) (2025-05-22)

### Bug Fixes

- **form:** add correct disabled colors on radio and checkbox ([4c4e5e4](https://github.com/entur/design-system/commit/4c4e5e4b46ff928dffdf381bc0aab8a6f09c1a54))

## [8.2.8](https://github.com/entur/design-system/compare/@entur/form@8.2.7...@entur/form@8.2.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/tooltip:** `^5.2.7` → `^5.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#528-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [8.2.7](https://github.com/entur/design-system/compare/@entur/form@8.2.6...@entur/form@8.2.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/tooltip:** `^5.2.6` → `^5.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#527-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [8.2.6](https://github.com/entur/design-system/compare/@entur/form@8.2.5...@entur/form@8.2.6) (2025-04-23)

### Bug Fixes

- **datepicker:** add readOnly on datepicker and timepicker ([6c0de8c](https://github.com/entur/design-system/commit/6c0de8c25b52caa1cf0224cf97fa9a94de00e202))

## [8.2.5](https://github.com/entur/design-system/compare/@entur/form@8.2.4...@entur/form@8.2.5) (2025-04-11)

### Bug Fixes

- **baseformcontrol:** add more descriptive labelTooltipButtonAriaLabel ([99799bd](https://github.com/entur/design-system/commit/99799bdcce48983f13ea9f6a0842756dbe17ff5a)) ([#71](https://github.com/entur/design-system/pull/71))

## [8.2.4](https://github.com/entur/design-system/compare/@entur/form@8.2.3...@entur/form@8.2.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.3` → `^3.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#334-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/tooltip:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#524-2025-03-24))
- **@entur/typography:** `^1.9.3` → `^1.9.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#194-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [8.2.3](https://github.com/entur/design-system/compare/@entur/form@8.2.2...@entur/form@8.2.3) (2025-03-05)

### Bug Fixes

- **dropdown:** not focusable and interactive when disabled ([7aee4ae](https://github.com/entur/design-system/commit/7aee4ae1c54e98d4092c64243474f42319624af6)) ([#58](https://github.com/entur/design-system/pull/58))

## [8.2.2](https://github.com/entur/design-system/compare/@entur/form@8.2.1...@entur/form@8.2.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/tooltip:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#522-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [8.2.1](https://github.com/entur/design-system/compare/@entur/form@8.2.0...@entur/form@8.2.1) (2025-02-20)

### Bug Fixes

- **baseformcontrol:** add correct text-color on readonly ([7fac4d7](https://github.com/entur/design-system/commit/7fac4d7f41d9618f1baaf021d4c13e1d075643ca)) ([#53](https://github.com/entur/design-system/pull/53))

# [8.2.0](https://github.com/entur/design-system/compare/@entur/form@8.1.10...@entur/form@8.2.0) (2025-01-24)

### Bug Fixes

- **form:** add outline offset on baseformcontrol ([67eee06](https://github.com/entur/design-system/commit/67eee066daf536a7612c1f4de82b946435271227)) ([#41](https://github.com/entur/design-system/pull/41))

### Features

- **form:** replace focus-within to focus-visible ([af46088](https://github.com/entur/design-system/commit/af46088512b9b6e7f5e1141321950b8c9c7e94f4)) ([#41](https://github.com/entur/design-system/pull/41))

## [8.1.10](https://github.com/entur/design-system/compare/@entur/form@8.1.9...@entur/form@8.1.10) (2025-01-15)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/tooltip:** `^5.1.5` → `^5.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#516-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [8.1.9](https://github.com/entur/design-system/compare/@entur/form@8.1.9-RC.0...@entur/form@8.1.9) (2025-01-14)

### Entur Dependency Updates

- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/tooltip:** `^5.1.5-RC.0` → `^5.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [8.1.9-RC.0](https://github.com/entur/design-system/compare/@entur/form@8.1.8...@entur/form@8.1.9-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/button:** added at `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/tooltip:** `^5.1.4` → `^5.1.5-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [8.1.8](https://github.com/entur/design-system/compare/@entur/form@8.1.7...@entur/form@8.1.8) (2024-12-06)

**Note:** Version bump only for package @entur/form

## [8.1.7](https://github.com/entur/design-system/compare/@entur/form@8.1.6...@entur/form@8.1.7) (2024-11-20)

**Note:** Version bump only for package @entur/form

## [8.1.6](https://github.com/entur/design-system/compare/@entur/form@8.1.5...@entur/form@8.1.6) (2024-11-12)

**Note:** Version bump only for package @entur/form

## [8.1.5](https://github.com/entur/design-system/compare/@entur/form@8.1.4...@entur/form@8.1.5) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [8.1.4](https://github.com/entur/design-system/compare/@entur/form@8.1.3...@entur/form@8.1.4) (2024-10-16)

**Note:** Version bump only for package @entur/form

## [8.1.3](https://github.com/entur/design-system/compare/@entur/form@8.1.1...@entur/form@8.1.3) (2024-10-03)

### Bug Fixes

- **textarea:** fix illegible label when text length exceeds height of textarea ([371382f](https://github.com/entur/design-system/commits/371382fb2d1d76649808cea73ea7cb8f0cc73d17))

## [8.1.2](https://github.com/entur/design-system/compare/@entur/form@8.1.1...@entur/form@8.1.2) (2024-09-23)

### Bug Fixes

- **textarea:** fix illegible label when text length exceeds height of textarea ([9c48d7d](https://github.com/entur/design-system/commits/9c48d7dd8517233a58abc98e7fa6b89d19a49a09))

## [8.1.1](https://github.com/entur/design-system/compare/@entur/form@8.1.0...@entur/form@8.1.1) (2024-09-19)

**Note:** Version bump only for package @entur/form

# [8.1.0](https://github.com/entur/design-system/compare/@entur/form@8.0.2...@entur/form@8.1.0) (2024-09-10)

### Features

- **form:** add labelTooltipPlacement prop to textField and -Area ([3292a9a](https://github.com/entur/design-system/commits/3292a9a5e8edeb54ca1f35582e9cb33386caf2fe))

## [8.0.2](https://github.com/entur/design-system/compare/@entur/form@8.0.1...@entur/form@8.0.2) (2024-08-28)

**Note:** Version bump only for package @entur/form

## [8.0.1](https://github.com/entur/design-system/compare/@entur/form@8.0.0...@entur/form@8.0.1) (2024-08-12)

**Note:** Version bump only for package @entur/form

# [8.0.0](https://github.com/entur/design-system/compare/@entur/form@7.2.1...@entur/form@8.0.0) (2024-07-11)

### Bug Fixes

- **form:** make text field and text area work with improved base form control ([a7939f2](https://github.com/entur/design-system/commits/a7939f23a8a59211d697b966f9779be81d6721d0))

### Performance Improvements

- **base form control:** simplify code structure of base form control ([ac7da6a](https://github.com/entur/design-system/commits/ac7da6a3c3caddddd71631736b2c6a69d3e192f5))

### BREAKING CHANGES

- **form:** Some wrappers and styling classes are removed.|If you override internal styling classes, make
  sure they look as expected after this update!
- **base form control:** Some wrappers have been removed and component structure is changed.|This could make previous
  overwritten styles no longer work as intended.|If you are changign internal styles, please make sure
  your UI works as expected

## [7.2.1](https://github.com/entur/design-system/compare/@entur/form@7.2.0...@entur/form@7.2.1) (2024-07-11)

**Note:** Version bump only for package @entur/form

# [7.2.0](https://github.com/entur/design-system/compare/@entur/form@7.1.11...@entur/form@7.2.0) (2024-06-24)

### Features

- **form elements:** update feedback text to be inside baseFormControl instead of after ([9cb6b22](https://github.com/entur/design-system/commits/9cb6b22204f8a2c41f123421d57ab9facd7e480f))

## [7.1.11](https://github.com/entur/design-system/compare/@entur/form@7.1.10...@entur/form@7.1.11) (2024-06-11)

**Note:** Version bump only for package @entur/form

## [7.1.10](https://github.com/entur/design-system/compare/@entur/form@7.1.9...@entur/form@7.1.10) (2024-05-29)

**Note:** Version bump only for package @entur/form

## [7.1.9](https://github.com/entur/design-system/compare/@entur/form@7.1.8...@entur/form@7.1.9) (2024-05-21)

**Note:** Version bump only for package @entur/form

## [7.1.8](https://github.com/entur/design-system/compare/@entur/form@7.1.7...@entur/form@7.1.8) (2024-05-13)

**Note:** Version bump only for package @entur/form

## [7.1.7](https://github.com/entur/design-system/compare/@entur/form@7.1.6...@entur/form@7.1.7) (2024-05-07)

**Note:** Version bump only for package @entur/form

## [7.1.6](https://github.com/entur/design-system/compare/@entur/form@7.1.5...@entur/form@7.1.6) (2024-05-06)

**Note:** Version bump only for package @entur/form

## [7.1.5](https://github.com/entur/design-system/compare/@entur/form@7.1.4...@entur/form@7.1.5) (2024-04-24)

**Note:** Version bump only for package @entur/form

## [7.1.4](https://github.com/entur/design-system/compare/@entur/form@7.1.3...@entur/form@7.1.4) (2024-04-22)

**Note:** Version bump only for package @entur/form

## [7.1.3](https://github.com/entur/design-system/compare/@entur/form@7.1.2...@entur/form@7.1.3) (2024-04-18)

**Note:** Version bump only for package @entur/form

## [7.1.2](https://github.com/entur/design-system/compare/@entur/form@7.1.1...@entur/form@7.1.2) (2024-04-18)

**Note:** Version bump only for package @entur/form

## [7.1.1](https://github.com/entur/design-system/compare/@entur/form@7.1.0...@entur/form@7.1.1) (2024-04-12)

**Note:** Version bump only for package @entur/form

# [7.1.0](https://github.com/entur/design-system/compare/@entur/form@7.0.43...@entur/form@7.1.0) (2024-04-11)

### Features

- **datepicker:** add new VariantType and deprecate the old ones ([606e788](https://github.com/entur/design-system/commits/606e7887abb61196d347f6acd6e0d1c110441665))
- **form:** add new VariantType and deprecate the old ones ([bdb7360](https://github.com/entur/design-system/commits/bdb73603b8898cec0aaeb3f6e4f0fe1042374499))
- **table:** add new VariantType and deprecate the old ones ([ff6f8b7](https://github.com/entur/design-system/commits/ff6f8b742a4ad0bff6857772f5938191563e1997))

## [7.0.43](https://github.com/entur/design-system/compare/@entur/form@7.0.42...@entur/form@7.0.43) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [7.0.42](https://github.com/entur/design-system/compare/@entur/form@7.0.41...@entur/form@7.0.42) (2024-03-27)

**Note:** Version bump only for package @entur/form

## [7.0.41](https://github.com/entur/design-system/compare/@entur/form@7.0.40...@entur/form@7.0.41) (2024-03-25)

**Note:** Version bump only for package @entur/form

## [7.0.40](https://github.com/entur/design-system/compare/@entur/form@7.0.39...@entur/form@7.0.40) (2024-03-21)

**Note:** Version bump only for package @entur/form

## [7.0.39](https://github.com/entur/design-system/compare/@entur/form@7.0.38...@entur/form@7.0.39) (2024-03-15)

**Note:** Version bump only for package @entur/form

## [7.0.38](https://github.com/entur/design-system/compare/@entur/form@7.0.37...@entur/form@7.0.38) (2024-03-06)

**Note:** Version bump only for package @entur/form

## [7.0.37](https://github.com/entur/design-system/compare/@entur/form@7.0.36...@entur/form@7.0.37) (2024-02-22)

**Note:** Version bump only for package @entur/form

## [7.0.36](https://github.com/entur/design-system/compare/@entur/form@7.0.35...@entur/form@7.0.36) (2024-02-12)

**Note:** Version bump only for package @entur/form

## [7.0.35](https://github.com/entur/design-system/compare/@entur/form@7.0.34...@entur/form@7.0.35) (2024-02-01)

**Note:** Version bump only for package @entur/form

## [7.0.34](https://github.com/entur/design-system/compare/@entur/form@7.0.33...@entur/form@7.0.34) (2024-01-24)

### Bug Fixes

- **dropdown:** fix height on dropdown ([89e1c40](https://github.com/entur/design-system/commits/89e1c401c972f76ef04fed79deaf9d1ebc100a13))

## [7.0.33](https://github.com/entur/design-system/compare/@entur/form@7.0.32...@entur/form@7.0.33) (2024-01-08)

### Bug Fixes

- **feedbacktext:** added aria-label on feedback-icon ([c230b76](https://github.com/entur/design-system/commits/c230b76590fdddc1c49dcdba6c8a1e04374b49be))

## [7.0.32](https://github.com/entur/design-system/compare/@entur/form@7.0.31...@entur/form@7.0.32) (2023-12-22)

**Note:** Version bump only for package @entur/form

## [7.0.31](https://github.com/entur/design-system/compare/@entur/form@7.0.30...@entur/form@7.0.31) (2023-12-18)

### Bug Fixes

- **input panel:** remove height limit in panel title ([4496440](https://github.com/entur/design-system/commits/4496440c1c72577ca3e83e65c5017684b7f12055))

## [7.0.30](https://github.com/entur/design-system/compare/@entur/form@7.0.29...@entur/form@7.0.30) (2023-12-11)

**Note:** Version bump only for package @entur/form

## [7.0.28](https://github.com/entur/design-system/compare/@entur/form@7.0.27...@entur/form@7.0.28) (2023-12-04)

**Note:** Version bump only for package @entur/form

## [7.0.27](https://github.com/entur/design-system/compare/@entur/form@7.0.26...@entur/form@7.0.27) (2023-11-16)

**Note:** Version bump only for package @entur/form

## [7.0.26](https://github.com/entur/design-system/compare/@entur/form@7.0.25...@entur/form@7.0.26) (2023-10-30)

**Note:** Version bump only for package @entur/form

## [7.0.25](https://github.com/entur/design-system/compare/@entur/form@7.0.24...@entur/form@7.0.25) (2023-10-23)

**Note:** Version bump only for package @entur/form

## [7.0.24](https://github.com/entur/design-system/compare/@entur/form@7.0.23...@entur/form@7.0.24) (2023-10-11)

**Note:** Version bump only for package @entur/form

## [7.0.23](https://github.com/entur/design-system/compare/@entur/form@7.0.22...@entur/form@7.0.23) (2023-10-11)

**Note:** Version bump only for package @entur/form

## [7.0.22](https://github.com/entur/design-system/compare/@entur/form@7.0.21...@entur/form@7.0.22) (2023-10-06)

**Note:** Version bump only for package @entur/form

## [7.0.21](https://github.com/entur/design-system/compare/@entur/form@7.0.20...@entur/form@7.0.21) (2023-10-06)

**Note:** Version bump only for package @entur/form

## [7.0.20](https://github.com/entur/design-system/compare/@entur/form@7.0.17...@entur/form@7.0.20) (2023-09-25)

### Bug Fixes

- **searchable dropdown:** fix visual bug with append ([739bf12](https://github.com/entur/design-system/commits/739bf12b2f299c2edd3c9f378213fe1f9607e837))

## [7.0.19](https://github.com/entur/design-system/compare/@entur/form@7.0.17...@entur/form@7.0.19) (2023-09-25)

### Bug Fixes

- **searchable dropdown:** fix visual bug with append ([739bf12](https://github.com/entur/design-system/commits/739bf12b2f299c2edd3c9f378213fe1f9607e837))

## [7.0.18](https://github.com/entur/design-system/compare/@entur/form@7.0.18-beta.0...@entur/form@7.0.18) (2023-09-12)

**Note:** Version bump only for package @entur/form

## [7.0.18-beta.0](https://github.com/entur/design-system/compare/@entur/form@7.0.17...@entur/form@7.0.18-beta.0) (2023-09-12)

### Bug Fixes

- **searchable dropdown:** fix visual bug with append ([739bf12](https://github.com/entur/design-system/commits/739bf12b2f299c2edd3c9f378213fe1f9607e837))

## [7.0.17](https://github.com/entur/design-system/compare/@entur/form@7.0.16...@entur/form@7.0.17) (2023-09-08)

**Note:** Version bump only for package @entur/form

## [7.0.16](https://github.com/entur/design-system/compare/@entur/form@7.0.15...@entur/form@7.0.16) (2023-08-28)

**Note:** Version bump only for package @entur/form

## [7.0.14](https://github.com/entur/design-system/compare/@entur/form@7.0.13...@entur/form@7.0.14) (2023-08-10)

**Note:** Version bump only for package @entur/form

## [7.0.13](https://github.com/entur/design-system/compare/@entur/form@7.0.12...@entur/form@7.0.13) (2023-08-09)

**Note:** Version bump only for package @entur/form

## [7.0.12](https://github.com/entur/design-system/compare/@entur/form@7.0.11...@entur/form@7.0.12) (2023-07-19)

**Note:** Version bump only for package @entur/form

## [7.0.11](https://github.com/entur/design-system/compare/@entur/form@7.0.10...@entur/form@7.0.11) (2023-07-19)

**Note:** Version bump only for package @entur/form

## [7.0.10](https://github.com/entur/design-system/compare/@entur/form@7.0.9...@entur/form@7.0.10) (2023-07-18)

**Note:** Version bump only for package @entur/form

## [7.0.9](https://github.com/entur/design-system/compare/@entur/form@7.0.8...@entur/form@7.0.9) (2023-05-11)

**Note:** Version bump only for package @entur/form

## [7.0.8](https://github.com/entur/design-system/compare/@entur/form@7.0.7...@entur/form@7.0.8) (2023-04-24)

**Note:** Version bump only for package @entur/form

## [7.0.7](https://github.com/entur/design-system/compare/@entur/form@7.0.6...@entur/form@7.0.7) (2023-04-21)

### Bug Fixes

- **input form:** update border styling to comply with wcag standards ([8c57013](https://github.com/entur/design-system/commits/8c57013821a0582cf85b4d99e679cad8380b2bd5))

## [7.0.6](https://github.com/entur/design-system/compare/@entur/form@7.0.5...@entur/form@7.0.6) (2023-04-17)

**Note:** Version bump only for package @entur/form

## [7.0.5](https://github.com/entur/design-system/compare/@entur/form@7.0.2...@entur/form@7.0.5) (2023-04-13)

### Bug Fixes

- **checkbox:** remove checkbox svg icon from accessibility tree ([0ab4b6a](https://github.com/entur/design-system/commits/0ab4b6a11f655b617ade9adb78738ef1e2c2bdf4))
- **switch:** hide visual icon from screen readers since all neccessary information already comes fro ([4253801](https://github.com/entur/design-system/commits/4253801d394972ad0cb456662257ba634b8a3b61))

## [7.0.4](https://github.com/entur/design-system/compare/@entur/form@7.0.2...@entur/form@7.0.4) (2023-04-05)

### Bug Fixes

- **checkbox:** remove checkbox svg icon from accessibility tree ([79d58f9](https://github.com/entur/design-system/commits/79d58f9edba0f604d1f62979627b3b03c9245cff))

## [7.0.3](https://github.com/entur/design-system/compare/@entur/form@7.0.2...@entur/form@7.0.3) (2023-04-04)

**Note:** Version bump only for package @entur/form

## [7.0.2](https://github.com/entur/design-system/compare/@entur/form@7.0.1...@entur/form@7.0.2) (2023-04-03)

**Note:** Version bump only for package @entur/form

## [7.0.1](https://github.com/entur/design-system/compare/@entur/form@7.0.0...@entur/form@7.0.1) (2023-04-03)

**Note:** Version bump only for package @entur/form

# [7.0.0](https://github.com/entur/design-system/compare/@entur/form@6.1.0...@entur/form@7.0.0) (2023-03-27)

### Features

- **radio panel:** rewrite radioPanel component and add checkboxPanel component ([bebe034](https://github.com/entur/design-system/commits/bebe0340750bc3c29870cb9e023f15659964529c))

### BREAKING CHANGES

- **radio panel:** - "hideCheckbox" -> "hideRadioButton" in RadioPanel |

* Complete rewrite may lead to breakting changes |
* Visual changes

# [6.1.0](https://github.com/entur/design-system/compare/@entur/form@6.0.1...@entur/form@6.1.0) (2023-03-15)

### Features

- **checkbox group:** update legend / label styling for checkbox group ([352c267](https://github.com/entur/design-system/commits/352c2671f620ec4e3d351cf91766b63b893c8725))

## [6.0.1](https://github.com/entur/design-system/compare/@entur/form@6.0.0...@entur/form@6.0.1) (2023-03-13)

### Bug Fixes

- **switch:** make colours in switch component WCAG-compliant ([12f54d8](https://github.com/entur/design-system/commits/12f54d8ee0a83d4e92c5105c2e51aac19177a497))

# [6.0.0](https://github.com/entur/design-system/compare/@entur/form@5.4.20...@entur/form@6.0.0) (2023-03-07)

### Code Refactoring

- **travel switch:** move travel switch from @entur/form to @entur/travel ([92e5d46](https://github.com/entur/design-system/commits/92e5d46d71ee7614e0b4ae02b5792e47abfae296))

### BREAKING CHANGES

- **travel switch:** travelSwitch is no longer exported from @entur/form. You need to change the import to @entur/travel
  to continue using travelSwitch

## [5.4.20](https://github.com/entur/design-system/compare/@entur/form@5.4.19...@entur/form@5.4.20) (2023-03-03)

### Bug Fixes

- remove more non-break space that mess up stylesheets ([58148b0](https://github.com/entur/design-system/commits/58148b0c3fdaa25a64820263d26b5e49b7ddc96e))

## [5.4.19](https://github.com/entur/design-system/compare/@entur/form@5.4.18...@entur/form@5.4.19) (2023-02-17)

**Note:** Version bump only for package @entur/form

## [5.4.18](https://github.com/entur/design-system/compare/@entur/form@5.4.15...@entur/form@5.4.18) (2023-02-17)

### Bug Fixes

- **segmented control:** fix non-wcag compliant focus styling in segmented control ([95bd725](https://github.com/entur/design-system/commits/95bd7251e681ca349edd9165634ed15ebb33b9c0))
- **textfield & textarea:** fix bug where the number 0 as input does not register as a filled input ([e79ffc6](https://github.com/entur/design-system/commits/e79ffc6ec1d3e3c3d743a957b8f15649d906a36f))

## [5.4.17](https://github.com/entur/design-system/compare/@entur/form@5.4.15...@entur/form@5.4.17) (2023-02-15)

### Bug Fixes

- **segmented control:** fix non-wcag compliant focus styling in segmented control ([95bd725](https://github.com/entur/design-system/commits/95bd7251e681ca349edd9165634ed15ebb33b9c0))
- **textfield & textarea:** fix bug where the number 0 as input does not register as a filled input ([e79ffc6](https://github.com/entur/design-system/commits/e79ffc6ec1d3e3c3d743a957b8f15649d906a36f))

## [5.4.16](https://github.com/entur/design-system/compare/@entur/form@5.4.15...@entur/form@5.4.16) (2023-02-09)

### Bug Fixes

- **segmented control:** fix non-wcag compliant focus styling in segmented control ([95bd725](https://github.com/entur/design-system/commits/95bd7251e681ca349edd9165634ed15ebb33b9c0))

## [5.4.15](https://github.com/entur/design-system/compare/@entur/form@5.4.14...@entur/form@5.4.15) (2023-02-02)

**Note:** Version bump only for package @entur/form

## [5.4.13](https://github.com/entur/design-system/compare/@entur/form@5.4.12...@entur/form@5.4.13) (2023-01-19)

**Note:** Version bump only for package @entur/form

## [5.4.12](https://github.com/entur/design-system/compare/@entur/form@5.4.9...@entur/form@5.4.12) (2022-12-09)

**Note:** Version bump only for package @entur/form

## [5.4.11](https://github.com/entur/design-system/compare/@entur/form@5.4.10...@entur/form@5.4.11) (2022-11-24)

**Note:** Version bump only for package @entur/form

## [5.4.10](https://github.com/entur/design-system/compare/@entur/form@5.4.9...@entur/form@5.4.10) (2022-10-31)

**Note:** Version bump only for package @entur/form

## [5.4.9](https://github.com/entur/design-system/compare/@entur/form@5.4.8...@entur/form@5.4.9) (2022-10-31)

**Note:** Version bump only for package @entur/form

## [5.4.8](https://github.com/entur/design-system/compare/@entur/form@5.4.7...@entur/form@5.4.8) (2022-10-31)

**Note:** Version bump only for package @entur/form

## [5.4.7](https://github.com/entur/design-system/compare/@entur/form@5.4.6...@entur/form@5.4.7) (2022-10-20)

**Note:** Version bump only for package @entur/form

## [5.4.6](https://github.com/entur/design-system/compare/@entur/form@5.4.5...@entur/form@5.4.6) (2022-10-20)

**Note:** Version bump only for package @entur/form

## [5.4.5](https://github.com/entur/design-system/compare/@entur/form@5.4.4...@entur/form@5.4.5) (2022-10-12)

**Note:** Version bump only for package @entur/form

## [5.4.3](https://github.com/entur/design-system/compare/@entur/form@5.4.2...@entur/form@5.4.3) (2022-08-31)

**Note:** Version bump only for package @entur/form

## [5.4.2](https://github.com/entur/design-system/compare/@entur/form@5.4.1...@entur/form@5.4.2) (2022-08-24)

### Bug Fixes

- fix lint errors, mostly related to hooks ([f753806](https://github.com/entur/design-system/commits/f75380657d95357f89917ddd7a2bce6f5e04b490))

## [5.4.1](https://github.com/entur/design-system/compare/@entur/form@5.4.0...@entur/form@5.4.1) (2022-08-12)

### Bug Fixes

- **segmented control:** fix screen readers not reading label for segmented control ([4f64203](https://github.com/entur/design-system/commits/4f64203fada486a569781fa7d22027cd59935af5))
- **text area:** add missing aria-invalid to text area ([c64ebda](https://github.com/entur/design-system/commits/c64ebda1e593fdc60e8dfc786aa3dc2c24eb3524))
- **text field:** fix check for if input should be aria-invalid ([2ca938b](https://github.com/entur/design-system/commits/2ca938b538e9688f42d9cb6e9ae13e130a0b1b95))

# [5.4.0](https://github.com/entur/design-system/compare/@entur/form@5.3.10...@entur/form@5.4.0) (2022-08-09)

### Features

- **datepicker:** add alert for screenreader when invalid date is inputed ([f21a0d9](https://github.com/entur/design-system/commits/f21a0d9a50eb83ce8e7ae0acc876d2a465ea42d0))

## [5.3.10](https://github.com/entur/design-system/compare/@entur/form@5.3.9...@entur/form@5.3.10) (2022-08-09)

**Note:** Version bump only for package @entur/form

## [5.3.9](https://github.com/entur/design-system/compare/@entur/form@5.3.8...@entur/form@5.3.9) (2022-07-05)

### Bug Fixes

- **validation exclamation icon:** fix icon colours for validation exclamation icon in react native ([4e64eb8](https://github.com/entur/design-system/commits/4e64eb86fd1b98731b47ac040ce578e8ee0aa956))

## [5.3.8](https://github.com/entur/design-system/compare/@entur/form@5.3.7...@entur/form@5.3.8) (2022-06-28)

**Note:** Version bump only for package @entur/form

## [5.3.7](https://github.com/entur/design-system/compare/@entur/form@5.3.6...@entur/form@5.3.7) (2022-06-24)

**Note:** Version bump only for package @entur/form

## [5.3.6](https://github.com/entur/design-system/compare/@entur/form@5.3.5...@entur/form@5.3.6) (2022-06-02)

**Note:** Version bump only for package @entur/form

## [5.3.5](https://github.com/entur/design-system/compare/@entur/form@5.3.4...@entur/form@5.3.5) (2022-05-13)

### Bug Fixes

- **text field:** fix linter errors for react hooks ([fbf1011](https://github.com/entur/design-system/commits/fbf10116cef7abb943e1404be2194886bdacba66))

## [5.3.4](https://github.com/entur/design-system/compare/@entur/form@5.3.3...@entur/form@5.3.4) (2022-05-04)

### Bug Fixes

- **validation exclamation icon:** fix incorrect exclamation mark color for non-contrast validation ([22deff9](https://github.com/entur/design-system/commits/22deff9cac4f867a26a14ec51197f1c3be13d403))

## [5.3.3](https://github.com/entur/design-system/compare/@entur/form@5.3.2...@entur/form@5.3.3) (2022-04-27)

**Note:** Version bump only for package @entur/form

## [5.3.2](https://github.com/entur/design-system/compare/@entur/form@5.3.1...@entur/form@5.3.2) (2022-04-20)

**Note:** Version bump only for package @entur/form

## [5.3.1](https://github.com/entur/design-system/compare/@entur/form@5.3.0...@entur/form@5.3.1) (2022-04-19)

**Note:** Version bump only for package @entur/form

# [5.3.0](https://github.com/entur/design-system/compare/@entur/form@5.2.3...@entur/form@5.3.0) (2022-03-14)

### Features

- **switch:** add state icon to switch by default. Hide using hideIcon or change using icon prop ([a785c76](https://github.com/entur/design-system/commits/a785c760bfd7b3f7aa45887a08b97c83656eb69e))

## [5.2.3](https://github.com/entur/design-system/compare/@entur/form@5.2.2...@entur/form@5.2.3) (2022-03-01)

**Note:** Version bump only for package @entur/form

## [5.2.2](https://github.com/entur/design-system/compare/@entur/form@5.2.1...@entur/form@5.2.2) (2022-02-09)

**Note:** Version bump only for package @entur/form

## [5.2.1](https://github.com/entur/design-system/compare/@entur/form@5.2.0...@entur/form@5.2.1) (2022-01-21)

### Bug Fixes

- **textarea:** fix label position bug in textarea ([cbc07cd](https://github.com/entur/design-system/commits/cbc07cdbc8201f89bfc455e7965ecaee80d00a2a))
- **textfield:** fix label position bug on textfield ([76a2cdf](https://github.com/entur/design-system/commits/76a2cdf7878f32bd1c5a9c7f4f8d8918b8e09344))

# [5.2.0](https://github.com/entur/design-system/compare/@entur/form@5.1.5...@entur/form@5.2.0) (2022-01-05)

### Bug Fixes

- **form:** added space between label and segmented control ([dea5a1a](https://github.com/entur/design-system/commits/dea5a1ac5e18d118d546d35f4195293cf1e395f0))

### Features

- **switch:** add 'labelPlacement' prop with 'right' or 'bottom' choice to Switch ([97d8933](https://github.com/entur/design-system/commits/97d8933e8644a633ef5c48471bc04a5392bdd2ba))
- **travel switch:** update TravelSwitch to use new 'labelPlacement' prop in 'Switch' ([5676ef8](https://github.com/entur/design-system/commits/5676ef89dbc25e73a227224f7d0738fce4d3cc2c))

## [5.1.5](https://github.com/entur/design-system/compare/@entur/form@5.1.4...@entur/form@5.1.5) (2021-12-10)

### Bug Fixes

- **textfield:** consistent rendering of clearbutton if clearable ([87a42ba](https://github.com/entur/design-system/commits/87a42baadebfffbc07c8636db26aa2be6203d523))

## [5.1.4](https://github.com/entur/design-system/compare/@entur/form@5.1.3...@entur/form@5.1.4) (2021-11-17)

### Bug Fixes

- **radiopanel:** add focus styling for radiopanel ([e462bf4](https://github.com/entur/design-system/commits/e462bf41db886a12edc26164c2895b2313658369))
- **textarea:** fix label background color bug ([d0ad582](https://github.com/entur/design-system/commits/d0ad58209cfe9d28440d2d8937d10570645b2e1b))
- **textarea:** fix label position bug on uncontrolled components ([4a1e134](https://github.com/entur/design-system/commits/4a1e134e23ad24f54a86f74e9e9ba1ab2348a6e1))
- **textfield:** fix label position bug on uncontrolled components ([695412d](https://github.com/entur/design-system/commits/695412d345aabec9b55432c9bd8b8eeecbdfb146))
- **textfield:** update props descriptioin ([8a7ddad](https://github.com/entur/design-system/commits/8a7ddadc0ecc0f472dedee19aa057fead28cf796))

## [5.1.3](https://github.com/entur/design-system/compare/@entur/form@5.1.2...@entur/form@5.1.3) (2021-10-25)

### Bug Fixes

- **radiopanel:** adjust font weight on title ([ba40113](https://github.com/entur/design-system/commits/ba40113a00c7c60c504801e81bcf796070926935))

## [5.1.2](https://github.com/entur/design-system/compare/@entur/form@5.1.1...@entur/form@5.1.2) (2021-10-18)

### Bug Fixes

- **segmented control:** adjust focus styling ([6a20996](https://github.com/entur/design-system/commits/6a209962ca2d265e0b6a01e5dcbf0666eda55cee))

## [5.1.1](https://github.com/entur/design-system/compare/@entur/form@5.1.0...@entur/form@5.1.1) (2021-09-23)

**Note:** Version bump only for package @entur/form

# [5.1.0](https://github.com/entur/design-system/compare/@entur/form@5.0.0...@entur/form@5.1.0) (2021-09-13)

### Bug Fixes

- **textfield:** adjust clearable button style ([2cf3fd6](https://github.com/entur/design-system/commits/2cf3fd6d7d84bb5063d0caba89b4ab4289028a4a))
- **travel switch:** fix typing for size prop ([f30c02d](https://github.com/entur/design-system/commits/f30c02dcc83b19e99dd7accee746a5dfbe211187))

### Features

- **textfield:** add clearable and onClear prop to component ([7469da6](https://github.com/entur/design-system/commits/7469da65c191ec76ba556ac2c0128d1e48244495))
- **textfield:** add labelProps prop ([d4d7b50](https://github.com/entur/design-system/commits/d4d7b501bddc66ebd4cb1c87a4c907e35d3c6f49))

# [5.0.0](https://github.com/entur/design-system/compare/@entur/form@4.4.7...@entur/form@5.0.0) (2021-09-07)

### Bug Fixes

- **feedback text:** adjust font color for feedback text ([f3ca6d4](https://github.com/entur/design-system/commits/f3ca6d4b063fbc8ab40a5f81b2db77f972326499))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))
- **base form control:** add new focus styling for all input components ([46334f1](https://github.com/entur/design-system/commits/46334f16a712f77861a1817ae8c46908e34e5f5f))
- **inputgroup:** remove inputgroup component ([e3577cc](https://github.com/entur/design-system/commits/e3577cc91f4b5f414043018ac382cdf00f3a0867))
- fix lint warnings ([88598f2](https://github.com/entur/design-system/commits/88598f2b4ece751eadf84540243ac4f6bce3cdeb))
- **switch:** fix typings for size prop ([5971864](https://github.com/entur/design-system/commits/5971864fc1b65d39171495c7d40efb992be5c19b))

### BREAKING CHANGES

- **inputgroup:** removed inputgroup component

## [4.4.7](https://github.com/entur/design-system/compare/@entur/form@4.4.6...@entur/form@4.4.7) (2021-08-13)

**Note:** Version bump only for package @entur/form

## [4.4.6](https://github.com/entur/design-system/compare/@entur/form@4.4.5...@entur/form@4.4.6) (2021-07-16)

### Bug Fixes

- **inputgrouplabel:** fix label color in contrast ([f0e70fb](https://github.com/entur/design-system/commits/f0e70fb361b0fd5e66abc692646e0895e9016cb4))

## [4.4.5](https://github.com/entur/design-system/compare/@entur/form@4.4.4...@entur/form@4.4.5) (2021-06-25)

### Bug Fixes

- update dependencies ([d150f64](https://github.com/entur/design-system/commits/d150f6439167f96a758902f45913cd9cc2b94db8))
- **text area:** adjust label background placement ([3961dd7](https://github.com/entur/design-system/commits/3961dd776e6a0c5443f59655c54fb61766a61c19))

## [4.4.4](https://github.com/entur/design-system/compare/@entur/form@4.4.3...@entur/form@4.4.4) (2021-06-04)

### Bug Fixes

- **input group label:** spread additional props on label element ([7e356d4](https://github.com/entur/design-system/commits/7e356d4dabeed0863f585f4d12384f9308b7d571))
- **text area:** add white background on label ([57b9a6a](https://github.com/entur/design-system/commits/57b9a6adfa32cf4cdcfd0048b20e3de991f2f0be))

## [4.4.3](https://github.com/entur/design-system/compare/@entur/form@4.4.2...@entur/form@4.4.3) (2021-05-19)

**Note:** Version bump only for package @entur/form

## [4.4.2](https://github.com/entur/design-system/compare/@entur/form@4.4.1...@entur/form@4.4.2) (2021-05-05)

**Note:** Version bump only for package @entur/form

## [4.4.1](https://github.com/entur/design-system/compare/@entur/form@4.4.0...@entur/form@4.4.1) (2021-04-23)

### Bug Fixes

- **radiopanel:** fix contrast styling for unselected items ([6395cb5](https://github.com/entur/design-system/commits/6395cb50ed425ffbc4241ddf0c3701ebefbb54be))
- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

# [4.4.0](https://github.com/entur/design-system/compare/@entur/form@4.3.0...@entur/form@4.4.0) (2021-04-09)

### Features

- **radio:** add disabled prop ([c5769ea](https://github.com/entur/design-system/commits/c5769ea1ee3c2f11ff72d69938560df9c8eef800))

# [4.3.0](https://github.com/entur/design-system/compare/@entur/form@4.2.4...@entur/form@4.3.0) (2021-03-02)

### Bug Fixes

- **radiopanel:** update styling ([0d3e698](https://github.com/entur/design-system/commits/0d3e6985c07ca7cb39e85a44328c0c32867604c1))

### Features

- **radiopanel:** add support for disabled prop ([523526f](https://github.com/entur/design-system/commits/523526fc2d50445318786841d6f4f1615045f8b6))

## [4.2.4](https://github.com/entur/design-system/compare/@entur/form@4.2.3...@entur/form@4.2.4) (2021-02-17)

**Note:** Version bump only for package @entur/form

## [4.2.3](https://github.com/entur/design-system/compare/@entur/form@4.2.2...@entur/form@4.2.3) (2021-02-05)

### Bug Fixes

- **form components:** fix label and input position ([10dc3c2](https://github.com/entur/design-system/commits/10dc3c2380d2d1ce4bd993678c70bab2077d20b4))
- **multiplesegmentedcontrol:** add deprecation warning for component ([bf51d8c](https://github.com/entur/design-system/commits/bf51d8c8b0cdc84ef6797e0808d29494ce6e8d45))
- **segmentedchoice:** adjust height of component ([63b60a2](https://github.com/entur/design-system/commits/63b60a21d6fb828e557c7257945d97be5c02f5de))
- **segmentedchoice:** extend typings from html input element ([5fe70ba](https://github.com/entur/design-system/commits/5fe70bab111b8d2cb9a37dda034c7d208b95fbfe))

## [4.2.2](https://github.com/entur/design-system/compare/@entur/form@4.2.1...@entur/form@4.2.2) (2021-01-29)

### Bug Fixes

- **segmentedcontrol:** fix classname overwrites bug ([73a1ede](https://github.com/entur/design-system/commits/73a1ede991d570f25c4726a0e153bc00d278c304))
- **textarea:** fix label position bug ([dcb6990](https://github.com/entur/design-system/commits/dcb699058bda6d73a57f0737f5a1b71554e899f4))
- **textfield:** fix label position bug ([40c1163](https://github.com/entur/design-system/commits/40c11634d542b25a3360a438d7d90208c174b00f))

## [4.2.1](https://github.com/entur/design-system/compare/@entur/form@4.2.0...@entur/form@4.2.1) (2021-01-20)

### Bug Fixes

- **radiogroup:** allow null in typings for value ([946817a](https://github.com/entur/design-system/commits/946817a1f4f8bd562807939b36ae68e8f2da6da2))
- **radiopanel:** fix typings issues and improve a11y ([b966c5c](https://github.com/entur/design-system/commits/b966c5cc5e1cf11cd0f42d9159aee238e84b50a7))
- **segmentedcontrol:** updated styling for component ([5293045](https://github.com/entur/design-system/commits/529304558541fd871e6d1a3f1f7707e58f610189))
- **textarea:** fix label position on async value bug ([54a4d74](https://github.com/entur/design-system/commits/54a4d747ab1fbd2ac5ef56b7fe3a7f31c095604e))
- **textfield:** fix label position if size=large ([88fd29e](https://github.com/entur/design-system/commits/88fd29e78895f4e8a34288194b3c1a35eb28ffda))
- **textfield:** fix label position on async value bug ([25a23a3](https://github.com/entur/design-system/commits/25a23a3df1889014cb665cdb831dc2f655b0778a))

# [4.2.0](https://github.com/entur/design-system/compare/@entur/form@4.1.0...@entur/form@4.2.0) (2021-01-13)

### Bug Fixes

- add support for static label in internal components ([010d767](https://github.com/entur/design-system/commits/010d767a3759d5b927e0bc3c53f534957ebd0ad8))
- fix overflow issues in label tooltip ([9c4537b](https://github.com/entur/design-system/commits/9c4537bc9dbe78129598a9b8587cde6093b0e1e6))
- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

### Features

- **textarea:** add disablelabelanimation prop ([d923a70](https://github.com/entur/design-system/commits/d923a7076f4d7ee1a1d5f8748454eb0ed0e6d3c9))
- **textfield:** add disablelabelanimation prop ([5be6c33](https://github.com/entur/design-system/commits/5be6c3367c5f056281e653d35cdc97bf00048b93))

# [4.1.0](https://github.com/entur/design-system/compare/@entur/form@4.0.8...@entur/form@4.1.0) (2021-01-05)

### Bug Fixes

- **baseformcontrol:** improve typings on internal component ([8ef826a](https://github.com/entur/design-system/commits/8ef826ac2d8733ced354b3a954ba5bcb34ec623c))
- **inputgrouplabel:** upgrade label props from string to reactnode ([46421d5](https://github.com/entur/design-system/commits/46421d538d4d8a5b49b163f0a41325aa5b390be7))
- **radiopanel:** fix improper typing for size and title prop ([37e9419](https://github.com/entur/design-system/commits/37e9419c17adec4560c2d9c18183e6d9f0307bfa))
- **textarea:** fix text pos when defaultValue is used ([79d9780](https://github.com/entur/design-system/commits/79d978079bac0da12664e0b83f14407c033906d3))
- **textarea:** update internal prop usage ([351727e](https://github.com/entur/design-system/commits/351727e3016434e13abd2b8b0f70e2e6ebe64f6b))
- **textfield:** fix label pos when defaultvalue is used ([c117037](https://github.com/entur/design-system/commits/c1170370988742ecd6f49cab327a5d31353ff5ba))
- **textfield:** improve typings of rest props ([df5f460](https://github.com/entur/design-system/commits/df5f4604368f6dd0667ba4c715463b6c18adcdb7))

### Features

- **checkbox:** add reduceclickarea prop ([449845f](https://github.com/entur/design-system/commits/449845f966121103dd589d4d4bb18e2b4c16fb94))

## [4.0.8](https://github.com/entur/design-system/compare/@entur/form@4.0.7...@entur/form@4.0.8) (2020-12-04)

### Bug Fixes

- **baseformcontrol:** improve typings ([a147e27](https://github.com/entur/design-system/commits/a147e275460c79d67595d3a7d44fde94c3db5504))
- **checkbox:** improve typings ([fdf9447](https://github.com/entur/design-system/commits/fdf94478e208b13969477b1d18e87eb2a79cea02))
- **radio:** improve typings ([9985231](https://github.com/entur/design-system/commits/9985231c29900caa2fd0f8a0d9b46e6713a5377a))
- **radiopanel:** improve typings ([c6b4d41](https://github.com/entur/design-system/commits/c6b4d41792826546f9c6a67aab6189a194d3f803))
- **switch:** improve typings ([3c28dc9](https://github.com/entur/design-system/commits/3c28dc95d473d673136ace4782064b74e82b7c2c))
- **textarea:** improve typings ([5cf3b05](https://github.com/entur/design-system/commits/5cf3b0524cd5dcf51c91c20bc49d58e2a9e10994))
- **textarea:** make labeltooltip prop typings optional ([211e939](https://github.com/entur/design-system/commits/211e939a13d93a25c4b438043840c5623f156961))
- **textfield:** improve typings ([a331093](https://github.com/entur/design-system/commits/a33109379346671ab48e4003b4561997e1aef296))
- **travelswitch:** improve typings ([8441b96](https://github.com/entur/design-system/commits/8441b96563ebbe808c4c6f77a3154286f30b7025))

## [4.0.7](https://github.com/entur/design-system/compare/@entur/form@4.0.6...@entur/form@4.0.7) (2020-11-26)

### Bug Fixes

- **textarea:** labeltooltip prop is optional ([d27757a](https://github.com/entur/design-system/commits/d27757a022395bb723da6ec7f7469b0f4eea0d1a))

## [4.0.6](https://github.com/entur/design-system/compare/@entur/form@4.0.5...@entur/form@4.0.6) (2020-11-10)

**Note:** Version bump only for package @entur/form

## [4.0.5](https://github.com/entur/design-system/compare/@entur/form@4.0.4...@entur/form@4.0.5) (2020-11-05)

### Bug Fixes

- **switch:** improve css specificity to avoid icon color bug ([63a984f](https://github.com/entur/design-system/commits/63a984f21f223b8f24f03b54a9bec433a6a005ed))

## [4.0.4](https://github.com/entur/design-system/compare/@entur/form@4.0.3...@entur/form@4.0.4) (2020-10-28)

### Bug Fixes

- **textarea:** fix onchange bug where event is undefined ([7ca8c03](https://github.com/entur/design-system/commits/7ca8c03cc16936f634fbc44cd1ea386461b106ae))

## [4.0.3](https://github.com/entur/design-system/compare/@entur/form@4.0.2...@entur/form@4.0.3) (2020-10-23)

### Bug Fixes

- **baseformcontrol:** adjust background color for readonly inputs ([94be935](https://github.com/entur/design-system/commits/94be93517bda29e9dab2dea104ef0400a3c23de9))
- **feedback text:** remove info icon if variant is info ([0d99020](https://github.com/entur/design-system/commits/0d9902039b8795a696fae425eb72d33520e4ea84))

## [4.0.2](https://github.com/entur/design-system/compare/@entur/form@4.0.1...@entur/form@4.0.2) (2020-10-16)

**Note:** Version bump only for package @entur/form

## [4.0.1](https://github.com/entur/design-system/compare/@entur/form@4.0.0...@entur/form@4.0.1) (2020-10-09)

### Bug Fixes

- **textarea:** fix onchange bug ([b52b45f](https://github.com/entur/design-system/commits/b52b45f3c6d5c687cd2eba5dfa96b79b56c70d1f))
- **textfield:** fix onchange bug ([abeed8c](https://github.com/entur/design-system/commits/abeed8c6d8a1e57e797d741fbb0f786e44d67468))

# [4.0.0](https://github.com/entur/design-system/compare/@entur/form@3.4.7...@entur/form@4.0.0) (2020-10-09)

### Bug Fixes

- **baseformcontrol:** update to accomadate deprecation of inputgroup ([aded2ac](https://github.com/entur/design-system/commits/aded2ac6099ae3848d3fcbce3473c0fa2493b35e))
- **input components:** add new styling for variants and hover ([7913aae](https://github.com/entur/design-system/commits/7913aae2ba93c7b4667204ba984e17fad25f09e5))
- **inputgroup:** deprecate inputgroup ([d6e7c11](https://github.com/entur/design-system/commits/d6e7c11ec43fe331482061b8d047eb2ec2d845de))
- **segmented control:** adjust height to accomadate new input fields ([1a1bd68](https://github.com/entur/design-system/commits/1a1bd684c0f1ab601a1b0f0b18af7fae53457a81))

### Features

- **textarea:** add inputgroup props to textarea ([a7b6ff3](https://github.com/entur/design-system/commits/a7b6ff30d26de1daa8a97bea35fc540641caefff))
- **textfield:** add inputgroup props to textfield ([b7059f7](https://github.com/entur/design-system/commits/b7059f78f09eef2a57b6ba07597757c1b23613db))

### BREAKING CHANGES

- **textarea:** label is now required prop for textarea
- **textfield:** label is now a required prop for textfields to ensure a11y
- **inputgroup:** inputgroup may not function as intended as it is now deprecated in favor of using input components
  directly

## [3.4.7](https://github.com/entur/design-system/compare/@entur/form@3.4.6...@entur/form@3.4.7) (2020-09-25)

### Bug Fixes

- **radiopanel:** add divider on contrast radio panel ([d7dd956](https://github.com/entur/design-system/commits/d7dd956d0bb1b9ebec1669e67734e63f3d13834a))

## [3.4.6](https://github.com/entur/design-system/compare/@entur/form@3.4.5...@entur/form@3.4.6) (2020-09-14)

**Note:** Version bump only for package @entur/form

## [3.4.5](https://github.com/entur/design-system/compare/@entur/form@3.4.4...@entur/form@3.4.5) (2020-09-10)

**Note:** Version bump only for package @entur/form

## [3.4.4](https://github.com/entur/design-system/compare/@entur/form@3.4.3...@entur/form@3.4.4) (2020-09-02)

### Bug Fixes

- **baseformcontrol:** shift font size for new token ([0f64d35](https://github.com/entur/design-system/commits/0f64d357f16abedbd7d40b31d9c25c1f4f6afe23))
- **radiopanel:** shift font size for new token ([21ecdd4](https://github.com/entur/design-system/commits/21ecdd4c36193e2f1167b5165319e279d03218fb))
- fix font size for prepend and append ([8335cbf](https://github.com/entur/design-system/commits/8335cbf0f7bb79b1e5bd1257e7350ed53b324ea4))

## [3.4.3](https://github.com/entur/design-system/compare/@entur/form@3.4.2...@entur/form@3.4.3) (2020-08-26)

### Bug Fixes

- **baseformcontrol:** forwardreferncing for baseformcontrol ([0350f52](https://github.com/entur/design-system/commits/0350f5213d98ac8d71748d391fa06d5f3ab9ee1e))
- **textfield:** adjust size large styling further ([6e053e2](https://github.com/entur/design-system/commits/6e053e28714b5d6d881cd42e5cd5a0567ca38f24))
- **textfield:** fix aria-invalid bug ([348fbb1](https://github.com/entur/design-system/commits/348fbb12031d5b97407f2a1a46512e5f1bbe6b99))

## [3.4.2](https://github.com/entur/design-system/compare/@entur/form@3.4.1...@entur/form@3.4.2) (2020-08-20)

### Bug Fixes

- **textfield:** fix fontsize for append/prepend on size=large ([354d47c](https://github.com/entur/design-system/commits/354d47c2da6230087c0f2270496f6b4b2dd1e636))

## [3.4.1](https://github.com/entur/design-system/compare/@entur/form@3.4.0...@entur/form@3.4.1) (2020-08-19)

### Bug Fixes

- **text field:** fix font size for large text fields ([640caef](https://github.com/entur/design-system/commits/640caefaa252b9e3c3f6d200c21f8d4a077e735d))

# [3.4.0](https://github.com/entur/design-system/compare/@entur/form@3.3.0...@entur/form@3.4.0) (2020-08-14)

### Bug Fixes

- **text area:** fix disabled not being applied to text area ([2dc5529](https://github.com/entur/design-system/commits/2dc5529f979e87058d7c9827a529fffaa3a26524))
- **text field:** increase font size on text field when size=large ([682ff1a](https://github.com/entur/design-system/commits/682ff1aeb5739336cea8b66ba58f76bc9f8ef90f))

### Features

- **radio panel:** add hideCheckbox prop ([b485311](https://github.com/entur/design-system/commits/b4853115c01597c2e299905061c07415b50fae6f))

# [3.3.0](https://github.com/entur/design-system/compare/@entur/form@3.2.1...@entur/form@3.3.0) (2020-08-11)

### Features

- **textfield:** add size prop to textfield ([3389e0d](https://github.com/entur/design-system/commits/3389e0db294b41cd71b6f8b62b8340ffe16d64d9))

## [3.2.1](https://github.com/entur/design-system/compare/@entur/form@3.2.0...@entur/form@3.2.1) (2020-07-24)

**Note:** Version bump only for package @entur/form

# [3.2.0](https://github.com/entur/design-system/compare/@entur/form@3.1.3...@entur/form@3.2.0) (2020-07-22)

### Bug Fixes

- **formcontrol:** set min height to a proper value ([2a58ef6](https://github.com/entur/design-system/commits/2a58ef6f11ff919669cbc50b8c6c5e08ed44f403))

### Features

- **radiopanel:** add new component, radiopanel ([6519377](https://github.com/entur/design-system/commits/65193779a5fdf0304951d0285f084654a617a783))

## [3.1.3](https://github.com/entur/design-system/compare/@entur/form@3.1.2...@entur/form@3.1.3) (2020-07-16)

### Bug Fixes

- fix disabled forms styling when disabled ([6edbaab](https://github.com/entur/design-system/commits/6edbaabb21767ae024a4c2a068187e3816b8ad0e))

## [3.1.2](https://github.com/entur/design-system/compare/@entur/form@3.1.1...@entur/form@3.1.2) (2020-07-13)

**Note:** Version bump only for package @entur/form

## [3.1.1](https://github.com/entur/design-system/compare/@entur/form@3.1.0...@entur/form@3.1.1) (2020-07-09)

**Note:** Version bump only for package @entur/form

# [3.1.0](https://github.com/entur/design-system/compare/@entur/form@3.0.3...@entur/form@3.1.0) (2020-07-03)

### Bug Fixes

- fix typogragphy element for feedbacktext ([0ee5ede](https://github.com/entur/design-system/commits/0ee5edee7ea9788287a75bbd0944c286caf30ec8))

### Features

- add required prop for inputgroups ([5e07a9c](https://github.com/entur/design-system/commits/5e07a9cb56c0f6d73eed99cd77662f544bee756d))

## [3.0.3](https://github.com/entur/design-system/compare/@entur/form@3.0.2...@entur/form@3.0.3) (2020-06-17)

### Bug Fixes

- avoid resizing feedback icon bug ([8d15688](https://github.com/entur/design-system/commits/8d1568881bd10a142412d9d290842471ad4949a4))
- classname prop, and prop spreading for feedbacktext ([e794b3a](https://github.com/entur/design-system/commits/e794b3acb9e249dff3e62c5f4023433b6a306f77))
- fix wrong definition of forward referencing ([e5cad92](https://github.com/entur/design-system/commits/e5cad92c59bc6453ab4dbe9a18c4c7e42dd7e00d))

## [3.0.2](https://github.com/entur/design-system/compare/@entur/form@3.0.1...@entur/form@3.0.2) (2020-05-27)

**Note:** Version bump only for package @entur/form

## [3.0.1](https://github.com/entur/design-system/compare/@entur/form@3.0.0...@entur/form@3.0.1) (2020-05-26)

### Bug Fixes

- readjust fieldset to use label instead of heading4 ([feafc73](https://github.com/entur/design-system/commits/feafc73cfc6a9e08342c9e2c41001d78eef4f182))

# [3.0.0](https://github.com/entur/design-system/compare/@entur/form@2.5.5...@entur/form@3.0.0) (2020-05-20)

### Bug Fixes

- fix focus styling for segmented control ([855bda0](https://github.com/entur/design-system/commits/855bda0c78479dd9d30393fe1874c3f5265e5673))

### Code Refactoring

- netex naming for travelswitch ([c5424e3](https://github.com/entur/design-system/commits/c5424e3793264d8432816bdefcb4c557d1dbe607))

### BREAKING CHANGES

- updated naming of transport modes to follow netex standard

## [2.5.5](https://github.com/entur/design-system/compare/@entur/form@2.5.4...@entur/form@2.5.5) (2020-04-27)

**Note:** Version bump only for package @entur/form

## [2.5.4](https://github.com/entur/design-system/compare/@entur/form@2.5.3...@entur/form@2.5.4) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [2.5.3](https://github.com/entur/design-system/compare/@entur/form@2.5.2...@entur/form@2.5.3) (2020-04-08)

**Note:** Version bump only for package @entur/form

## [2.5.2](https://github.com/entur/design-system/compare/@entur/form@2.5.0...@entur/form@2.5.2) (2020-03-25)

### Bug Fixes

- adjust segmentedChoice size=medium and fontsize increase ([e72684e](https://github.com/entur/design-system/commits/e72684e658a4bee8915dee2f7f0f87d3d70612b5))
- remove fieldset for radiogroup if no label is given ([a1abcfc](https://github.com/entur/design-system/commits/a1abcfcbce2b2009483cd42c1b0145749999ea33))
- update design for radio buttons ([1b49dcf](https://github.com/entur/design-system/commits/1b49dcf3eaaf235e39bf67888a68a2a0e0020809))

## [2.5.1](https://github.com/entur/design-system/compare/@entur/form@2.5.0...@entur/form@2.5.1) (2020-03-25)

### Bug Fixes

- adjust segmentedChoice size=medium and fontsize increase ([e72684e](https://github.com/entur/design-system/commits/e72684e658a4bee8915dee2f7f0f87d3d70612b5))
- remove fieldset for radiogroup if no label is given ([a1abcfc](https://github.com/entur/design-system/commits/a1abcfcbce2b2009483cd42c1b0145749999ea33))
- update design for radio buttons ([1b49dcf](https://github.com/entur/design-system/commits/1b49dcf3eaaf235e39bf67888a68a2a0e0020809))

# [2.5.0](https://github.com/entur/design-system/compare/@entur/form@2.4.3...@entur/form@2.5.0) (2020-03-20)

### Bug Fixes

- **inputgroup:** add dependency to tooltip ([03fa516](https://github.com/entur/design-system/commits/03fa5161afabcaecda8e277b5194d7a47dde8902))

### Features

- **inputgroup:** add a label tooltip ([ecf4523](https://github.com/entur/design-system/commits/ecf4523e03b035b9e44581822a03012a54fd512d))

## [2.4.3](https://github.com/entur/design-system/compare/@entur/form@2.4.1...@entur/form@2.4.3) (2020-03-18)

### Bug Fixes

- add type to onChange for radiogroup and checkbox ([c46e5dd](https://github.com/entur/design-system/commits/c46e5dd45edf580d7f620fd573467029651f88e1))

## [2.4.2](https://github.com/entur/design-system/compare/@entur/form@2.4.1...@entur/form@2.4.2) (2020-03-17)

### Bug Fixes

- **RadioGroup**: Specified onChange to be of type `React.ChangeEvent<HTMLInputElement>`
- **Checkbox**: Specified onChange to be of type `React.ChangeEvent<HTMLInputElement>`

## [2.4.1](https://github.com/entur/design-system/compare/@entur/form@2.4.0...@entur/form@2.4.1) (2020-03-05)

**Note:** Version bump only for package @entur/form

# [2.4.0](https://github.com/entur/design-system/compare/@entur/form@2.3.5...@entur/form@2.4.0) (2020-02-26)

### Bug Fixes

- removed vertical padding for inputgroups next to each other ([a164ceb](https://github.com/entur/design-system/commits/a164ceb66e56965862d467508f5258e0f42d6012))
- **form:** add airportTrain and airportBus to transport type ([7ccbbb4](https://github.com/entur/design-system/commits/7ccbbb4d61cbe5a491187f8aa95f1ade891568e5))
- **form:** correct airportLinkTrain to airportLinkRail ([86a0e1f](https://github.com/entur/design-system/commits/86a0e1f622c814ebdb193a9d7e001131d2bd7df2))
- **form:** netex-ify English names for flybuss and flytog ([865f10d](https://github.com/entur/design-system/commits/865f10debab6a29b0f38e5b68eae5eb0c0f38fef))

### Features

- **form:** add airportBus and airportTrain to TravelSwitch ([91e2d4e](https://github.com/entur/design-system/commits/91e2d4ef67589e61a6f168bad43c8bfb52975ab7))

## [2.3.5](https://github.com/entur/design-system/compare/@entur/form@2.3.4...@entur/form@2.3.5) (2020-02-20)

**Note:** Version bump only for package @entur/form

## [2.3.4](https://github.com/entur/design-system/compare/@entur/form@2.3.3...@entur/form@2.3.4) (2020-02-14)

**Note:** Version bump only for package @entur/form

## [2.3.3](https://github.com/entur/design-system/compare/@entur/form@2.3.2...@entur/form@2.3.3) (2020-02-12)

### Bug Fixes

- add size prop, for support of larger segmented controls to align with input fields ([e761945](https://github.com/entur/design-system/commits/e761945ceab7bf49dd3da1671f287a18fc5c1652))
- adding styling for disabled checkboxes, according to design-discussions ([52ffb2a](https://github.com/entur/design-system/commits/52ffb2a8203a3dc49eb158a719177232afa43cd1))
- proper styling for disabled checkbox ([57b5d71](https://github.com/entur/design-system/commits/57b5d719d1b0cadb15302fe652503f9014780456))

## [2.3.2](https://github.com/entur/design-system/compare/@entur/form@2.3.1...@entur/form@2.3.2) (2020-02-10)

### Bug Fixes

- update styling for input fields ([24cbccf](https://github.com/entur/design-system/commits/24cbccf2b6c278c34101cf6cc827fbc4df0bfe64))

## [2.3.1](https://github.com/entur/design-system/compare/@entur/form@2.3.0...@entur/form@2.3.1) (2020-02-05)

### Bug Fixes

- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

# [2.3.0](https://github.com/entur/design-system/compare/@entur/form@2.2.5...@entur/form@2.3.0) (2020-01-31)

### Bug Fixes

- **SegmentedControl:** improve the error message slightly ([8df42c8](https://github.com/entur/design-system/commits/8df42c8b8905fd4f9b8de7719422027770a3e7b5))

### Features

- add the SegmentedControl and SegmentedGroup components ([59fbd54](https://github.com/entur/design-system/commits/59fbd543211d5222f17a365dd7fbb583fcf92373))
- rename to SegmentedControl and SegmentedChoice ([a1919b1](https://github.com/entur/design-system/commits/a1919b17151ba278926a2d00fa1c9639164a7b0b))

## [2.2.5](https://github.com/entur/design-system/compare/@entur/form@2.2.4...@entur/form@2.2.5) (2020-01-28)

**Note:** Version bump only for package @entur/form

## [2.2.4](https://github.com/entur/design-system/compare/@entur/form@2.2.3...@entur/form@2.2.4) (2020-01-27)

### Bug Fixes

- adjust typography ([e630ebc](https://github.com/entur/design-system/commits/e630ebcfbf1de9326b2969f919fedd19d662cbe3))
- fixing form elements to comply with new typography standards ([4de70a5](https://github.com/entur/design-system/commits/4de70a5c05a619a19bf194468d1799b5e686e0b3))
- fixing pixel alignment for switch buttons ([d8b1a5e](https://github.com/entur/design-system/commits/d8b1a5e384e2595f3b44d3c62e2ad98e23be609d))
- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [2.2.3](https://github.com/entur/design-system/compare/@entur/form@2.2.2...@entur/form@2.2.3) (2020-01-20)

**Note:** Version bump only for package @entur/form

## [2.2.2](https://github.com/entur/design-system/compare/@entur/form@2.2.1...@entur/form@2.2.2) (2020-01-14)

**Note:** Version bump only for package @entur/form

## [2.2.1](https://github.com/entur/design-system/compare/@entur/form@2.2.0...@entur/form@2.2.1) (2020-01-13)

### Bug Fixes

- placeholder and focus styling bugs fixed ([a59b972](https://github.com/entur/design-system/commits/a59b972ba3fb3239ad133903b3d84fa66bda5564))

# [2.2.0](https://github.com/entur/design-system/compare/@entur/form@2.1.1...@entur/form@2.2.0) (2020-01-10)

### Bug Fixes

- add focus styling for checkbox ([5355da4](https://github.com/entur/design-system/commits/5355da4b460ddcc706bdf1b6173fbde158de29f0))

### Features

- **Checkbox:** style prop explicitly set to label instead of being spread to input ([47f283c](https://github.com/entur/design-system/commits/47f283c303d93ccc87bf8ad424f6d6ff81b72922))

## [2.1.1](https://github.com/entur/design-system/compare/@entur/form@2.1.0...@entur/form@2.1.1) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/form@2.0.2...@entur/form@2.1.0) (2020-01-06)

### Features

- **Checkbox:** add support for indeterminate checkboxes ([a98fb42](https://github.com/entur/design-system/commits/a98fb429d3b917fc4804a5ceb7a0052ea84052ca))

## [2.0.2](https://github.com/entur/design-system/compare/@entur/form@2.0.1...@entur/form@2.0.2) (2019-12-17)

### Bug Fixes

- new and improved icon for Checkbox ([0f58e5b](https://github.com/entur/design-system/commits/0f58e5ba3f561dd57dc1a0fb9bab49d191755d11))

## [2.0.1](https://github.com/entur/design-system/compare/@entur/form@2.0.0...@entur/form@2.0.1) (2019-12-10)

**Note:** Version bump only for package @entur/form

# [2.0.0](https://github.com/entur/design-system/compare/@entur/form@1.3.2...@entur/form@2.0.0) (2019-12-10)

### Bug Fixes

- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))
- exposing BaseFormControl for use in new dropdown component ([ba859d2](https://github.com/entur/design-system/commits/ba859d2653df265413b2b23cc0bbc0a88db0b3d8))
- fixing 44px height for form-components ([a73794c](https://github.com/entur/design-system/commits/a73794c73eed4464efa90a33f7bd122be11cecce))
- fixing mobility colors on travel switch ([fbe10c6](https://github.com/entur/design-system/commits/fbe10c6119e899e63ca965606ce79b42aa7a7263))
- paragraph styling for label ([b98a5c5](https://github.com/entur/design-system/commits/b98a5c5924599fddd32ee193295551baf31b0a2f))

### Code Refactoring

- **Dropdown, DropdownItem:** remove Dropdown and DropdownItem from @entur/form ([db64c30](https://github.com/entur/design-system/commits/db64c304df278ecd37584db18cde43277537c28c))

### Features

- refactor input groups to provide flexibility ([e55d493](https://github.com/entur/design-system/commits/e55d49395baf2d2d29e8ca942415493e132c7fea))
- **switch:** adding new components: Switch and TravelSwitch ([28ca3f9](https://github.com/entur/design-system/commits/28ca3f9ce152f56382e4000d990ec3a49484b6a3))

### BREAKING CHANGES

- **Dropdown, DropdownItem:** Dropdown and DropdownItem is being moved to its own package - @entur/dropdown. Install the new
  dependency, and import Dropdown from there. See the docs on how to migrate

## [1.3.2](https://github.com/entur/design-system/compare/@entur/form@1.3.1...@entur/form@1.3.2) (2019-11-29)

### Bug Fixes

- using new box shadow tokens ([9ff30bd](https://github.com/entur/design-system/commits/9ff30bd52ad2b6e6d770565684a05e15f0b0ba9a))

## [1.3.1](https://github.com/entur/design-system/compare/@entur/form@1.3.0...@entur/form@1.3.1) (2019-11-28)

### Bug Fixes

- **Dropdown:** fix bug where dropdown options don't show ([703fd9a](https://github.com/entur/design-system/commits/703fd9a035aab7218787e487939e42b44979b112))

# [1.3.0](https://github.com/entur/design-system/compare/@entur/form@1.2.1...@entur/form@1.3.0) (2019-11-27)

### Bug Fixes

- **types:** simplify the types to avoid extraneous props ([571ac56](https://github.com/entur/design-system/commits/571ac568abb5a6b2c353d5711418d1058b51a91b))

### Features

- **InputGroup:** add support for custom class names and extra props ([aaf68de](https://github.com/entur/design-system/commits/aaf68de25959c793c5dafdc73452feb5ae63b68f))

## [1.2.1](https://github.com/entur/design-system/compare/@entur/form@1.2.0...@entur/form@1.2.1) (2019-11-25)

### Bug Fixes

- **Dropdown:** ensure color is set correctly for option items on Windows ([f2a8fce](https://github.com/entur/design-system/commits/f2a8fceaf47e34c60ff66a0c36551bddfe196e2e))
- **Dropdown:** increase the click target size of dropdowns ([b5aa231](https://github.com/entur/design-system/commits/b5aa231c359752c92e794bbbeda4d45665ed13b0))

# [1.2.0](https://github.com/entur/design-system/compare/@entur/form@1.1.0...@entur/form@1.2.0) (2019-11-22)

### Bug Fixes

- fixing potential duplication of props naming ([6efd896](https://github.com/entur/design-system/commits/6efd896d381bca09bc047dbdaec6d2629a9571db))
- **InputGroup:** increase the size of the feedback icon ([fc543b0](https://github.com/entur/design-system/commits/fc543b01fb9365140b6ee23e0031cde746155b44))

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

# [1.1.0](https://github.com/entur/design-system/compare/@entur/form@1.0.3...@entur/form@1.1.0) (2019-11-18)

### Bug Fixes

- add hover-effect for form elements in contrast sections ([a9da726](https://github.com/entur/design-system/commits/a9da7266d9500b39aa69da39b57e50ab55a8a6e4))

### Features

- add readOnly prop to Dropdown, TextField and TextArea components ([ac26116](https://github.com/entur/design-system/commits/ac26116338dce15bc23fe0fb9582f95c67c9c6e2))

## [1.0.3](https://github.com/entur/design-system/compare/@entur/form@1.0.2...@entur/form@1.0.3) (2019-11-14)

### Bug Fixes

- make form controls expand to the size of its container ([df4ff54](https://github.com/entur/design-system/commits/df4ff546d6911cedea21e025f3ff30f703cdcc18))
- **checkbox:** change types to work with newest typescript ([090d933](https://github.com/entur/design-system/commits/090d933b7b55ac6a5882e53e652d0e94c853c31f))
- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/form@1.0.1...@entur/form@1.0.2) (2019-11-07)

### Bug Fixes

- **FormControl:** fixing spacing on prepend and append ([0837844](https://github.com/entur/design-system/commits/0837844247cfcbffc99f1bb6aeb7b74cddb0c8c7))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/form@1.0.0...@entur/form@1.0.1) (2019-11-06)

**Note:** Version bump only for package @entur/form

# [1.0.0](https://github.com/entur/design-system/compare/@entur/form@0.4.0...@entur/form@1.0.0) (2019-11-04)

### Code Refactoring

- **Dropdown, TextArea, TextField:** rewrite form field implementation ([0b6b9d0](https://github.com/entur/design-system/commits/0b6b9d0d87c712366e05b6a275eea406f1a5cdb9))
- **InputGroup:** rename FormGroup to InputGroup ([520281d](https://github.com/entur/design-system/commits/520281d8dc461c73fb533db92ceed0ebf40a1823))
- **InputGroup:** rename FormGroup to InputGroup ([725f121](https://github.com/entur/design-system/commits/725f121f9597310a1c4f9e46501eeef1c8a82829))

### BREAKING CHANGES

- **InputGroup:** Rename FormGroup to InputGroup
- **InputGroup:** FormGroup is now known as InputGroup. Change your imports. Also, variant="none" is not a valid form
  control variant - pass null instead.
- **Dropdown, TextArea, TextField:** Removes width prop (now fluid by default)

# [0.4.0](https://github.com/entur/design-system/compare/@entur/form@0.3.0...@entur/form@0.4.0) (2019-10-30)

### Bug Fixes

- **FormGroup:** give adjacent form groups some margin between them ([4acc478](https://github.com/entur/design-system/commits/4acc478f1d8f71fafaed14dc7f135ea16e4533ee))
- migrate to latest version of space tokens ([4330496](https://github.com/entur/design-system/commits/4330496e269bf628f7b9b7aec75f704800201101))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))
- **FormGroup:** make FormGroup component a block element and add default space between ([56d2b6b](https://github.com/entur/design-system/commits/56d2b6bfcd7fbed77078b1c4bf9cdaa533b0d078))
- **FormGroup:** removing feedback if variant is set to 'none' ([21fe9e2](https://github.com/entur/design-system/commits/21fe9e27f78789d158eb54ebce599b254cd91aaa))
- **FormGroup:** removing required label, and styling bugs fixed ([b2a94fa](https://github.com/entur/design-system/commits/b2a94fa0c183bf81d9b0e59a9ecca9abda18c411))

### Features

- adding checkbox form component ([ef3738a](https://github.com/entur/design-system/commits/ef3738a5e25fdfe81631e87d3406a62f16487eb6))
- adding Dropdown as a form component ([4128447](https://github.com/entur/design-system/commits/41284476813b11cec6f641558864522ad837dde4))
- adding radio button as form component ([06daf66](https://github.com/entur/design-system/commits/06daf669712c49c3c65aa3f4430e3fe01c35a3bc))
- **Fieldset:** add new component Fieldset ([9085f9e](https://github.com/entur/design-system/commits/9085f9e2d7bb06a5cb96dc67901793161cd18267))
- **RadioGroup:** adding RadioGroup for use with radio-buttons ([7133c2e](https://github.com/entur/design-system/commits/7133c2eb7f04e14b0d012481d7d4f334a57a42e7))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/form@0.2.0...@entur/form@0.3.0) (2019-10-22)

### Features

- **small typography:** added Small typography and documentation ([f2c6a0a](https://github.com/entur/design-system/commits/f2c6a0a108b177efad32ca0fec0733a2072bd9d1))
- **textarea:** adding TextArea Component, including rewrite of TextField component ([37360bc](https://github.com/entur/design-system/commits/37360bcec5d0eba27dc6dc597aad4fe84fce6979))

# 0.2.0 (2019-10-11)

### Features

- **form:** formGroup component for input components ([844612f](https://github.com/entur/design-system/commits/844612f))
