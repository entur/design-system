# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.3.1](https://github.com/entur/design-system/compare/@entur/layout@5.3.0...@entur/layout@5.3.1) (2026-12-22)

### Entur Dependency Updates

- **@entur/typography:** `^3.3.0` → `^4.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#400-2026-12-22))
- **@entur/utils:** `^0.17.0` → `^0.17.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0171-2026-12-22))

# [5.3.0](https://github.com/entur/design-system/compare/@entur/layout@5.2.0...@entur/layout@5.3.0) (2026-12-15)

### Features (beta)

- **layout/beta/b2b app template:** let apps in a shadow root collapse the sidebar ([ab21ff4](https://github.com/entur/design-system/commit/ab21ff4dc84975352c5f1a54badab49e16767c99)) ([#616](https://github.com/entur/design-system/pull/616))

  Template.B2BApp now reads data-uniformen-sidebar from any ancestor of the
  sidebar, not only from <html>. An app that renders the template in a shadow
  root sets data-uniformen-sidebar on Template.B2BApp, or an element above it
  inside the root, and updates it on Uniformen's uniformen:sidebar event.
  Apps in the normal document need no changes. The specificity is unchanged.

# [5.2.0](https://github.com/entur/design-system/compare/@entur/layout@5.1.4...@entur/layout@5.2.0) (2026-12-15)

### Features (beta)

- **layout/beta/b2b app template:** add Template.B2BApp for apps with Uniformen's top bar ([5405a4f](https://github.com/entur/design-system/commit/5405a4f3106c716a6bfd57360777eca4accb1bee)) ([#598](https://github.com/entur/design-system/pull/598))

  Template.B2BApp from @entur/layout/beta places a sidebar and the main
  content under Uniformen's top bar. The sidebar collapses and expands with
  Uniformen's sidebar button, and peeks out on hover while collapsed.
  Put the dataset picker in Sidebar.Data and the footer in Sidebar.Footer.
  Give the sidebar contrast with <Contrast as={Template.B2BApp.Sidebar}>.
  Main scrolls, not the window, so scroll Main to the top on navigation.
  Adjust the layout with --eds-viewport-height, --eds-sidebar-width and
  --eds-b2bapp-main-padding.

## [5.1.4](https://github.com/entur/design-system/compare/@entur/layout@5.1.3...@entur/layout@5.1.4) (2026-12-11)

### Entur Dependency Updates

- **@entur/typography:** `^3.2.2` → `^3.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#330-2026-12-11))

## [5.1.3](https://github.com/entur/design-system/compare/@entur/layout@5.1.2...@entur/layout@5.1.3) (2026-11-27)

### Bug Fixes

- **layout/media card:** remove the invalid `eds-base-card,` class ([7e7ded3](https://github.com/entur/design-system/commit/7e7ded347ee11172af85a54ed860dbabe1703610)) ([#567](https://github.com/entur/design-system/pull/567))

  MediaCard added the class `eds-base-card,` with a trailing comma. It had no visible effect, since BaseCard already sets `eds-base-card`.

## [5.1.2](https://github.com/entur/design-system/compare/@entur/layout@5.1.1...@entur/layout@5.1.2) (2026-11-11)

### Bug Fixes

- **layout:** keep component types working with React 19 types ([5a573db](https://github.com/entur/design-system/commit/5a573db5bd0858260081c3b61cf0223dc6254c6e)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

## [5.1.1](https://github.com/entur/design-system/compare/@entur/layout@5.1.0...@entur/layout@5.1.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [5.1.0](https://github.com/entur/design-system/compare/@entur/layout@5.0.1...@entur/layout@5.1.0) (2026-10-28)

### Features

- **layout:** add a stylesheet without base tokens ([8846e62](https://github.com/entur/design-system/commit/8846e6255bb166ccc11878a4a062e92722248aee)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/layout/styles/no-base-tokens instead of @entur/layout/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

### Features (beta)

- **layout/beta:** name the spacing scale in whole steps ([c12b4f1](https://github.com/entur/design-system/commit/c12b4f19895bd650c5cd54b5cda161f1c5d0d00d)) ([#504](https://github.com/entur/design-system/pull/504))

  `gap`, `rowGap` and `columnGap` now use one name per step:
  `2xs`, `xs`, `s`, `m`, `lg`, `xl`, `2xl` … `13xl`. The in-between names are
  gone, and every value keeps its size under a new name.

- **layout/beta:** read the spacing scale from @entur/tokens ([c5f58b0](https://github.com/entur/design-system/commit/c5f58b0e6ba501aba6493117e07f3aa3a23ecefa)) ([#504](https://github.com/entur/design-system/pull/504))

  `gap`, `rowGap` and `columnGap` now use the shared spacing tokens. The
  layout beta styles no longer define their own spacing variables.

### BREAKING CHANGES (beta)

- **layout/beta:** If you use the spacing CSS variables directly, rename
  them with a `spacing-` prefix: `var(--m)` → `var(--spacing-m)`,
  `var(--lg)` → `var(--spacing-lg)` and so on.
- **layout/beta:** From `m` and up, the names now point to different sizes,
  and TypeScript will not catch it. Rename to keep your layout:
  `s-m` → `m`, `m` → `lg`, `m-l` → `xl`, `l` → `2xl`, `xl` → `3xl`,
  `2xl` → `4xl`, and so on up to `11xl` → `13xl`. `2xs`, `xs` and `s` are
  unchanged. The same applies if you use the CSS variables (`var(--m)` …)
  directly.

## [5.0.1](https://github.com/entur/design-system/compare/@entur/layout@5.0.0...@entur/layout@5.0.1) (2026-09-18)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

# [5.0.0](https://github.com/entur/design-system/compare/@entur/layout@4.0.5...@entur/layout@5.0.0) (2026-09-16)

### Features

- **layout/badge:** deprecate StatusBadge and Badge type="status" for Tag ([437e1ea](https://github.com/entur/design-system/commit/437e1ea55d2f1aaf07f7a3d718e1bbdd720b68f1)) ([#479](https://github.com/entur/design-system/pull/479))

  Use `Tag` instead. `variant="primary"` has no direct equivalent — `neutral`
  is the closest match. `type` defaults to `"status"`, so a plain `<Badge>`
  is covered by this too, and logs a deprecation warning in development.

  `BulletBadge` and `NotificationBadge` are unaffected, and nothing is
  removed: both components and the status styles keep working.

- **layout/tag:** redesign Tag with colour variants and sizes ([c1c9ef0](https://github.com/entur/design-system/commit/c1c9ef0d4780cfefa5c39fcfa653a0287270eb35)) ([#479](https://github.com/entur/design-system/pull/479))

  Tag has a new design, and gains a `variant` prop with nine category hues,
  `neutral`, and the four status variants `success`, `warning`, `negative` and
  `information`. A `size` prop takes `small`, `medium` or `large`.

  Colours come from tokens, so Tag themes correctly in dark mode and on
  contrast surfaces. Tag renders as a `span`, so it is valid inside a
  paragraph; an `as="span"` override can be removed.

  Icons are passed as `children` and inherit the text colour. The label sits
  optically centred at every size. A long label is clipped at the edge of its
  container instead of overflowing it, and a Tag rendered as a link gets a
  focus indicator.

  `compact` is deprecated in favour of `size="small"`. It still works, and an
  explicit `size` takes precedence over it.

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

### BREAKING CHANGES

- **layout/tag:** Tag has a new look. It takes over the visual form the status
  badge had and no longer uppercases its label, so anywhere you have styled on
  top of the old appearance needs a look.

  The root element is a `span` rather than a `div`. A `ref` typed as
  `HTMLDivElement`, and a selector like `div.eds-tag`, both need updating.

## [4.0.5](https://github.com/entur/design-system/compare/@entur/layout@4.0.4...@entur/layout@4.0.5) (2026-09-08)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

## [4.0.4](https://github.com/entur/design-system/compare/@entur/layout@4.0.3...@entur/layout@4.0.4) (2026-08-28)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.2` → `^10.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1003-2026-08-28))
- **@entur/tokens:** `^4.0.1` → `^4.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#410-2026-08-28))
- **@entur/typography:** `^3.0.3` → `^3.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#304-2026-08-28))

## [4.0.3](https://github.com/entur/design-system/compare/@entur/layout@4.0.2...@entur/layout@4.0.3) (2026-08-20)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.1` → `^10.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1002-2026-08-20))
- **@entur/typography:** `^3.0.2` → `^3.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#303-2026-08-20))

## [4.0.2](https://github.com/entur/design-system/compare/@entur/layout@4.0.1...@entur/layout@4.0.2) (2026-08-13)

### Entur Dependency Updates

- **@entur/typography:** `^3.0.1` → `^3.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#302-2026-08-13))
- **@entur/utils:** `^0.14.1` → `^0.15.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0150-2026-08-13))

## [4.0.1](https://github.com/entur/design-system/compare/@entur/layout@4.0.0...@entur/layout@4.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/typography:** `^3.0.0` → `^3.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#301-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [4.0.0](https://github.com/entur/design-system/compare/@entur/layout@3.7.5...@entur/layout@4.0.0) (2026-07-30)

### Bug Fixes

- **layout:** remove React.FC in favor of typed function parameters ([a57ff97](https://github.com/entur/design-system/commit/a57ff97ec925127b0147f02a13f2ac6efe9709a4)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **layout:** require React 18 as minimum peer dependency ([467cf46](https://github.com/entur/design-system/commit/467cf46e4867fec2646cb13011436adc860f0ec4)) ([#276](https://github.com/entur/design-system/pull/276))

- **layout:** tighten exports field and remove dist/\* wildcard ([76f1930](https://github.com/entur/design-system/commit/76f193093e6030eba848f7e2f7b97632ad50f842)) ([#276](https://github.com/entur/design-system/pull/276))

  Replaces ./dist/\* wildcard with explicit ./styles and ./dist/styles.css
  entries. Consumers no longer need bundler aliases for ESM resolution.

### Bug Fixes (beta)

- **layout/beta/flex, layout/beta/grid:** replace JS breakpoint hook with CSS custom property cascade ([fedec15](https://github.com/entur/design-system/commit/fedec153f0386aa4dac324c38a1a493b7f4ed9b8)) ([#276](https://github.com/entur/design-system/pull/276))

  useResponsiveValue used window.innerWidth via useSyncExternalStore, causing
  SSR failures and hydration mismatches. Responsive props now emit per-breakpoint
  CSS vars (e.g. --flex-direction-base, --flex-direction-m); SCSS fallback chains
  handle inheritance so unset breakpoints automatically inherit from the previous
  one. No JS breakpoint detection, no LayoutProvider context required.

  Also: require base key in ResponsiveValue objects (was optional with s key),
  simplify row-gap/column-gap cascade by resolving gap fallback in JS
  (rowGap ?? gap), and add minWidth/maxWidth props to Grid.

- **layout/beta/grid:** resolve grid-column shorthand override bug and restore default gap ([f9a8eb1](https://github.com/entur/design-system/commit/f9a8eb1b663542125092047cb1e6366150878b7e)) ([#276](https://github.com/entur/design-system/pull/276))

  CSS longhands (grid-column-start/end) declared after the grid-column
  shorthand always override it — even when their vars are unset (initial
  resolves to auto via IACVT). This caused colSpan/rowSpan to silently
  have no effect.

  Remove grid-column/grid-row shorthands from CSS entirely. colSpan and
  rowSpan now write directly to start/end vars, with slash values like
  "1 / -1" parsed into separate start and end vars. Also update
  Portal.scss which referenced the removed --grid-item-row-base var.

  Restore gap="m" default that was unintentionally dropped in 81f70eccf
  when replacing the JS breakpoint hook with CSS custom property cascade.

- **layout/beta/grid:** warn on invalid responsive breakpoint keys instead of rendering them ([1167efe](https://github.com/entur/design-system/commit/1167efe628bde62a5fb580fdf562c5589238702b)) ([#276](https://github.com/entur/design-system/pull/276))

  Adds dev-mode warnings when consumers pass unknown breakpoint keys
  (e.g. "sm", "md") or omit the required "base" key. Invalid keys are
  ignored instead of being passed through as CSS vars.

- **layout/beta/layout provider:** use useSyncExternalStore for responsive breakpoints ([e32586e](https://github.com/entur/design-system/commit/e32586e3c1995f060bf705440184109d2ffe48bb)) ([#276](https://github.com/entur/design-system/pull/276))

  Replaces useState + useEffect + matchMedia subscription with
  useSyncExternalStore, making breakpoint detection concurrent-rendering
  safe and SSR-compatible via getServerSnapshot (defaults to 's').

### Features (beta)

- **layout/beta/flex, layout/beta/grid:** add s breakpoint, placement props, and size constraints ([14353fe](https://github.com/entur/design-system/commit/14353fed95858537ce09ceb329b5b9dbf80e0cc5)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **layout:** undocumented deep imports into dist/ may break.

- **layout:** require React 18 as minimum peer dependency

## [3.7.5](https://github.com/entur/design-system/compare/@entur/layout@3.7.4...@entur/layout@3.7.5) (2026-07-03)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.3` → `^9.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#904-2026-07-03))
- **@entur/typography:** `^2.1.11` → `^2.1.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2112-2026-07-03))
- **@entur/utils:** `^0.13.5` → `^0.13.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0136-2026-07-03))

## [3.7.4](https://github.com/entur/design-system/compare/@entur/layout@3.7.2...@entur/layout@3.7.4) (2026-06-22)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.2` → `^9.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#903-2026-06-22))
- **@entur/tokens:** `^3.23.0` → `^3.24.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3240-2026-06-22))
- **@entur/typography:** `^2.1.10` → `^2.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2111-2026-06-22))

## [3.7.3](https://github.com/entur/design-system/compare/@entur/layout@3.7.2...@entur/layout@3.7.3) (2026-06-08)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [3.7.2](https://github.com/entur/design-system/compare/@entur/layout@3.7.1...@entur/layout@3.7.2) (2026-06-08)

### Entur Dependency Updates

- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

## [3.7.1](https://github.com/entur/design-system/compare/@entur/layout@3.7.0...@entur/layout@3.7.1) (2026-06-05)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.6` → `^9.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#900-2026-06-05))
- **@entur/tokens:** `^3.22.5` → `^3.23.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3230-2026-06-05))
- **@entur/typography:** `^2.1.7` → `^2.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#218-2026-06-05))
- **@entur/utils:** `^0.13.4` → `^0.13.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0135-2026-06-05))

# [3.7.0](https://github.com/entur/design-system/compare/@entur/layout@3.6.1...@entur/layout@3.7.0) (2026-05-13)

### Bug Fixes (beta)

- **layout/beta/flex:** fix props leaking into nested Flex components ([b604332](https://github.com/entur/design-system/commit/b60433256cadf371da392c740a18e532de6d6ab0)) ([#362](https://github.com/entur/design-system/pull/362))

  Props are now isolated per Flex instance. Previously, setting props
  like gap="l" on a parent Flex caused nested Flex components without
  that prop to also receive it.

- **layout/beta:** document children in prop tables and fix [@ts-expect-error](https://github.com/ts-expect-error) syntax ([fa39228](https://github.com/entur/design-system/commit/fa3922878c6ca5b6b5525449c7da27f19e86dcb6)) ([#356](https://github.com/entur/design-system/pull/356))

  Add JSDoc to children in SidebarOwnProps and Portal own-props so
  react-docgen-typescript picks up the package-local declaration
  instead of the filtered node_modules one. Regenerate JSON prop files.

  Convert {/_ @ts-expect-error _/} JSX comment in Sidebar.tsx to
  proper // @ts-expect-error inside expression containers — same
  suppression effect, conventional form.

- **layout/beta:** export FlexComponent and GridComponent callable types ([d9f61a6](https://github.com/entur/design-system/commit/d9f61a63ad4a09ebfbd9ecbae37a63409d9b936f)) ([#356](https://github.com/entur/design-system/pull/356))

  Adds FlexComponent and GridComponent as exported type aliases so
  consumers can reference the polymorphic component types directly.
  Also fixes empty prop tables for Flex, Grid, GridItem, Sidebar, and
  Portal in the documentation site.

### Features (beta)

- **layout/beta/layout-provider:** rename LayoutWrapper to LayoutProvider and update breakpoints ([8a57ba7](https://github.com/entur/design-system/commit/8a57ba77a6c1e88f9c96cdf9a77209831139190d)) ([#374](https://github.com/entur/design-system/pull/374))

### BREAKING CHANGES (beta)

- **layout/beta/layout-provider:** LayoutWrapper is renamed to LayoutProvider; import from
  LayoutProvider going forward. LayoutWrapperProps renamed to LayoutProviderProps.

- **layout/beta/layout-provider:** ResponsiveValue breakpoint keys changed from sm/md/lg to
  s/m/lg/xl. xl breakpoint added with a default of 1400px. s is not configurable
  — it is the implicit base (0px) that activates below m.

## [3.6.1](https://github.com/entur/design-system/compare/@entur/layout@3.6.0...@entur/layout@3.6.1) (2026-04-16)

### Bug Fixes (beta)

- **layout/beta/portal, layout/beta/sidebar:** fix overflow scrolling and styling issues in Portal and Sidebar ([1de520b](https://github.com/entur/design-system/commit/1de520b80bbf70372c8c573f6fd8c9b173c94b08)) ([#327](https://github.com/entur/design-system/pull/327))

  - Portal.main: add overflow: auto and max-height so main content scrolls within the fixed-height layout
  - Sidebar: remove redundant position: sticky (no-op inside fixed-height grid)
  - Sidebar: add max-height to collapsible wrapper
  - Sidebar collapse toggle: fix incorrect color token (--text-dark → --basecolors-stroke-light)

# [3.5.0](https://github.com/entur/design-system/compare/@entur/layout@3.4.2...@entur/layout@3.5.0) (2026-03-16)

### Features (beta)

- **layout/beta/sidebar:** add collapsible support to Template.Portal.Sidebar ([d2085b1](https://github.com/entur/design-system/commit/d2085b136933d0ba5855d12cb399e45965a57ab8)) ([#300](https://github.com/entur/design-system/pull/300))

  New optional props: `collapsible`, `collapsed`, `onCollapseToggle`,
  `openSidebarAriaLabel`, and `closeSidebarAriaLabel`. Supports both
  controlled and uncontrolled usage. A `useSidebarCollapsed` hook is
  exported for children to read the collapsed state.

## [3.4.1](https://github.com/entur/design-system/compare/@entur/layout@3.4.0...@entur/layout@3.4.1) (2026-02-20)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.2` → `^8.4.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#843-2026-02-20))
- **@entur/tokens:** `^3.22.1` → `^3.22.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3222-2026-02-20))
- **@entur/typography:** `^2.1.3` → `^2.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#214-2026-02-20))

# [3.4.0](https://github.com/entur/design-system/compare/@entur/layout@3.3.3...@entur/layout@3.4.0) (2026-02-05)

### Bug Fixes (beta)

- **layout/beta/template:** make portal template 100% width ([fa8b580](https://github.com/entur/design-system/commit/fa8b5808a0876eb8744a44323a6ba0bce7b3ae28))

### Features (beta)

- **layout/beta/flex:** add Flex beta component ([c265cb9](https://github.com/entur/design-system/commit/c265cb976894e71470bc744347eb99453ffa7fac)) ([#247](https://github.com/entur/design-system/pull/247))

  A wrapper substitute for css flexbox with defaults.
  Documentation coming later.

- **layout/beta/grid:** add justify and align props to Grid ([9eda387](https://github.com/entur/design-system/commit/9eda387bfcd099571d1f848cab1b75310cffa4f1))

- **layout/beta/grid:** add new Grid and Grid.Item beta components ([3f950a1](https://github.com/entur/design-system/commit/3f950a18b003742b4ab15661320cac17b8ca8214)) ([#247](https://github.com/entur/design-system/pull/247))

  This version is more flexible and allows for creating complex layouts.
  Based on CSS grid. Documentation coming later.

- **layout/beta/layout wrapper:** add optional LayoutWrapper component ([68e0c02](https://github.com/entur/design-system/commit/68e0c0223eba6a36b433bae4e8961bf0c07b67f1)) ([#247](https://github.com/entur/design-system/pull/247))

  Use this component to override default values like breakpoints etc.

- **layout/beta/template:** add template beta component for B2B portal applications ([ea4fe34](https://github.com/entur/design-system/commit/ea4fe34b9b0d46eae0dc9eb99240f5117424eb0d)) ([#247](https://github.com/entur/design-system/pull/247))

  Template to be used for B2B portals for easier setup and consistency
  accross Entur applications.

## [3.3.3](https://github.com/entur/design-system/compare/@entur/layout@3.3.2...@entur/layout@3.3.3) (2026-01-28)

### Entur Dependency Updates

- **@entur/icons:** `^8.4.1` → `^8.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#842-2026-01-28))
- **@entur/tokens:** `^3.22.0` → `^3.22.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3221-2026-01-28))
- **@entur/typography:** `^2.1.2` → `^2.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#213-2026-01-28))

## [3.3.2](https://github.com/entur/design-system/compare/@entur/layout@3.3.1...@entur/layout@3.3.2) (2026-01-23)

### Entur Dependency Updates

- **@entur/icons:** `^8.3.1` → `^8.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#841-2026-01-23))
- **@entur/tokens:** `^3.21.0` → `^3.22.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3220-2026-01-23))
- **@entur/typography:** `^2.1.0` → `^2.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#212-2026-01-23))
- **@entur/utils:** `^0.13.0` → `^0.13.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

# [3.3.0](https://github.com/entur/design-system/compare/@entur/layout@3.2.3...@entur/layout@3.3.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [3.2.3](https://github.com/entur/design-system/compare/@entur/layout@3.2.2...@entur/layout@3.2.3) (2025-11-24)

### Entur Dependency Updates

- **@entur/icons:** `^8.2.0` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#830-2025-11-24))
- **@entur/typography:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#204-2025-11-24))

## [3.2.2](https://github.com/entur/design-system/compare/@entur/layout@3.2.1...@entur/layout@3.2.2) (2025-10-20)

### Entur Dependency Updates

- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [3.2.1](https://github.com/entur/design-system/compare/@entur/layout@3.2.0...@entur/layout@3.2.1) (2025-10-17)

### Entur Dependency Updates

- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

# [3.2.0](https://github.com/entur/design-system/compare/@entur/layout@3.1.11...@entur/layout@3.2.0) (2025-09-30)

### Features

- **add travel:** add detail section to TravelTag ([0185c7a](https://github.com/entur/design-system/commit/0185c7aa2c1e5961435d9d92c7a7020c24a27c4b)) ([#151](https://github.com/entur/design-system/pull/151))

  This field is useful for e.g. adding a departure number to the tag.

## [3.1.11](https://github.com/entur/design-system/compare/@entur/layout@3.1.10...@entur/layout@3.1.11) (2025-09-24)

### Entur Dependency Updates

- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [3.1.9](https://github.com/entur/design-system/compare/@entur/layout@3.1.8...@entur/layout@3.1.9) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

## [3.1.8](https://github.com/entur/design-system/compare/@entur/layout@3.1.7...@entur/layout@3.1.8) (2025-06-27)

### Entur Dependency Updates

- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/typography:** `^1.9.11` → `^1.9.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1912-2025-06-27))

## [3.1.7](https://github.com/entur/design-system/compare/@entur/layout@3.1.6...@entur/layout@3.1.7) (2025-06-17)

### Entur Dependency Updates

- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [3.1.6](https://github.com/entur/design-system/compare/@entur/layout@3.1.6-beta.0...@entur/layout@3.1.6) (2025-06-06)

### Entur Dependency Updates

- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [3.1.6-beta.0](https://github.com/entur/design-system/compare/@entur/layout@3.1.5...@entur/layout@3.1.6-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [3.1.5](https://github.com/entur/design-system/compare/@entur/layout@3.1.4...@entur/layout@3.1.5) (2025-05-22)

### Entur Dependency Updates

- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [3.1.4](https://github.com/entur/design-system/compare/@entur/layout@3.1.3...@entur/layout@3.1.4) (2025-04-29)

### Entur Dependency Updates

- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [3.1.3](https://github.com/entur/design-system/compare/@entur/layout@3.1.2...@entur/layout@3.1.3) (2025-04-29)

### Entur Dependency Updates

- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [3.1.2](https://github.com/entur/design-system/compare/@entur/layout@3.1.1...@entur/layout@3.1.2) (2025-04-23)

### Entur Dependency Updates

- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/typography:** `^1.9.5` → `^1.9.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#196-2025-04-23))

## [3.1.1](https://github.com/entur/design-system/compare/@entur/layout@3.1.0...@entur/layout@3.1.1) (2025-04-11)

### Entur Dependency Updates

- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

# [3.1.0](https://github.com/entur/design-system/compare/@entur/layout@3.0.0...@entur/layout@3.1.0) (2025-03-24)

### Bug Fixes

- **basecard:** fix typo in box-shadow ([580a201](https://github.com/entur/design-system/commit/580a2010a73ad065a99555b1ce0bb280018f832b)) ([#66](https://github.com/entur/design-system/pull/66))
- **MediaCard:** transition on hover and docs tweeks ([e0be14c](https://github.com/entur/design-system/commit/e0be14ccbfdd78d975bf16536c4ebd427534047e)) ([#66](https://github.com/entur/design-system/pull/66))
- **navigationcard:** remove highlight-line under title on compact variant ([e6d369e](https://github.com/entur/design-system/commit/e6d369e9601f4f77014327c09e05e3f322db2d7f)) ([#66](https://github.com/entur/design-system/pull/66))

### Features

- **mediacard:** new prop orientation: horizontal ([f8caa0e](https://github.com/entur/design-system/commit/f8caa0eb6899d3c69b8dc85bd4a148791df7c587)) ([#66](https://github.com/entur/design-system/pull/66))

# [3.0.0](https://github.com/entur/design-system/compare/@entur/layout@2.4.2...@entur/layout@3.0.0) (2025-03-05)

### Bug Fixes

- **docs:** fix colorSwatch cards ([76870e2](https://github.com/entur/design-system/commit/76870e2f54fcfda34239ead6a125befcf3df81c6)) ([#54](https://github.com/entur/design-system/pull/54))
- **mediacard:** add correct background color token ([f2a3f5c](https://github.com/entur/design-system/commit/f2a3f5c5c8ca4f0f93d89a406929e7a68a09a458)) ([#54](https://github.com/entur/design-system/pull/54))
- **navigationcard:** etu-55052 add new colortokens ([85cb58d](https://github.com/entur/design-system/commit/85cb58d9d9bcdfac9b359e824298b8ad28ab4674)) ([#54](https://github.com/entur/design-system/pull/54))
- **navigationcard:** remove animation if perfers-reduced-motion ([d1ad51d](https://github.com/entur/design-system/commit/d1ad51d3384b3b9c021be3b27986bf9f8eeb1d1d)) ([#54](https://github.com/entur/design-system/pull/54))

### Features

- **card:** new design on navigation-card ([3d9b4b3](https://github.com/entur/design-system/commit/3d9b4b3e9ea235bb85456adea806251ad5a3f679)) ([#54](https://github.com/entur/design-system/pull/54))
- **navigationcard:** remove external prop ([1a35991](https://github.com/entur/design-system/commit/1a35991f745756c52b98d283e98eb0d5e52a462f)) ([#54](https://github.com/entur/design-system/pull/54))

### BREAKING CHANGES

- **navigationcard:** removed prop externalLink

## [2.4.2](https://github.com/entur/design-system/compare/@entur/layout@2.4.1...@entur/layout@2.4.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [2.4.1](https://github.com/entur/design-system/compare/@entur/layout@2.4.0...@entur/layout@2.4.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))
- **@entur/typography:** `^1.9.0` → `^1.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#191-2025-02-20))

# [2.4.0](https://github.com/entur/design-system/compare/@entur/layout@2.3.22...@entur/layout@2.4.0) (2025-01-24)

### Bug Fixes

- **badge:** replace transform with visibility ([9052754](https://github.com/entur/design-system/commit/905275481db2f1e5c7789a7e38e66181cbfd54a7)) ([#42](https://github.com/entur/design-system/pull/42))

### Features

- **badge:** add hide prop in all badges ([1f49a7a](https://github.com/entur/design-system/commit/1f49a7ac17f5d32dfccc84852b63e351b3e4605b)) ([#42](https://github.com/entur/design-system/pull/42))
- **layout:** replace focus with focus-visible ([51836ac](https://github.com/entur/design-system/commit/51836ac828f5dba97e5d1d1e6758d4a94a184a45)) ([#41](https://github.com/entur/design-system/pull/41))

## [2.3.22](https://github.com/entur/design-system/compare/@entur/layout@2.3.21...@entur/layout@2.3.22) (2025-01-15)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [2.3.21](https://github.com/entur/design-system/compare/@entur/layout@2.3.21-RC.0...@entur/layout@2.3.21) (2025-01-14)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [2.3.21-RC.0](https://github.com/entur/design-system/compare/@entur/layout@2.3.20...@entur/layout@2.3.21-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [2.3.20](https://github.com/entur/design-system/compare/@entur/layout@2.3.19...@entur/layout@2.3.20) (2024-11-20)

### Bug Fixes

- **navigation card:** remove unneccesary :before element ([e93bd59](https://github.com/entur/design-system/commit/e93bd59ea7d1b004ca6a3bb0340e23dd33d56776)) ([#11](https://github.com/entur/design-system/pull/11))

## [2.3.19](https://github.com/entur/design-system/compare/@entur/layout@2.3.18...@entur/layout@2.3.19) (2024-11-12)

**Note:** Version bump only for package @entur/layout

## [2.3.18](https://github.com/entur/design-system/compare/@entur/layout@2.3.17...@entur/layout@2.3.18) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [2.3.17](https://github.com/entur/design-system/compare/@entur/layout@2.3.16...@entur/layout@2.3.17) (2024-10-03)

**Note:** Version bump only for package @entur/layout

## [2.3.16](https://github.com/entur/design-system/compare/@entur/layout@2.3.15...@entur/layout@2.3.16) (2024-09-19)

**Note:** Version bump only for package @entur/layout

## [2.3.15](https://github.com/entur/design-system/compare/@entur/layout@2.3.14...@entur/layout@2.3.15) (2024-09-10)

**Note:** Version bump only for package @entur/layout

## [2.3.14](https://github.com/entur/design-system/compare/@entur/layout@2.3.13...@entur/layout@2.3.14) (2024-08-28)

**Note:** Version bump only for package @entur/layout

## [2.3.13](https://github.com/entur/design-system/compare/@entur/layout@2.3.12...@entur/layout@2.3.13) (2024-08-12)

**Note:** Version bump only for package @entur/layout

## [2.3.12](https://github.com/entur/design-system/compare/@entur/layout@2.3.11...@entur/layout@2.3.12) (2024-07-11)

**Note:** Version bump only for package @entur/layout

## [2.3.11](https://github.com/entur/design-system/compare/@entur/layout@2.3.10...@entur/layout@2.3.11) (2024-07-11)

**Note:** Version bump only for package @entur/layout

## [2.3.10](https://github.com/entur/design-system/compare/@entur/layout@2.3.9...@entur/layout@2.3.10) (2024-06-11)

**Note:** Version bump only for package @entur/layout

## [2.3.9](https://github.com/entur/design-system/compare/@entur/layout@2.3.8...@entur/layout@2.3.9) (2024-05-29)

**Note:** Version bump only for package @entur/layout

## [2.3.8](https://github.com/entur/design-system/compare/@entur/layout@2.3.7...@entur/layout@2.3.8) (2024-05-21)

**Note:** Version bump only for package @entur/layout

## [2.3.7](https://github.com/entur/design-system/compare/@entur/layout@2.3.6...@entur/layout@2.3.7) (2024-05-13)

**Note:** Version bump only for package @entur/layout

## [2.3.6](https://github.com/entur/design-system/compare/@entur/layout@2.3.5...@entur/layout@2.3.6) (2024-05-07)

**Note:** Version bump only for package @entur/layout

## [2.3.5](https://github.com/entur/design-system/compare/@entur/layout@2.3.4...@entur/layout@2.3.5) (2024-04-24)

**Note:** Version bump only for package @entur/layout

## [2.3.4](https://github.com/entur/design-system/compare/@entur/layout@2.3.3...@entur/layout@2.3.4) (2024-04-22)

**Note:** Version bump only for package @entur/layout

## [2.3.3](https://github.com/entur/design-system/compare/@entur/layout@2.3.2...@entur/layout@2.3.3) (2024-04-18)

**Note:** Version bump only for package @entur/layout

## [2.3.2](https://github.com/entur/design-system/compare/@entur/layout@2.3.1...@entur/layout@2.3.2) (2024-04-18)

**Note:** Version bump only for package @entur/layout

## [2.3.1](https://github.com/entur/design-system/compare/@entur/layout@2.3.0...@entur/layout@2.3.1) (2024-04-12)

**Note:** Version bump only for package @entur/layout

# [2.3.0](https://github.com/entur/design-system/compare/@entur/layout@2.2.4...@entur/layout@2.3.0) (2024-04-11)

### Features

- **badge:** add new VariantType and deprecate the old ones ([af10b23](https://github.com/entur/design-system/commits/af10b231f57f752252644fb6aeab8acc1b7f5d46))

## [2.2.4](https://github.com/entur/design-system/compare/@entur/layout@2.2.3...@entur/layout@2.2.4) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))

## [2.2.3](https://github.com/entur/design-system/compare/@entur/layout@2.2.2...@entur/layout@2.2.3) (2024-03-27)

**Note:** Version bump only for package @entur/layout

## [2.2.2](https://github.com/entur/design-system/compare/@entur/layout@2.2.1...@entur/layout@2.2.2) (2024-03-25)

**Note:** Version bump only for package @entur/layout

## [2.2.1](https://github.com/entur/design-system/compare/@entur/layout@2.2.0...@entur/layout@2.2.1) (2024-03-21)

**Note:** Version bump only for package @entur/layout

# [2.2.0](https://github.com/entur/design-system/compare/@entur/layout@2.1.57...@entur/layout@2.2.0) (2024-03-15)

### Bug Fixes

- **media card:** fix missing visable focus on hover with mediaCard ([cb056c8](https://github.com/entur/design-system/commits/cb056c8350a03b59242f212366ebb8f7ca8431be))
- **media card:** make whole mediaCard clickable by default ([59799b1](https://github.com/entur/design-system/commits/59799b1d6a74c6ccc19f7dad2b879d987094bf22))

### Features

- **media card:** add prop 'hideArrow' ([87e5056](https://github.com/entur/design-system/commits/87e5056555a870f3a86f2be7d8c60f837f55d1c3))

## [2.1.57](https://github.com/entur/design-system/compare/@entur/layout@2.1.56...@entur/layout@2.1.57) (2024-03-06)

### Bug Fixes

- **status badge:** add support for multiline status badge ([d840cb1](https://github.com/entur/design-system/commits/d840cb152c23f5798ce159cb86e11e57865524bb))

## [2.1.56](https://github.com/entur/design-system/compare/@entur/layout@2.1.55...@entur/layout@2.1.56) (2024-02-12)

**Note:** Version bump only for package @entur/layout

## [2.1.55](https://github.com/entur/design-system/compare/@entur/layout@2.1.54...@entur/layout@2.1.55) (2024-02-01)

**Note:** Version bump only for package @entur/layout

## [2.1.54](https://github.com/entur/design-system/compare/@entur/layout@2.1.53...@entur/layout@2.1.54) (2024-01-24)

**Note:** Version bump only for package @entur/layout

## [2.1.53](https://github.com/entur/design-system/compare/@entur/layout@2.1.52...@entur/layout@2.1.53) (2023-12-22)

**Note:** Version bump only for package @entur/layout

## [2.1.52](https://github.com/entur/design-system/compare/@entur/layout@2.1.51...@entur/layout@2.1.52) (2023-12-18)

**Note:** Version bump only for package @entur/layout

## [2.1.51](https://github.com/entur/design-system/compare/@entur/layout@2.1.50...@entur/layout@2.1.51) (2023-12-11)

**Note:** Version bump only for package @entur/layout

## [2.1.49](https://github.com/entur/design-system/compare/@entur/layout@2.1.48...@entur/layout@2.1.49) (2023-10-30)

**Note:** Version bump only for package @entur/layout

## [2.1.48](https://github.com/entur/design-system/compare/@entur/layout@2.1.47...@entur/layout@2.1.48) (2023-10-23)

### Bug Fixes

- **badge:** fix className prop not being applied ([6a602b0](https://github.com/entur/design-system/commits/6a602b06de5dbdc1cb8cda1147d0071102faf2ad))

## [2.1.47](https://github.com/entur/design-system/compare/@entur/layout@2.1.46...@entur/layout@2.1.47) (2023-10-11)

**Note:** Version bump only for package @entur/layout

## [2.1.46](https://github.com/entur/design-system/compare/@entur/layout@2.1.45...@entur/layout@2.1.46) (2023-10-11)

**Note:** Version bump only for package @entur/layout

## [2.1.45](https://github.com/entur/design-system/compare/@entur/layout@2.1.44...@entur/layout@2.1.45) (2023-10-06)

**Note:** Version bump only for package @entur/layout

## [2.1.44](https://github.com/entur/design-system/compare/@entur/layout@2.1.43...@entur/layout@2.1.44) (2023-10-06)

**Note:** Version bump only for package @entur/layout

## [2.1.43](https://github.com/entur/design-system/compare/@entur/layout@2.1.41...@entur/layout@2.1.43) (2023-09-25)

**Note:** Version bump only for package @entur/layout

## [2.1.42](https://github.com/entur/design-system/compare/@entur/layout@2.1.41...@entur/layout@2.1.42) (2023-09-25)

**Note:** Version bump only for package @entur/layout

## [2.1.41](https://github.com/entur/design-system/compare/@entur/layout@2.1.40...@entur/layout@2.1.41) (2023-09-08)

**Note:** Version bump only for package @entur/layout

## [2.1.40](https://github.com/entur/design-system/compare/@entur/layout@2.1.39...@entur/layout@2.1.40) (2023-08-28)

**Note:** Version bump only for package @entur/layout

## [2.1.38](https://github.com/entur/design-system/compare/@entur/layout@2.1.37...@entur/layout@2.1.38) (2023-08-10)

**Note:** Version bump only for package @entur/layout

## [2.1.37](https://github.com/entur/design-system/compare/@entur/layout@2.1.36...@entur/layout@2.1.37) (2023-08-09)

**Note:** Version bump only for package @entur/layout

## [2.1.36](https://github.com/entur/design-system/compare/@entur/layout@2.1.35...@entur/layout@2.1.36) (2023-07-19)

**Note:** Version bump only for package @entur/layout

## [2.1.35](https://github.com/entur/design-system/compare/@entur/layout@2.1.34...@entur/layout@2.1.35) (2023-07-19)

**Note:** Version bump only for package @entur/layout

## [2.1.34](https://github.com/entur/design-system/compare/@entur/layout@2.1.33...@entur/layout@2.1.34) (2023-07-18)

**Note:** Version bump only for package @entur/layout

## [2.1.33](https://github.com/entur/design-system/compare/@entur/layout@2.1.32...@entur/layout@2.1.33) (2023-05-11)

**Note:** Version bump only for package @entur/layout

## [2.1.32](https://github.com/entur/design-system/compare/@entur/layout@2.1.31...@entur/layout@2.1.32) (2023-04-24)

**Note:** Version bump only for package @entur/layout

## [2.1.31](https://github.com/entur/design-system/compare/@entur/layout@2.1.30...@entur/layout@2.1.31) (2023-04-21)

### Bug Fixes

- **card:** hide icons not needed from screen readers ([19c1e74](https://github.com/entur/design-system/commits/19c1e746947219f4348d9a5fdfd5a96e6ffa8283))

## [2.1.30](https://github.com/entur/design-system/compare/@entur/layout@2.1.27...@entur/layout@2.1.30) (2023-04-13)

### Bug Fixes

- **media card:** hide arrow icon for screen readers in media card ([729ba87](https://github.com/entur/design-system/commits/729ba87757cd4845cce3118859dbc15158b193db))
- **navigation card:** hide decorative icon for screen readers in navigation card ([ce4a1bc](https://github.com/entur/design-system/commits/ce4a1bc312c4735d616b66af2bf6a3d2300f9120))

## [2.1.29](https://github.com/entur/design-system/compare/@entur/layout@2.1.27...@entur/layout@2.1.29) (2023-04-05)

**Note:** Version bump only for package @entur/layout

## [2.1.28](https://github.com/entur/design-system/compare/@entur/layout@2.1.27...@entur/layout@2.1.28) (2023-04-04)

**Note:** Version bump only for package @entur/layout

## [2.1.27](https://github.com/entur/design-system/compare/@entur/layout@2.1.26...@entur/layout@2.1.27) (2023-04-03)

**Note:** Version bump only for package @entur/layout

## [2.1.26](https://github.com/entur/design-system/compare/@entur/layout@2.1.25...@entur/layout@2.1.26) (2023-04-03)

**Note:** Version bump only for package @entur/layout

## [2.1.25](https://github.com/entur/design-system/compare/@entur/layout@2.1.24...@entur/layout@2.1.25) (2023-03-27)

**Note:** Version bump only for package @entur/layout

## [2.1.24](https://github.com/entur/design-system/compare/@entur/layout@2.1.23...@entur/layout@2.1.24) (2023-03-13)

**Note:** Version bump only for package @entur/layout

## [2.1.23](https://github.com/entur/design-system/compare/@entur/layout@2.1.22...@entur/layout@2.1.23) (2023-03-07)

**Note:** Version bump only for package @entur/layout

## [2.1.22](https://github.com/entur/design-system/compare/@entur/layout@2.1.21...@entur/layout@2.1.22) (2023-03-03)

**Note:** Version bump only for package @entur/layout

## [2.1.21](https://github.com/entur/design-system/compare/@entur/layout@2.1.17...@entur/layout@2.1.21) (2023-02-17)

**Note:** Version bump only for package @entur/layout

## [2.1.20](https://github.com/entur/design-system/compare/@entur/layout@2.1.17...@entur/layout@2.1.20) (2023-02-15)

**Note:** Version bump only for package @entur/layout

## [2.1.19](https://github.com/entur/design-system/compare/@entur/layout@2.1.17...@entur/layout@2.1.19) (2023-02-15)

**Note:** Version bump only for package @entur/layout

## [2.1.18](https://github.com/entur/design-system/compare/@entur/layout@2.1.17...@entur/layout@2.1.18) (2023-02-09)

**Note:** Version bump only for package @entur/layout

## [2.1.17](https://github.com/entur/design-system/compare/@entur/layout@2.1.16...@entur/layout@2.1.17) (2023-02-02)

**Note:** Version bump only for package @entur/layout

## [2.1.15](https://github.com/entur/design-system/compare/@entur/layout@2.1.14...@entur/layout@2.1.15) (2023-01-19)

### Performance Improvements

- **layout:** remove usage of react-polymorphic-types in favor of own implementation in layout packa ([b7ada6d](https://github.com/entur/design-system/commits/b7ada6d7b9776cce86dea51f58c4b7ea0300451b))
- **packages:** remove all referenves to react-polymorphic-types npm-package ([e47a304](https://github.com/entur/design-system/commits/e47a304d87eb77adae5dd002e89f03026c7eadce))

## [2.1.14](https://github.com/entur/design-system/compare/@entur/layout@2.1.11...@entur/layout@2.1.14) (2022-12-09)

**Note:** Version bump only for package @entur/layout

## [2.1.13](https://github.com/entur/design-system/compare/@entur/layout@2.1.12...@entur/layout@2.1.13) (2022-11-24)

**Note:** Version bump only for package @entur/layout

## [2.1.12](https://github.com/entur/design-system/compare/@entur/layout@2.1.11...@entur/layout@2.1.12) (2022-10-31)

**Note:** Version bump only for package @entur/layout

## [2.1.10](https://github.com/entur/design-system/compare/@entur/layout@2.1.9...@entur/layout@2.1.10) (2022-08-31)

**Note:** Version bump only for package @entur/layout

## [2.1.9](https://github.com/entur/design-system/compare/@entur/layout@2.1.8...@entur/layout@2.1.9) (2022-08-24)

**Note:** Version bump only for package @entur/layout

## [2.1.8](https://github.com/entur/design-system/compare/@entur/layout@2.1.7...@entur/layout@2.1.8) (2022-08-09)

**Note:** Version bump only for package @entur/layout

## [2.1.7](https://github.com/entur/design-system/compare/@entur/layout@2.1.6...@entur/layout@2.1.7) (2022-06-02)

**Note:** Version bump only for package @entur/layout

## [2.1.6](https://github.com/entur/design-system/compare/@entur/layout@2.1.5...@entur/layout@2.1.6) (2022-05-13)

**Note:** Version bump only for package @entur/layout

## [2.1.5](https://github.com/entur/design-system/compare/@entur/layout@2.1.4...@entur/layout@2.1.5) (2022-04-27)

**Note:** Version bump only for package @entur/layout

## [2.1.4](https://github.com/entur/design-system/compare/@entur/layout@2.1.3...@entur/layout@2.1.4) (2022-02-09)

**Note:** Version bump only for package @entur/layout

## [2.1.3](https://github.com/entur/design-system/compare/@entur/layout@2.1.2...@entur/layout@2.1.3) (2021-11-17)

**Note:** Version bump only for package @entur/layout

## [2.1.2](https://github.com/entur/design-system/compare/@entur/layout@2.1.1...@entur/layout@2.1.2) (2021-09-23)

**Note:** Version bump only for package @entur/layout

## [2.1.1](https://github.com/entur/design-system/compare/@entur/layout@2.1.0...@entur/layout@2.1.1) (2021-09-07)

### Bug Fixes

- fix lint warnings ([fecb950](https://github.com/entur/design-system/commits/fecb95073921975c0c2eaea313afb63235a63589))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

# [2.1.0](https://github.com/entur/design-system/compare/@entur/layout@2.0.1...@entur/layout@2.1.0) (2021-07-16)

### Features

- **media card:** add wholeCardAsElement prop ([77bda47](https://github.com/entur/design-system/commits/77bda475dad9f80d4e95d14cc88c225bb35c11db))

## [2.0.1](https://github.com/entur/design-system/compare/@entur/layout@2.0.0...@entur/layout@2.0.1) (2021-06-25)

### Bug Fixes

- update dependencies ([8757f55](https://github.com/entur/design-system/commits/8757f551ea84321b1fec788636cef6912ba42af8))

# [2.0.0](https://github.com/entur/design-system/compare/@entur/layout@1.10.4...@entur/layout@2.0.0) (2021-06-04)

### Features

- add new component notification badge ([738d1db](https://github.com/entur/design-system/commits/738d1db64ed9bd99881aea76fcbf77624265eee8))
- add new component status badge ([f9757ba](https://github.com/entur/design-system/commits/f9757ba14e57ea5467c4770c06f4db30570de276))
- **badge:** add type prop to component ([2aba830](https://github.com/entur/design-system/commits/2aba830991cf8267534f8a2feaf89c903ac3b2e6))
- **bullet badge:** add new component bullet badge ([c6d0bce](https://github.com/entur/design-system/commits/c6d0bcea0558576b41829277fa5c2036fb2caaf0))

### BREAKING CHANGES

- **badge:** select type after your need, or use the new badge components directly

## [1.10.4](https://github.com/entur/design-system/compare/@entur/layout@1.10.3...@entur/layout@1.10.4) (2021-05-19)

### Bug Fixes

- **navigation card:** improve component styling on mobile ([4387991](https://github.com/entur/design-system/commits/4387991d6f03531edab250f855de10c2aecfe60b))

## [1.10.3](https://github.com/entur/design-system/compare/@entur/layout@1.10.2...@entur/layout@1.10.3) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

## [1.10.2](https://github.com/entur/design-system/compare/@entur/layout@1.10.1...@entur/layout@1.10.2) (2021-03-02)

**Note:** Version bump only for package @entur/layout

## [1.10.1](https://github.com/entur/design-system/compare/@entur/layout@1.10.0...@entur/layout@1.10.1) (2021-02-17)

### Bug Fixes

- **polymorphism:** update polymorphism dependency ([dc4c31d](https://github.com/entur/design-system/commits/dc4c31d8e891a46c1f0c1fbd0a6a026c1638accc))

# [1.10.0](https://github.com/entur/design-system/compare/@entur/layout@1.9.3...@entur/layout@1.10.0) (2021-01-29)

### Bug Fixes

- **navigationcard:** remove arrow icon on non compact cards ([e1d7134](https://github.com/entur/design-system/commits/e1d713422adff6cb25b883630ea1a27d4408ca2d))

### Features

- **contrast:** export contrast react-context ([793fad7](https://github.com/entur/design-system/commits/793fad790e81cc09e171e9226688711da93f8863))

## [1.9.3](https://github.com/entur/design-system/compare/@entur/layout@1.9.2...@entur/layout@1.9.3) (2021-01-20)

**Note:** Version bump only for package @entur/layout

## [1.9.2](https://github.com/entur/design-system/compare/@entur/layout@1.9.1...@entur/layout@1.9.2) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))

## [1.9.1](https://github.com/entur/design-system/compare/@entur/layout@1.9.0...@entur/layout@1.9.1) (2021-01-05)

**Note:** Version bump only for package @entur/layout

# [1.9.0](https://github.com/entur/design-system/compare/@entur/layout@1.8.3...@entur/layout@1.9.0) (2020-12-04)

### Bug Fixes

- **contrast:** improve typings ([160c495](https://github.com/entur/design-system/commits/160c4955687a3a072fd8b806799a27228153f8a9))

### Features

- **badge:** add support for polymorphic component typings ([b6aaba5](https://github.com/entur/design-system/commits/b6aaba5c9a3424798d5ab94c4d32269fd53576c2))
- **cards:** add support for polymorphic component typings ([7531e31](https://github.com/entur/design-system/commits/7531e31222f924576f8b03d0ebc90fae517e400a))
- **contrast:** add support for polymorphic component typings ([b2639ad](https://github.com/entur/design-system/commits/b2639ad289a30e9dabc213dfb92e9f12b06377d6))
- **tag:** add support for polymorphic component typings ([a9a4bf0](https://github.com/entur/design-system/commits/a9a4bf018543d57951a34284e3721380684dddb4))

## [1.8.3](https://github.com/entur/design-system/compare/@entur/layout@1.8.2...@entur/layout@1.8.3) (2020-11-05)

**Note:** Version bump only for package @entur/layout

## [1.8.2](https://github.com/entur/design-system/compare/@entur/layout@1.8.1...@entur/layout@1.8.2) (2020-10-23)

**Note:** Version bump only for package @entur/layout

## [1.8.1](https://github.com/entur/design-system/compare/@entur/layout@1.8.0...@entur/layout@1.8.1) (2020-10-09)

### Bug Fixes

- **badge:** decrease font weight ([9b7bf2f](https://github.com/entur/design-system/commits/9b7bf2f4f6676268cdc33c7461b75b56e6bdc640))

# [1.8.0](https://github.com/entur/design-system/compare/@entur/layout@1.7.5...@entur/layout@1.8.0) (2020-09-25)

### Features

- **navigation card:** add externallink prop ([37a66de](https://github.com/entur/design-system/commits/37a66de4e02022e8a54df3ea68205a05ad5ace6d))

## [1.7.5](https://github.com/entur/design-system/compare/@entur/layout@1.7.4...@entur/layout@1.7.5) (2020-09-14)

**Note:** Version bump only for package @entur/layout

## [1.7.4](https://github.com/entur/design-system/compare/@entur/layout@1.7.3...@entur/layout@1.7.4) (2020-09-02)

### Bug Fixes

- **media card:** shift font size for new token ([3185b6a](https://github.com/entur/design-system/commits/3185b6a474f1ef8c369f6aba53c2b2c28c0fa140))
- **navigation card:** shift font size for new token ([ed39b1e](https://github.com/entur/design-system/commits/ed39b1ecc15b8a06fa40d85c467e2ffd8693b15c))

## [1.7.3](https://github.com/entur/design-system/compare/@entur/layout@1.7.2...@entur/layout@1.7.3) (2020-08-19)

**Note:** Version bump only for package @entur/layout

## [1.7.2](https://github.com/entur/design-system/compare/@entur/layout@1.7.1...@entur/layout@1.7.2) (2020-08-11)

**Note:** Version bump only for package @entur/layout

## [1.7.1](https://github.com/entur/design-system/compare/@entur/layout@1.7.0...@entur/layout@1.7.1) (2020-07-24)

### Bug Fixes

- add forwardref to badge component ([7a2532e](https://github.com/entur/design-system/commits/7a2532eda6ed564f0267d918d4ba2ceca3887a9b))

# [1.7.0](https://github.com/entur/design-system/compare/@entur/layout@1.6.0...@entur/layout@1.7.0) (2020-07-13)

### Features

- add forward referencing to Contrast ([63ebcb8](https://github.com/entur/design-system/commits/63ebcb8b865b8aa71cfb85331d74292457cb2a13))
- add info and neutral variant for badge ([d187808](https://github.com/entur/design-system/commits/d187808627cd3186b52d6293cd626374ef96fa58))

# [1.6.0](https://github.com/entur/design-system/compare/@entur/layout@1.5.0...@entur/layout@1.6.0) (2020-07-09)

### Features

- add compact prop for tag component ([fe271c1](https://github.com/entur/design-system/commits/fe271c11beed22641379cc90634eb54a55d42b6a))

# [1.5.0](https://github.com/entur/design-system/compare/@entur/layout@1.4.4...@entur/layout@1.5.0) (2020-07-03)

### Features

- titleicon for compact navcard, and simplified design ([ae0d2e4](https://github.com/entur/design-system/commits/ae0d2e4e0e00d65c7edf119d96ef024b9f8eb101))

## [1.4.4](https://github.com/entur/design-system/compare/@entur/layout@1.4.3...@entur/layout@1.4.4) (2020-06-17)

**Note:** Version bump only for package @entur/layout

## [1.4.3](https://github.com/entur/design-system/compare/@entur/layout@1.4.2...@entur/layout@1.4.3) (2020-05-27)

**Note:** Version bump only for package @entur/layout

## [1.4.2](https://github.com/entur/design-system/compare/@entur/layout@1.4.1...@entur/layout@1.4.2) (2020-05-26)

**Note:** Version bump only for package @entur/layout

## [1.4.1](https://github.com/entur/design-system/compare/@entur/layout@1.4.0...@entur/layout@1.4.1) (2020-05-20)

**Note:** Version bump only for package @entur/layout

# [1.4.0](https://github.com/entur/design-system/compare/@entur/layout@1.3.6...@entur/layout@1.4.0) (2020-04-27)

### Features

- add category prop for media cards ([5ec6540](https://github.com/entur/design-system/commits/5ec65404ecf445f44ed223366d817aacf5adc9ac))

## [1.3.6](https://github.com/entur/design-system/compare/@entur/layout@1.3.5...@entur/layout@1.3.6) (2020-04-23)

### Bug Fixes

- fixed mediacard red-line bug ([d95d1d1](https://github.com/entur/design-system/commits/d95d1d1ea190db502c224f135d15fb3f80002806))
- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

## [1.3.5](https://github.com/entur/design-system/compare/@entur/layout@1.3.4...@entur/layout@1.3.5) (2020-04-08)

### Bug Fixes

- fix border color for cards in contrast ([564aa85](https://github.com/entur/design-system/commits/564aa85014b63bda47159fb7782a4a71577e9a7d))

## [1.3.4](https://github.com/entur/design-system/compare/@entur/layout@1.3.2...@entur/layout@1.3.4) (2020-03-25)

### Bug Fixes

- add thin border to navigationcards ([b4be3e7](https://github.com/entur/design-system/commits/b4be3e71f5146f55f5ab383b9e344b15a2e8f0ab))

## [1.3.3](https://github.com/entur/design-system/compare/@entur/layout@1.3.2...@entur/layout@1.3.3) (2020-03-25)

### Bug Fixes

- add thin border to navigationcards ([b4be3e7](https://github.com/entur/design-system/commits/b4be3e71f5146f55f5ab383b9e344b15a2e8f0ab))

## [1.3.2](https://github.com/entur/design-system/compare/@entur/layout@1.3.1...@entur/layout@1.3.2) (2020-03-20)

### Bug Fixes

- small styling tweak for cards ([a616522](https://github.com/entur/design-system/commits/a61652276e10cd14d836d2241cd160b9b5742d7d))

## [1.3.1](https://github.com/entur/design-system/compare/@entur/layout@1.3.0...@entur/layout@1.3.1) (2020-03-18)

### Bug Fixes

- update styling for card components ([5505e22](https://github.com/entur/design-system/commits/5505e224b778d1793a8ec3a56f06eb6aec1b17bc))

# [1.3.0](https://github.com/entur/design-system/compare/@entur/layout@1.2.4...@entur/layout@1.3.0) (2020-02-26)

### Bug Fixes

- readjust hover effect for cards ([1f09cb7](https://github.com/entur/design-system/commits/1f09cb7242fcec9c0c0927c951c7f76a47e4e0fa))

### Features

- adding the tag component ([213edb6](https://github.com/entur/design-system/commits/213edb6bcaec751f4eff7a024e87c974d90202ba))
- **badge:** adding the badge component ([f88f222](https://github.com/entur/design-system/commits/f88f22221f66c2376b01773de2245d079014ccd8))

## [1.2.4](https://github.com/entur/design-system/compare/@entur/layout@1.2.3...@entur/layout@1.2.4) (2020-02-20)

### Bug Fixes

- update navigationcard to align with new small typography ([ec23db5](https://github.com/entur/design-system/commits/ec23db52ce70a45699a4a74e326f478185d1d729))

## [1.2.3](https://github.com/entur/design-system/compare/@entur/layout@1.2.2...@entur/layout@1.2.3) (2020-02-14)

**Note:** Version bump only for package @entur/layout

## [1.2.2](https://github.com/entur/design-system/compare/@entur/layout@1.2.1...@entur/layout@1.2.2) (2020-02-10)

### Bug Fixes

- remove deprecated and colliding styling ([81f3128](https://github.com/entur/design-system/commits/81f3128afb75b74ae9d4e643ca2d7af1b1efabb3))

## [1.2.1](https://github.com/entur/design-system/compare/@entur/layout@1.2.0...@entur/layout@1.2.1) (2020-02-05)

### Bug Fixes

- fixing broken flow for mediacard ([b9069b8](https://github.com/entur/design-system/commits/b9069b8bb115f750968ae194f357b72d3f1442ab))

# [1.2.0](https://github.com/entur/design-system/compare/@entur/layout@1.1.1...@entur/layout@1.2.0) (2020-02-05)

### Bug Fixes

- fix contrast styling for card-components ([9490181](https://github.com/entur/design-system/commits/9490181256c3f628bde9125e468b6d26d77bc220))
- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))
- update look and hover-effect for navigationcard ([05690ac](https://github.com/entur/design-system/commits/05690ac39553e2aaf6130d3eca230e009bdd1ff4))

### Features

- adding new component: mediacard ([00989a9](https://github.com/entur/design-system/commits/00989a9b740b8526db5cc237381bdd982c9a391c))
- new look and feel for navigationcards ([942398c](https://github.com/entur/design-system/commits/942398c7ab5ffc53e96679ce1893738e4eb94066))

## [1.1.1](https://github.com/entur/design-system/compare/@entur/layout@1.1.0...@entur/layout@1.1.1) (2020-01-28)

**Note:** Version bump only for package @entur/layout

# [1.1.0](https://github.com/entur/design-system/compare/@entur/layout@1.0.5...@entur/layout@1.1.0) (2020-01-27)

### Bug Fixes

- update navigationcards to comply with new typography ([3d77634](https://github.com/entur/design-system/commits/3d776344dbfdec913f73bc33fcf209d6fdafd088))
- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

### Features

- adding the useContrast-hook, for contrast awereness in JS/TS ([ba580ef](https://github.com/entur/design-system/commits/ba580ef67c7250f7ea7d9ecb0c6662b5ed8449d1))

## [1.0.5](https://github.com/entur/design-system/compare/@entur/layout@1.0.4...@entur/layout@1.0.5) (2020-01-20)

**Note:** Version bump only for package @entur/layout

## [1.0.4](https://github.com/entur/design-system/compare/@entur/layout@1.0.3...@entur/layout@1.0.4) (2020-01-14)

**Note:** Version bump only for package @entur/layout

## [1.0.3](https://github.com/entur/design-system/compare/@entur/layout@1.0.2...@entur/layout@1.0.3) (2020-01-13)

**Note:** Version bump only for package @entur/layout

## [1.0.2](https://github.com/entur/design-system/compare/@entur/layout@1.0.1...@entur/layout@1.0.2) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

## [1.0.1](https://github.com/entur/design-system/compare/@entur/layout@1.0.0...@entur/layout@1.0.1) (2020-01-06)

**Note:** Version bump only for package @entur/layout

# [1.0.0](https://github.com/entur/design-system/compare/@entur/layout@0.4.1...@entur/layout@1.0.0) (2019-12-10)

### Bug Fixes

- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))
- **Card:** renaming CardBox/Tab, to NavigationCard ([da9856a](https://github.com/entur/design-system/commits/da9856a285136e773825efe6ea4e927fea4a0ef4))

### Features

- adding new component Card ([836331f](https://github.com/entur/design-system/commits/836331f985baee213d116ec364b19a864d73755f))

### BREAKING CHANGES

- **Card:** CardBox and CardTab are renamed to NavigationCard,
  whereas CardBox is a renaming procedure(CardBox -> NavigationCard),
  CardTab is NavigationCard with the compact prop

## [0.4.1](https://github.com/entur/design-system/compare/@entur/layout@0.4.0...@entur/layout@0.4.1) (2019-11-29)

### Bug Fixes

- using new box shadow tokens ([9ff30bd](https://github.com/entur/design-system/commits/9ff30bd52ad2b6e6d770565684a05e15f0b0ba9a))

# [0.4.0](https://github.com/entur/design-system/compare/@entur/layout@0.3.2...@entur/layout@0.4.0) (2019-11-22)

### Bug Fixes

- add missing Props to end of type name ([d28f9c6](https://github.com/entur/design-system/commits/d28f9c65dd2ab72c94108cad3dab39c320c95146))

### Features

- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

## [0.3.2](https://github.com/entur/design-system/compare/@entur/layout@0.3.1...@entur/layout@0.3.2) (2019-11-18)

**Note:** Version bump only for package @entur/layout

## [0.3.1](https://github.com/entur/design-system/compare/@entur/layout@0.3.0...@entur/layout@0.3.1) (2019-11-14)

### Bug Fixes

- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/layout@0.2.2...@entur/layout@0.3.0) (2019-11-07)

### Features

- **CardComponent:** adding the CardBox and CardTab component to layout ([22a5da2](https://github.com/entur/design-system/commits/22a5da2d696736d9074f3b778a753aad960834ab))

## [0.2.2](https://github.com/entur/design-system/compare/@entur/layout@0.2.1...@entur/layout@0.2.2) (2019-10-30)

**Note:** Version bump only for package @entur/layout

## [0.2.1](https://github.com/entur/design-system/compare/@entur/layout@0.2.0...@entur/layout@0.2.1) (2019-10-22)

**Note:** Version bump only for package @entur/layout

# 0.2.0 (2019-10-07)

### Features

- **layout:** add new package layout ([3ab2559](https://github.com/entur/design-system/commits/3ab2559))
