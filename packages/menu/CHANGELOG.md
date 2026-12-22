# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.5.6](https://github.com/entur/design-system/compare/@entur/menu@7.5.5...@entur/menu@7.5.6) (2026-12-22)

### Bug Fixes

- **menu/collapsible side navigation:** give the collapse button a name and valid list markup ([4104a4a](https://github.com/entur/design-system/commit/4104a4aa0410184e9b0138d6f4f263af78f4574d)) ([#562](https://github.com/entur/design-system/pull/562))

  The collapse button is now named by `openSideMenuAriaLabel`/`closeSideMenuAriaLabel` itself, its icon is hidden from screen readers so it is no longer read as an image, and it sits in an `<li>`, since a `<ul>` can only contain list items. The `<li>` has `role="none"`, so screen readers still count only the navigation items in the list.

  The button moves from `ul > button` to `ul > li.eds-side-navigation__collapse-item > button`. Overrides that select the button as a direct child of the list must select it inside the `<li>`.

- **menu/overflow menu:** drop aria-selected from menu items ([304f7d2](https://github.com/entur/design-system/commit/304f7d27326a627cc5e239d35a4cfcb811121853)) ([#562](https://github.com/entur/design-system/pull/562))

  `aria-selected` is not valid on `menuitem` and could make screen readers announce items as selected. Keyboard focus already shows which item is highlighted.

- **menu/pagination:** keep the current page in the tab order ([d189089](https://github.com/entur/design-system/commit/d189089649decc64149c66211d0c39ec09beed1f)) ([#562](https://github.com/entur/design-system/pull/562))

  The current page button was disabled, so keyboard users could not reach it and screen readers skipped it. It is now focusable and announced as the current page, and activating it still does nothing.

- **menu/top navigation item:** mark the active item as the current page ([c635eee](https://github.com/entur/design-system/commit/c635eeeef861670340a9bb7ff0ea82e3c20a8937)) ([#562](https://github.com/entur/design-system/pull/562))

  `active` now also sets `aria-current="page"`, like SideNavigationItem, so screen readers announce which page the user is on. You no longer need to set it yourself. If `active` marks a section rather than the page the user is on, pass `aria-current="true"` as well; it overrides the default.

## [7.5.5](https://github.com/entur/design-system/compare/@entur/menu@7.5.4...@entur/menu@7.5.5) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.5` → `^6.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#616-2026-12-15))

## [7.5.4](https://github.com/entur/design-system/compare/@entur/menu@7.5.3...@entur/menu@7.5.4) (2026-12-15)

### Entur Dependency Updates

- **@entur/tooltip:** `^6.1.4` → `^6.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#615-2026-12-15))

## [7.5.3](https://github.com/entur/design-system/compare/@entur/menu@7.5.2...@entur/menu@7.5.3) (2026-12-11)

### Entur Dependency Updates

- **@entur/button:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#524-2026-12-11))
- **@entur/expand:** `^4.1.3` → `^4.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#414-2026-12-11))
- **@entur/tooltip:** `^6.1.3` → `^6.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#614-2026-12-11))
- **@entur/typography:** `^3.2.2` → `^3.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#330-2026-12-11))

## [7.5.2](https://github.com/entur/design-system/compare/@entur/menu@7.5.1...@entur/menu@7.5.2) (2026-11-27)

### Bug Fixes

- **menu/overflow menu:** close only the menu on Escape inside a modal or drawer ([99a3d9f](https://github.com/entur/design-system/commit/99a3d9f1eb6432130c233263059575c8f40fcd66)) ([#580](https://github.com/entur/design-system/pull/580))

  Escape in an open `OverflowMenu` inside a `Modal` closed both the menu and the modal. Inside a `Drawer`, it closed the drawer. It now closes only the menu, and the next Escape closes the modal or drawer.
  While open, the menu reacts to Escape wherever focus is, which also covers Safari, where clicking the trigger leaves it unfocused.

## [7.5.1](https://github.com/entur/design-system/compare/@entur/menu@7.5.0...@entur/menu@7.5.1) (2026-11-18)

### Bug Fixes (beta)

- **menu/beta/footer:** give link groups more room and use the medium logo on larger screens ([ea3c991](https://github.com/entur/design-system/commit/ea3c99154fe16500f1e29aa76f44dcfec6bc7546)) ([#572](https://github.com/entur/design-system/pull/572))

  From 800 px, the product logo in Footer.Brand is shown in the medium size.
  From 1200 px, each link group gets extra space on its left. On smaller widths,
  the space between stacked rows grows from spacing-3xl to spacing-4xl.

# [7.5.0](https://github.com/entur/design-system/compare/@entur/menu@7.4.1...@entur/menu@7.5.0) (2026-11-11)

### Bug Fixes

- **menu:** keep component types working with React 19 types ([a629313](https://github.com/entur/design-system/commit/a6293131647ff156c81866ded03bc92ed6d581f9)) ([#550](https://github.com/entur/design-system/pull/550))

  Return and prop types no longer rely on the global `JSX` namespace, which `@types/react` 19 removed. No runtime changes.

### Bug Fixes (beta)

- **menu/beta/footer:** write entur.no in lowercase in the subfooter ([ac4958e](https://github.com/entur/design-system/commit/ac4958e611e58f1796021ca114bb0cd52726a75b)) ([#553](https://github.com/entur/design-system/pull/553))

### Features (beta)

- **menu/beta/footer:** add Footer for Entur products ([3caa89f](https://github.com/entur/design-system/commit/3caa89ffd6316dcaa4b2765f29921bc362199c3c)) ([#538](https://github.com/entur/design-system/pull/538))

  `Footer` implements the footer pattern. Compose it from `Footer.Brand` and
  one or more `Footer.LinkGroup`s with a `title`. `Footer.Brand` shows the
  Entur logo with your `productName`, and the text you pass as children.
  The layout follows the footer's own width: one column on mobile, two on
  tablet and one row with room for three link groups on desktop.
  The subfooter with copyright and entur.no is built in. Show Entur's
  social media with `showSocialMedia`, and center the content with
  `--eds-footer-max-width`. Use `contrast` for the dark variant.
  Requires the styles from `@entur/menu`, `@entur/menu/beta`,
  `@entur/button` and `@entur/typography/beta`.

- **menu/beta/footer:** show only the subfooter when Footer has no children ([edbebdf](https://github.com/entur/design-system/commit/edbebdf02a491b0bd09b214c3cc00742b765c1c4)) ([#552](https://github.com/entur/design-system/pull/552))

  Render `<Footer />` without children to get just the copyright and
  entur.no link, with compact padding and no divider above them.

## [7.4.1](https://github.com/entur/design-system/compare/@entur/menu@7.4.0...@entur/menu@7.4.1) (2026-11-02)

### Entur Dependency Updates

- **@entur/a11y:** `^0.4.0` → `^0.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#041-2026-11-02))
- **@entur/button:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#521-2026-11-02))
- **@entur/expand:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#411-2026-11-02))
- **@entur/icons:** `^10.1.0` → `^10.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1011-2026-11-02))
- **@entur/tokens:** `^4.3.0` → `^4.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#431-2026-11-02))
- **@entur/tooltip:** `^6.1.0` → `^6.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#611-2026-11-02))
- **@entur/typography:** `^3.1.0` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#320-2026-11-02))
- **@entur/utils:** `^0.15.3` → `^0.15.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0154-2026-11-02))

# [7.4.0](https://github.com/entur/design-system/compare/@entur/menu@7.3.1...@entur/menu@7.4.0) (2026-10-28)

### Bug Fixes

- **menu/overflow menu:** stop scroll containers from cutting off the menu ([062ba91](https://github.com/entur/design-system/commit/062ba91779c9d77a8a54893cbdf3ef1a4c8897c3)) ([#515](https://github.com/entur/design-system/pull/515))

  The menu of OverflowMenu is positioned with floating-ui's fixed strategy, as
  Dropdown, MultiSelect and DatePicker already are. An OverflowMenu inside a
  scroll container, such as a table with its own scrollbar, or inside an
  ancestor with overflow: hidden, now shows every menu item instead of being
  cut off at the container's edge, and opening it no longer adds a scrollbar to
  that container. The menu still follows its button when the page or the
  container scrolls.

  The menu now paints over content it used to be clipped by, such as a
  neighbouring column or the edge of a modal.

  Since the menu is no longer narrowed by its container, long menu items in a
  narrow container can now grow wider.

  An ancestor with a transform, filter, will-change or contain still clips the
  menu, since it becomes the containing block for fixed positioning.

### Features

- **menu:** add a stylesheet without base tokens ([09dccdc](https://github.com/entur/design-system/commit/09dccdc1d0983e74a74712141b155f594a12fc2d)) ([#517](https://github.com/entur/design-system/pull/517))

  Import @entur/menu/styles/no-base-tokens instead of @entur/menu/styles when your app already loads @entur/tokens/dist/base.css. The base tokens are then declared only once, which keeps browser devtools fast.

## [7.3.1](https://github.com/entur/design-system/compare/@entur/menu@7.3.0...@entur/menu@7.3.1) (2026-09-18)

### Entur Dependency Updates

- **@entur/button:** `^5.1.0` → `^5.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#511-2026-09-18))
- **@entur/expand:** `^4.0.6` → `^4.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#407-2026-09-18))
- **@entur/icons:** `^10.0.5` → `^10.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1006-2026-09-18))
- **@entur/tooltip:** `^6.0.6` → `^6.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#607-2026-09-18))
- **@entur/typography:** `^3.0.6` → `^3.0.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#307-2026-09-18))

# [7.3.0](https://github.com/entur/design-system/compare/@entur/menu@7.2.1...@entur/menu@7.3.0) (2026-09-16)

### Bug Fixes

- **menu:** hide the native number-input spinner in Firefox for Pagination ([2fd2983](https://github.com/entur/design-system/commit/2fd29831195366e133dd960ae59c2d9e55e5c559)) ([#469](https://github.com/entur/design-system/pull/469))

  The existing ::-webkit-inner-spin-button/::-webkit-outer-spin-button
  rule only covers Chrome/Safari. Firefox needs -moz-appearance: textfield
  to remove its own increment/decrement arrows on the page-number input.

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

## [7.2.1](https://github.com/entur/design-system/compare/@entur/menu@7.2.0...@entur/menu@7.2.1) (2026-09-08)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.3` → `^0.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#034-2026-09-08))
- **@entur/button:** `^5.0.4` → `^5.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#505-2026-09-08))
- **@entur/expand:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#405-2026-09-08))
- **@entur/icons:** `^10.0.3` → `^10.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1004-2026-09-08))
- **@entur/tokens:** `^4.1.0` → `^4.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#411-2026-09-08))
- **@entur/tooltip:** `^6.0.4` → `^6.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#605-2026-09-08))
- **@entur/typography:** `^3.0.4` → `^3.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#305-2026-09-08))
- **@entur/utils:** `^0.15.0` → `^0.15.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0151-2026-09-08))

# [7.2.0](https://github.com/entur/design-system/compare/@entur/menu@7.1.1...@entur/menu@7.2.0) (2026-08-28)

### Bug Fixes (beta)

- **menu/beta/side navigation:** correct spacing and bar width to match Figma ([6faafc0](https://github.com/entur/design-system/commit/6faafc096f71d689e52e92d44a530e07cdb648b9)) ([#463](https://github.com/entur/design-system/pull/463))

  The accent bar on the current row is 2px, the gap between an icon and its
  label 0.5rem, and a group heading sits 1.5rem below what precedes it.

- **menu/beta/side navigation:** highlight only the row for the current page ([a80af1d](https://github.com/entur/design-system/commit/a80af1da2bfc9dfea1cbc630fd7244626fbc263c)) ([#463](https://github.com/entur/design-system/pull/463))

  An open ExpandableItem no longer draws the highlight — the tinted background
  and the accent bar — when the current page is one of its submenu rows; that row
  draws it instead, and the ExpandableItem keeps its bold label. A collapsed
  ExpandableItem still draws it, since the submenu row is out of sight.

- **menu/beta/side navigation:** keep a submenu open when the active page leaves ([30d0a04](https://github.com/entur/design-system/commit/30d0a045db9dad721f7caf4bf913e350d416ac71)) ([#463](https://github.com/entur/design-system/pull/463))

  Navigating into a submenu still opens its group, but navigating out of one no
  longer collapses it: the panel stays as the user left it. Closing it stays
  their call.

- **menu/beta/side navigation:** update the colours of the row for the current page ([6bfca42](https://github.com/entur/design-system/commit/6bfca428d8c9d58d8edd1b617a51063551b73622)) ([#463](https://github.com/entur/design-system/pull/463))

  The tint behind the current row is lighter in light mode and darker in dark
  mode, its bar reads clearly on a dark background, and the submenu indicator is
  easier to see in contrast. The indicator variable is renamed after its token.

### Features (beta)

- **menu/beta/side navigation:** cap the width at 20rem ([f49ebf0](https://github.com/entur/design-system/commit/f49ebf0bad8568aa32304c872aa96f01903da826)) ([#463](https://github.com/entur/design-system/pull/463))

  The nav takes its width from its container, but no longer spans the whole page
  when there is no sidebar around it. Override the cap with the custom property
  --eds-side-navigation-max-width.

  A cap rather than a fixed width, so the nav still fills a narrower sidebar edge
  to edge and the full-bleed rows keep reaching both edges.

- **menu/beta/side navigation:** fade the accent bar and the alert dot ([4d022c5](https://github.com/entur/design-system/commit/4d022c50be53c23ae1a83209ea6993631ac1f8b6)) ([#463](https://github.com/entur/design-system/pull/463))

  The bar and the dot cross-fade over 0.2s as the current page changes or a
  submenu opens, and stand still under `prefers-reduced-motion: reduce`. The
  alert dot keeps its place in the row while faded out, so nothing shifts.

- **menu/beta/side navigation:** let an ExpandableItem show alerts from its submenu ([c130b06](https://github.com/entur/design-system/commit/c130b068e44925a7981050104c64be3fededeb6d)) ([#463](https://github.com/entur/design-system/pull/463))

  A collapsed ExpandableItem shows the alert dot when any item in its submenu has
  `alert`, so an alert hidden inside it still surfaces. Opening the submenu hands
  the dot back to the items themselves.

- **menu/beta/side navigation:** show the submenu hierarchy with an indicator ([8e5859f](https://github.com/entur/design-system/commit/8e5859f0d8029368d3ba81d0cbfee0aa4b76b5bd)) ([#463](https://github.com/entur/design-system/pull/463))

  Submenu rows share a vertical indicator along their start edge and sit inset
  from both panel edges, so a submenu reads as one level below the item holding
  it. The row for the current page colours its own part of the indicator.

- **menu/beta/side navigation:** warn when icons are mixed on one level ([209a64b](https://github.com/entur/design-system/commit/209a64bb295bfcdfd8160decbe7ae28c701118d8)) ([#463](https://github.com/entur/design-system/pull/463))

  Icons belong to a whole level: a row without one among rows that have one
  loses the icon column and its label stops lining up. The component now
  warns in development, naming the level and the rows that stand out. The
  check is stripped in production builds.

## [7.1.1](https://github.com/entur/design-system/compare/@entur/menu@7.1.0...@entur/menu@7.1.1) (2026-08-20)

### Bug Fixes

- **menu/side navigation, menu/overflow menu:** restore contrast text color on the collapse button ([1d1040d](https://github.com/entur/design-system/commit/1d1040d79708bd4b277ff9ab509f98ca1ecdec02)) ([#456](https://github.com/entur/design-system/pull/456))

  The collapse button in contrast mode referenced a misspelled custom
  property, so it fell back to the standard text color. The overflow menu
  item no longer sets a color on :active — no such token exists, so the
  declaration was dropped anyway.

# [7.1.0](https://github.com/entur/design-system/compare/@entur/menu@7.0.1...@entur/menu@7.1.0) (2026-08-13)

### Features (beta)

- **menu/beta/side navigation:** add SideNavigation as a beta component ([48dd419](https://github.com/entur/design-system/commit/48dd4191bcf49a7ab61892dbd1d81da018d38bf3)) ([#451](https://github.com/entur/design-system/pull/451))

  New compound API under @entur/menu/beta that supersedes the stable
  SideNavigation:

      <SideNavigation>
        <SideNavigation.Group title="Group name">
          <SideNavigation.Item href="/x" icon={<Icon />} active>Label</SideNavigation.Item>
          <SideNavigation.ExpandableItem title="Label">
            <SideNavigation.Item href="/y">Label</SideNavigation.Item>
          </SideNavigation.ExpandableItem>
        </SideNavigation.Group>
      </SideNavigation>

  Group is now a heading rather than the expandable thing; expanding moved to
  ExpandableItem. Items take an icon, a badge slot and an alert dot. Contrast is
  picked up from an .eds-contrast ancestor instead of a prop.

  An ExpandableItem opens itself when a descendant is active, resolved during
  render so the right submenu is already open in server-rendered HTML.

  Collapsing is not part of this component — use Template.Portal.Sidebar from
  @entur/layout/beta. Requires @entur/expand/styles alongside
  @entur/menu/beta/styles.

- **menu/beta/side navigation:** let consumers align the labels with a layout grid ([928d16b](https://github.com/entur/design-system/commit/928d16bc4257d8d0c57547c9081d53ec2d061d81)) ([#451](https://github.com/entur/design-system/pull/451))

  Set --eds-side-navigation-padding-inline-start to move the label, icon and group
  heading further in. Hover and active backgrounds still run to the edge of the
  sidebar, which a margin on the menu would not. Submenu items stay 1.5rem deeper
  at any value.

  The variable is not beta-namespaced, so it survives the move out of beta.

- **menu/beta/side navigation:** let labels run over two lines ([5b66b3a](https://github.com/entur/design-system/commit/5b66b3a6fe41d64abf53a6970a01961b48762d8c)) ([#451](https://github.com/entur/design-system/pull/451))

  Labels that do not fit on one line wrap to a second and are truncated
  with an ellipsis after that. The row grows with the second line.

## [7.0.1](https://github.com/entur/design-system/compare/@entur/menu@7.0.0...@entur/menu@7.0.1) (2026-08-06)

### Entur Dependency Updates

- **@entur/a11y:** `^0.3.0` → `^0.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#031-2026-08-06))
- **@entur/button:** `^5.0.0` → `^5.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#501-2026-08-06))
- **@entur/expand:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#401-2026-08-06))
- **@entur/icons:** `^10.0.0` → `^10.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#1001-2026-08-06))
- **@entur/tokens:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#401-2026-08-06))
- **@entur/tooltip:** `^6.0.0` → `^6.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#601-2026-08-06))
- **@entur/typography:** `^3.0.0` → `^3.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#301-2026-08-06))
- **@entur/utils:** `^0.14.0` → `^0.14.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0141-2026-08-06))

# [7.0.0](https://github.com/entur/design-system/compare/@entur/menu@6.3.1...@entur/menu@7.0.0) (2026-07-30)

### Bug Fixes

- **menu:** remove React.FC in favor of typed function parameters ([00f2fcb](https://github.com/entur/design-system/commit/00f2fcb8a447da28edf76968f392c872023abf62)) ([#276](https://github.com/entur/design-system/pull/276))

  React.FC no longer provides implicit children typing in React 18.
  Move type annotations directly to function parameters.

### Features

- **menu:** add exports field for ESM-compatible module resolution ([e2fe17f](https://github.com/entur/design-system/commit/e2fe17fb0fa7fc11c1d7952bb65a19cab39e0a0d)) ([#276](https://github.com/entur/design-system/pull/276))

  Consumers no longer need bundler aliases to resolve ESM entry points.
  Declares explicit exports map with entries for main entrypoint,
  ./styles (CSS), ./dist/styles.css (compat), and ./package.json.
  Deep dist/ imports not listed will stop resolving.

- **menu:** require React 18 as minimum peer dependency ([56f72d8](https://github.com/entur/design-system/commit/56f72d89c2582aee45d84bbe17646a63cecf2917)) ([#276](https://github.com/entur/design-system/pull/276))

### BREAKING CHANGES

- **menu:** undocumented deep imports into dist/ may break.
- **menu:** require React 18 as minimum peer dependency

## [6.3.1](https://github.com/entur/design-system/compare/@entur/menu@6.3.0...@entur/menu@6.3.1) (2026-07-03)

### Bug Fixes

- **menu/logo:** announce logo as single cohesive image for screen readers ([37c93c9](https://github.com/entur/design-system/commit/37c93c9af67133113304d4f8cf426cadc627510b)) ([#436](https://github.com/entur/design-system/pull/436))

  SVG aria-label now includes product name and "logo" suffix (e.g. "Entur Miljødata logo").
  Product name span is aria-hidden to prevent double announcement.

# [6.3.0](https://github.com/entur/design-system/compare/@entur/menu@6.2.1...@entur/menu@6.3.0) (2026-06-22)

### Features

- **menu/logo:** add Logo component for standardized Entur product logos ([75dd9dc](https://github.com/entur/design-system/commit/75dd9dc5c6789d4c1ec680ace52a8c3697b3c53b)) ([#392](https://github.com/entur/design-system/pull/392))

  New `<Logo>` component renders the Entur wordmark with an optional product name.
  Use `productName` to display your product name next to the logo, `size` to choose
  between medium and small, and `href` to make it a link.

  Usage: `<Logo productName="Partner" size="medium" href="/" />`

## [6.2.2](https://github.com/entur/design-system/compare/@entur/menu@6.2.1...@entur/menu@6.2.2) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.8` → `^4.0.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#409-2026-06-08))
- **@entur/expand:** `^3.7.9` → `^3.7.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3710-2026-06-08))
- **@entur/icons:** `^9.0.1` → `^9.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#902-2026-06-08))
- **@entur/tooltip:** `^5.3.13` → `^5.3.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5314-2026-06-08))
- **@entur/typography:** `^2.1.9` → `^2.1.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#2110-2026-06-08))

## [6.2.1](https://github.com/entur/design-system/compare/@entur/menu@6.2.0...@entur/menu@6.2.1) (2026-06-08)

### Entur Dependency Updates

- **@entur/button:** `^4.0.7` → `^4.0.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#408-2026-06-08))
- **@entur/expand:** `^3.7.8` → `^3.7.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#379-2026-06-08))
- **@entur/icons:** `^9.0.0` → `^9.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#901-2026-06-08))
- **@entur/tooltip:** `^5.3.12` → `^5.3.13` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5313-2026-06-08))
- **@entur/typography:** `^2.1.8` → `^2.1.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#219-2026-06-08))

# [6.2.0](https://github.com/entur/design-system/compare/@entur/menu@6.1.5...@entur/menu@6.2.0) (2026-06-05)

### Bug Fixes

- **menu/stepper:** use accent color for current step label ([28cae92](https://github.com/entur/design-system/commit/28cae927a6f45654afa5f31c9710474574514d52)) ([#349](https://github.com/entur/design-system/pull/349))

  Current step label was incorrectly using the uncompleted text token.
  It now uses the completed text token, matching the Figma design.

### Features

- **tokens:** update primitive, semantic, base and component color tokens ([3ef6220](https://github.com/entur/design-system/commit/3ef622059143f24dcf7c94b19d4b7337fbac3508)) ([#349](https://github.com/entur/design-system/pull/349))

  Updates primitive, semantic, base and component-level color tokens.
  Visual changes affect alert, datepicker, loader, menu, tab, and travel
  components.

## [6.1.6](https://github.com/entur/design-system/compare/@entur/menu@6.1.5...@entur/menu@6.1.6) (2026-05-13)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.109` → `^0.2.110` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02110-2026-05-13))
- **@entur/button:** `^4.0.5` → `^4.0.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#406-2026-05-13))
- **@entur/expand:** `^3.7.6` → `^3.7.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#377-2026-05-13))
- **@entur/icons:** `^8.4.5` → `^8.4.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#846-2026-05-13))
- **@entur/tokens:** `^3.22.4` → `^3.22.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3225-2026-05-13))
- **@entur/tooltip:** `^5.3.10` → `^5.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5311-2026-05-13))
- **@entur/typography:** `^2.1.6` → `^2.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#217-2026-05-13))
- **@entur/utils:** `^0.13.3` → `^0.13.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0134-2026-05-13))

## [6.1.5](https://github.com/entur/design-system/compare/@entur/menu@6.1.4...@entur/menu@6.1.5) (2026-04-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.108` → `^0.2.109` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^4.0.4` → `^4.0.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md))
- **@entur/expand:** `^3.7.5` → `^3.7.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md))
- **@entur/icons:** `^8.4.4` → `^8.4.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/tokens:** `^3.22.3` → `^3.22.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.3.8` → `^5.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5310-2026-04-16))
- **@entur/typography:** `^2.1.5` → `^2.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md))
- **@entur/utils:** `^0.13.2` → `^0.13.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [6.1.3](https://github.com/entur/design-system/compare/@entur/menu@6.1.2...@entur/menu@6.1.3) (2026-03-16)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.107` → `^0.2.108` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02108-2026-03-16))
- **@entur/button:** `^4.0.3` → `^4.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#404-2026-03-16))
- **@entur/expand:** `^3.7.4` → `^3.7.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#375-2026-03-16))
- **@entur/icons:** `^8.4.3` → `^8.4.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#844-2026-03-16))
- **@entur/tokens:** `^3.22.2` → `^3.22.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3223-2026-03-16))
- **@entur/tooltip:** `^5.3.6` → `^5.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#538-2026-03-16))
- **@entur/typography:** `^2.1.4` → `^2.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#215-2026-03-16))
- **@entur/utils:** `^0.13.1` → `^0.13.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0132-2026-03-16))

## [6.1.1](https://github.com/entur/design-system/compare/@entur/menu@6.1.0...@entur/menu@6.1.1) (2026-02-20)

### Bug Fixes

- **menu/pagination:** replace fragment with span to fix aria-hidden console error ([3ce2a72](https://github.com/entur/design-system/commit/3ce2a727539d8a8bc74fe0a18d427cc09ceda307)) ([#257](https://github.com/entur/design-system/pull/257))

  IconButton clones aria-hidden onto buttonIcon, but fragments only
  accept key and children props, causing React console errors.

# [6.1.0](https://github.com/entur/design-system/compare/@entur/menu@6.0.2...@entur/menu@6.1.0) (2026-02-05)

### Features (beta)

- **layout/beta/template:** add template beta component for B2B portal applications ([ea4fe34](https://github.com/entur/design-system/commit/ea4fe34b9b0d46eae0dc9eb99240f5117424eb0d)) ([#247](https://github.com/entur/design-system/pull/247))

  Template to be used for B2B portals for easier setup and consistency
  accross Entur applications.

## [6.0.2](https://github.com/entur/design-system/compare/@entur/menu@6.0.1...@entur/menu@6.0.2) (2026-01-28)

### Bug Fixes

- **menu/breadcrumb navigation:** fix incorrect color for current item in contrast ([bad96e9](https://github.com/entur/design-system/commit/bad96e920c3c478fae366140509d8cecb9b6ab10)) ([#228](https://github.com/entur/design-system/pull/228))
- **menu/breadcrumb navigation:** fix type declaration ([ceb2e01](https://github.com/entur/design-system/commit/ceb2e01309c53787bc51e554c4252bb755487527)) ([#228](https://github.com/entur/design-system/pull/228))

## [6.0.1](https://github.com/entur/design-system/compare/@entur/menu@6.0.0...@entur/menu@6.0.1) (2026-01-23)

### Entur Dependency Updates

- **@entur/button:** `^4.0.0` → `^4.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#401-2026-01-23))
- **@entur/tooltip:** `^5.3.2` → `^5.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#533-2026-01-23))

# [6.0.0](https://github.com/entur/design-system/compare/@entur/menu@5.3.1...@entur/menu@6.0.0) (2026-01-23)

### Bug Fixes

- **menu/breadcrumb navigation:** change to consistent class names with eds-breadcrumbs prefix ([42d2896](https://github.com/entur/design-system/commit/42d28965666c4a18eb2676d39a8bab866c3f75a0)) ([#183](https://github.com/entur/design-system/pull/183))

  Was a mixture of eds-breadcrumb and eds-breadcrumbs

- **menu/breadcrumb navigation:** improve breadcrumb navigation and item structure ([bbe9546](https://github.com/entur/design-system/commit/bbe9546f9f0159f473717347380e1bc2476f5f69)) ([#183](https://github.com/entur/design-system/pull/183))

  Add consistent naming and improve dom structure. Also make last element unclickable.

  BREAKING CHANGES: Classname and internal structure changes may lead to breaking changes.

### Features

- **menu/breadcrumb navigation:** change CSS specificity for all breadcrumb classes to 0,1,0 ([4c74e72](https://github.com/entur/design-system/commit/4c74e72cf82af00338dd034e5a9fcdefec57a038)) ([#183](https://github.com/entur/design-system/pull/183))

### BREAKING CHANGES

- **menu/breadcrumb navigation:** CSS specificity changes could lead to visual breaking changes if you override these
  classes
- **menu/breadcrumb navigation:** May lead to breaking changes if you have overriden classes in breadcrumb navgation

# [5.3.0](https://github.com/entur/design-system/compare/@entur/menu@5.2.7...@entur/menu@5.3.0) (2025-12-05)

### Features

- add new component size css variables to all relevant packages ([aceafa8](https://github.com/entur/design-system/commit/aceafa85c8da121ad0654fb08caad22257c16bc9)) ([#195](https://github.com/entur/design-system/pull/195))

## [5.2.7](https://github.com/entur/design-system/compare/@entur/menu@5.2.6...@entur/menu@5.2.7) (2025-11-24)

### Entur Dependency Updates

- **@entur/button:** `^3.3.18` → `^3.3.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3319-2025-11-24))
- **@entur/expand:** `^3.6.18` → `^3.6.19` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3619-2025-11-24))
- **@entur/icons:** `^8.2.0` → `^8.3.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#830-2025-11-24))
- **@entur/layout:** `^3.2.2` → `^3.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#323-2025-11-24))
- **@entur/tooltip:** `^5.2.17` → `^5.2.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5218-2025-11-24))
- **@entur/typography:** `^2.0.3` → `^2.0.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#204-2025-11-24))

## [5.2.6](https://github.com/entur/design-system/compare/@entur/menu@5.2.5...@entur/menu@5.2.6) (2025-10-20)

### Entur Dependency Updates

- **@entur/button:** `^3.3.17` → `^3.3.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3318-2025-10-20))
- **@entur/expand:** `^3.6.17` → `^3.6.18` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3618-2025-10-20))
- **@entur/icons:** `^8.1.0` → `^8.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#820-2025-10-20))
- **@entur/layout:** `^3.2.1` → `^3.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#322-2025-10-20))
- **@entur/tooltip:** `^5.2.16` → `^5.2.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5217-2025-10-20))
- **@entur/typography:** `^2.0.2` → `^2.0.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#203-2025-10-20))

## [5.2.5](https://github.com/entur/design-system/compare/@entur/menu@5.2.4...@entur/menu@5.2.5) (2025-10-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.16` → `^3.3.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3317-2025-10-17))
- **@entur/expand:** `^3.6.16` → `^3.6.17` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3617-2025-10-17))
- **@entur/layout:** `^3.2.0` → `^3.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#321-2025-10-17))
- **@entur/tooltip:** `^5.2.15` → `^5.2.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5216-2025-10-17))
- **@entur/typography:** `^2.0.1` → `^2.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#202-2025-10-17))

## [5.2.4](https://github.com/entur/design-system/compare/@entur/menu@5.2.3...@entur/menu@5.2.4) (2025-09-30)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.101` → `^0.2.102` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#02102-2025-09-30))
- **@entur/button:** `^3.3.15` → `^3.3.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3316-2025-09-30))
- **@entur/expand:** `^3.6.15` → `^3.6.16` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3616-2025-09-30))
- **@entur/icons:** `^8.0.2` → `^8.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#810-2025-09-30))
- **@entur/layout:** `^3.1.11` → `^3.2.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#320-2025-09-30))
- **@entur/tokens:** `^3.19.3` → `^3.20.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3200-2025-09-30))
- **@entur/tooltip:** `^5.2.14` → `^5.2.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5215-2025-09-30))
- **@entur/typography:** `^2.0.0` → `^2.0.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#201-2025-09-30))

## [5.2.3](https://github.com/entur/design-system/compare/@entur/menu@5.2.2...@entur/menu@5.2.3) (2025-09-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.100` → `^0.2.101` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md))
- **@entur/button:** `^3.3.13` → `^3.3.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3315-2025-09-24))
- **@entur/expand:** `^3.6.13` → `^3.6.15` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3615-2025-09-24))
- **@entur/icons:** `^8.0.1` → `^8.0.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md))
- **@entur/layout:** `^3.1.9` → `^3.1.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#3111-2025-09-24))
- **@entur/tokens:** `^3.19.2` → `^3.19.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md))
- **@entur/tooltip:** `^5.2.13` → `^5.2.14` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md))
- **@entur/typography:** `^1.9.13` → `^2.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#200-2025-09-24))
- **@entur/utils:** `^0.12.4` → `^0.12.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md))

## [5.2.1](https://github.com/entur/design-system/compare/@entur/menu@5.2.0...@entur/menu@5.2.1) (2025-08-29)

### Bug Fixes

- **deps:** bump minor for dependencies ([bdde8f2](https://github.com/entur/design-system/commit/bdde8f2d5ab46cfa307a424429063b9700edfc1e)) ([#121](https://github.com/entur/design-system/pull/121))

  classnames, react-focus-lock, @react-aria, @react-stately, @internationalized/date, react-dropzone

- exclude dependencies from bundle ([5252a14](https://github.com/entur/design-system/commit/5252a14c4c615452f3cc7effc73287a5ee42399e)) ([#121](https://github.com/entur/design-system/pull/121))
- fix package.json field order ([7de85f2](https://github.com/entur/design-system/commit/7de85f2baf08a1fc3a0223e3f149c8cf9636546b)) ([#121](https://github.com/entur/design-system/pull/121))

  incorrect order made types unavailable

# [5.2.0](https://github.com/entur/design-system/compare/@entur/menu@5.1.12...@entur/menu@5.2.0) (2025-07-29)

### Features

- **overflow menu:** re-add support for 'as' in OverflowMenuItem ([190c01b](https://github.com/entur/design-system/commit/190c01b9874c631a3ca84f88501378bdea2cc589)) ([#99](https://github.com/entur/design-system/pull/99))

## [5.1.12](https://github.com/entur/design-system/compare/@entur/menu@5.1.11...@entur/menu@5.1.12) (2025-06-27)

### Entur Dependency Updates

- **@entur/button:** `^3.3.11` → `^3.3.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3312-2025-06-27))
- **@entur/expand:** `^3.6.11` → `^3.6.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3612-2025-06-27))
- **@entur/icons:** `^7.14.0` → `^8.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#800-2025-06-27))
- **@entur/layout:** `^3.1.7` → `^3.1.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#318-2025-06-27))
- **@entur/tooltip:** `^5.2.11` → `^5.2.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5212-2025-06-27))
- **@entur/typography:** `^1.9.11` → `^1.9.12` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1912-2025-06-27))

## [5.1.11](https://github.com/entur/design-system/compare/@entur/menu@5.1.10...@entur/menu@5.1.11) (2025-06-17)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10` → `^3.3.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3311-2025-06-17))
- **@entur/expand:** `^3.6.10` → `^3.6.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3611-2025-06-17))
- **@entur/icons:** `^7.13.0` → `^7.14.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7140-2025-06-17))
- **@entur/layout:** `^3.1.6` → `^3.1.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#317-2025-06-17))
- **@entur/tooltip:** `^5.2.10` → `^5.2.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5211-2025-06-17))
- **@entur/typography:** `^1.9.10` → `^1.9.11` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1911-2025-06-17))

## [5.1.10](https://github.com/entur/design-system/compare/@entur/menu@5.1.10-beta.0...@entur/menu@5.1.10) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.10-beta.0` → `^3.3.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-2025-06-06))
- **@entur/expand:** `^3.6.10-beta.0` → `^3.6.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3610-2025-06-06))
- **@entur/icons:** `^7.13.0-beta.0` → `^7.13.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-2025-06-06))
- **@entur/layout:** `^3.1.6-beta.0` → `^3.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-2025-06-06))
- **@entur/tooltip:** `^5.2.10-beta.0` → `^5.2.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-2025-06-06))
- **@entur/typography:** `^1.9.10-beta.0` → `^1.9.10` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-2025-06-06))

## [5.1.10-beta.0](https://github.com/entur/design-system/compare/@entur/menu@5.1.9...@entur/menu@5.1.10-beta.0) (2025-06-06)

### Entur Dependency Updates

- **@entur/button:** `^3.3.9` → `^3.3.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3310-beta0-2025-06-06))
- **@entur/expand:** `^3.6.9` → `^3.6.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3610-beta0-2025-06-06))
- **@entur/icons:** `^7.12.0` → `^7.13.0-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7130-beta0-2025-06-06))
- **@entur/layout:** `^3.1.5` → `^3.1.6-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#316-beta0-2025-06-06))
- **@entur/tooltip:** `^5.2.9` → `^5.2.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#5210-beta0-2025-06-06))
- **@entur/typography:** `^1.9.9` → `^1.9.10-beta.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1910-beta0-2025-06-06))

## [5.1.9](https://github.com/entur/design-system/compare/@entur/menu@5.1.8...@entur/menu@5.1.9) (2025-05-22)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.98` → `^0.2.99` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0299-2025-05-22))
- **@entur/button:** `^3.3.8` → `^3.3.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#339-2025-05-22))
- **@entur/expand:** `^3.6.8` → `^3.6.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#369-2025-05-22))
- **@entur/icons:** `^7.11.1` → `^7.12.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7120-2025-05-22))
- **@entur/layout:** `^3.1.4` → `^3.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#315-2025-05-22))
- **@entur/tokens:** `^3.19.0` → `^3.19.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3191-2025-05-22))
- **@entur/tooltip:** `^5.2.8` → `^5.2.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#529-2025-05-22))
- **@entur/typography:** `^1.9.8` → `^1.9.9` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#199-2025-05-22))

## [5.1.8](https://github.com/entur/design-system/compare/@entur/menu@5.1.7...@entur/menu@5.1.8) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.7` → `^3.3.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#338-2025-04-29))
- **@entur/expand:** `^3.6.7` → `^3.6.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#368-2025-04-29))
- **@entur/icons:** `^7.11.0` → `^7.11.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7111-2025-04-29))
- **@entur/layout:** `^3.1.3` → `^3.1.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#314-2025-04-29))
- **@entur/tooltip:** `^5.2.7` → `^5.2.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#528-2025-04-29))
- **@entur/typography:** `^1.9.7` → `^1.9.8` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#198-2025-04-29))

## [5.1.7](https://github.com/entur/design-system/compare/@entur/menu@5.1.6...@entur/menu@5.1.7) (2025-04-29)

### Entur Dependency Updates

- **@entur/button:** `^3.3.6` → `^3.3.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#337-2025-04-29))
- **@entur/expand:** `^3.6.6` → `^3.6.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#367-2025-04-29))
- **@entur/icons:** `^7.10.0` → `^7.11.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7110-2025-04-29))
- **@entur/layout:** `^3.1.2` → `^3.1.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#313-2025-04-29))
- **@entur/tooltip:** `^5.2.6` → `^5.2.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#527-2025-04-29))
- **@entur/typography:** `^1.9.6` → `^1.9.7` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#197-2025-04-29))

## [5.1.6](https://github.com/entur/design-system/compare/@entur/menu@5.1.5...@entur/menu@5.1.6) (2025-04-23)

### Entur Dependency Updates

- **@entur/button:** `^3.3.5` → `^3.3.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#336-2025-04-23))
- **@entur/expand:** `^3.6.5` → `^3.6.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#366-2025-04-23))
- **@entur/icons:** `^7.9.0` → `^7.10.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#7100-2025-04-23))
- **@entur/layout:** `^3.1.1` → `^3.1.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#312-2025-04-23))
- **@entur/tooltip:** `^5.2.5` → `^5.2.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#526-2025-04-23))
- **@entur/typography:** `^1.9.5` → `^1.9.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#196-2025-04-23))

## [5.1.5](https://github.com/entur/design-system/compare/@entur/menu@5.1.4...@entur/menu@5.1.5) (2025-04-11)

### Entur Dependency Updates

- **@entur/button:** `^3.3.4` → `^3.3.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#335-2025-04-11))
- **@entur/expand:** `^3.6.4` → `^3.6.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#365-2025-04-11))
- **@entur/icons:** `^7.8.0` → `^7.9.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#790-2025-04-11))
- **@entur/layout:** `^3.1.0` → `^3.1.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#311-2025-04-11))
- **@entur/tooltip:** `^5.2.4` → `^5.2.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#525-2025-04-11))
- **@entur/typography:** `^1.9.4` → `^1.9.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#195-2025-04-11))

## [5.1.4](https://github.com/entur/design-system/compare/@entur/menu@5.1.3...@entur/menu@5.1.4) (2025-03-24)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.97` → `^0.2.98` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0298-2025-03-24))
- **@entur/button:** `^3.3.3` → `^3.3.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#334-2025-03-24))
- **@entur/expand:** `^3.6.3` → `^3.6.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#364-2025-03-24))
- **@entur/icons:** `^7.7.1` → `^7.8.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#780-2025-03-24))
- **@entur/layout:** `^3.0.0` → `^3.1.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#310-2025-03-24))
- **@entur/tokens:** `^3.18.0` → `^3.19.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3190-2025-03-24))
- **@entur/tooltip:** `^5.2.3` → `^5.2.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#524-2025-03-24))
- **@entur/typography:** `^1.9.3` → `^1.9.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#194-2025-03-24))
- **@entur/utils:** `^0.12.2` → `^0.12.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0123-2025-03-24))

## [5.1.3](https://github.com/entur/design-system/compare/@entur/menu@5.1.2...@entur/menu@5.1.3) (2025-03-05)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.96` → `^0.2.97` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0297-2025-03-05))
- **@entur/button:** `^3.3.2` → `^3.3.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#333-2025-03-05))
- **@entur/expand:** `^3.6.2` → `^3.6.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#363-2025-03-05))
- **@entur/icons:** `^7.7.0` → `^7.7.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#771-2025-03-05))
- **@entur/layout:** `^2.4.2` → `^3.0.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#300-2025-03-05))
- **@entur/tokens:** `^3.17.6` → `^3.18.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3180-2025-03-05))
- **@entur/tooltip:** `^5.2.2` → `^5.2.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#523-2025-03-05))
- **@entur/typography:** `^1.9.2` → `^1.9.3` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#193-2025-03-05))

## [5.1.2](https://github.com/entur/design-system/compare/@entur/menu@5.1.1...@entur/menu@5.1.2) (2025-02-25)

### Entur Dependency Updates

- **@entur/button:** `^3.3.1` → `^3.3.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#332-2025-02-25))
- **@entur/expand:** `^3.6.1` → `^3.6.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#362-2025-02-25))
- **@entur/icons:** `^7.6.1` → `^7.7.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#770-2025-02-25))
- **@entur/layout:** `^2.4.1` → `^2.4.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#242-2025-02-25))
- **@entur/tooltip:** `^5.2.1` → `^5.2.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#522-2025-02-25))
- **@entur/typography:** `^1.9.1` → `^1.9.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#192-2025-02-25))

## [5.1.1](https://github.com/entur/design-system/compare/@entur/menu@5.1.0...@entur/menu@5.1.1) (2025-02-20)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.95` → `^0.2.96` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0296-2025-02-20))
- **@entur/button:** `^3.3.0` → `^3.3.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#331-2025-02-20))
- **@entur/expand:** `^3.6.0` → `^3.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#361-2025-02-20))
- **@entur/icons:** `^7.6.0` → `^7.6.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#761-2025-02-20))
- **@entur/layout:** `^2.4.0` → `^2.4.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#241-2025-02-20))
- **@entur/tokens:** `^3.17.5` → `^3.17.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3176-2025-02-20))
- **@entur/tooltip:** `^5.2.0` → `^5.2.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#521-2025-02-20))
- **@entur/typography:** `^1.9.0` → `^1.9.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#191-2025-02-20))

# [5.1.0](https://github.com/entur/design-system/compare/@entur/menu@5.0.8...@entur/menu@5.1.0) (2025-01-24)

### Features

- **menu:** replace focus with focus-visible ([b8e086e](https://github.com/entur/design-system/commit/b8e086efc80e631e4a8fcb55401e1d4df97dbd6f)) ([#41](https://github.com/entur/design-system/pull/41))

## [5.0.8](https://github.com/entur/design-system/compare/@entur/menu@5.0.7...@entur/menu@5.0.8) (2025-01-15)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94` → `^0.2.95` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0295-2025-01-15))
- **@entur/button:** `^3.2.37` → `^3.2.38` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3238-2025-01-15))
- **@entur/expand:** `^3.5.26` → `^3.5.27` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3527-2025-01-15))
- **@entur/icons:** `^7.5.1` → `^7.6.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#760-2025-01-15))
- **@entur/layout:** `^2.3.21` → `^2.3.22` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2322-2025-01-15))
- **@entur/tokens:** `^3.17.4` → `^3.17.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3175-2025-01-15))
- **@entur/tooltip:** `^5.1.5` → `^5.1.6` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#516-2025-01-15))
- **@entur/typography:** `^1.8.50` → `^1.8.51` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1851-2025-01-15))

## [5.0.7](https://github.com/entur/design-system/compare/@entur/menu@5.0.7-RC.0...@entur/menu@5.0.7) (2025-01-14)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.94-RC.0` → `^0.2.94` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-2025-01-14))
- **@entur/button:** `^3.2.37-RC.0` → `^3.2.37` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-2025-01-14))
- **@entur/expand:** `^3.5.26-RC.0` → `^3.5.26` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3526-2025-01-14))
- **@entur/icons:** `^7.5.1-RC.0` → `^7.5.1` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-2025-01-14))
- **@entur/layout:** `^2.3.21-RC.0` → `^2.3.21` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-2025-01-14))
- **@entur/tokens:** `^3.17.4-RC.0` → `^3.17.4` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-2025-01-14))
- **@entur/tooltip:** `^5.1.5-RC.0` → `^5.1.5` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-2025-01-14))
- **@entur/typography:** `^1.8.50-RC.0` → `^1.8.50` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-2025-01-14))
- **@entur/utils:** `^0.12.2-RC.0` → `^0.12.2` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-2025-01-14))

## [5.0.7-RC.0](https://github.com/entur/design-system/compare/@entur/menu@5.0.6...@entur/menu@5.0.7-RC.0) (2025-01-09)

### Entur Dependency Updates

- **@entur/a11y:** `^0.2.93` → `^0.2.94-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/a11y/CHANGELOG.md#0294-rc0-2025-01-09))
- **@entur/button:** `^3.2.36` → `^3.2.37-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/button/CHANGELOG.md#3237-rc0-2025-01-09))
- **@entur/expand:** `^3.5.25` → `^3.5.26-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/expand/CHANGELOG.md#3526-rc0-2025-01-09))
- **@entur/icons:** `^7.5.0` → `^7.5.1-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/icons/CHANGELOG.md#751-rc0-2025-01-09))
- **@entur/layout:** `^2.3.20` → `^2.3.21-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/layout/CHANGELOG.md#2321-rc0-2025-01-09))
- **@entur/tokens:** `^3.17.3` → `^3.17.4-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tokens/CHANGELOG.md#3174-rc0-2025-01-09))
- **@entur/tooltip:** `^5.1.4` → `^5.1.5-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/tooltip/CHANGELOG.md#515-rc0-2025-01-09))
- **@entur/typography:** `^1.8.49` → `^1.8.50-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/typography/CHANGELOG.md#1850-rc0-2025-01-09))
- **@entur/utils:** `^0.12.1` → `^0.12.2-RC.0` ([changelog](https://github.com/entur/design-system/blob/main/packages/utils/CHANGELOG.md#0122-rc0-2025-01-09))

## [5.0.6](https://github.com/entur/design-system/compare/@entur/menu@5.0.5...@entur/menu@5.0.6) (2024-12-06)

### Performance Improvements

- **overflow menu:** fix performance bug causing unnecessary rerenders ([20ab2d2](https://github.com/entur/design-system/commit/20ab2d24adaa93e71c5f9b31c6194d99e0db9675)) ([#19](https://github.com/entur/design-system/pull/19))

## [5.0.5](https://github.com/entur/design-system/compare/@entur/menu@5.0.4...@entur/menu@5.0.5) (2024-11-20)

**Note:** Version bump only for package @entur/menu

## [5.0.4](https://github.com/entur/design-system/compare/@entur/menu@5.0.3...@entur/menu@5.0.4) (2024-11-12)

**Note:** Version bump only for package @entur/menu

## [5.0.3](https://github.com/entur/design-system/compare/@entur/menu@5.0.2...@entur/menu@5.0.3) (2024-10-23)

### Bug Fixes

- **tokens:** add [@forward](https://bitbucket.org/forward) export in scss stylesheets that import scss variabels ([7141592](https://github.com/entur/design-system/commits/71415926888eda23e02efaf98a611043f9fd9b2f))

## [5.0.2](https://github.com/entur/design-system/compare/@entur/menu@5.0.1...@entur/menu@5.0.2) (2024-10-16)

### Bug Fixes

- **overflow menu:** add missing type="button" to overfow menu buttons ([d41c5e8](https://github.com/entur/design-system/commits/d41c5e8cab0d452fa629a62c2a5601b9e29bc787))

## [5.0.1](https://github.com/entur/design-system/compare/@entur/menu@5.0.0...@entur/menu@5.0.1) (2024-10-03)

### Bug Fixes

- **menu:** add deprecated typescript type for 'as' in OverflowMenuItem ([f0175c3](https://github.com/entur/design-system/commits/f0175c3dc408cb486f42ad108a81e4baa4977d21))

# [5.0.0](https://github.com/entur/design-system/compare/@entur/menu@4.2.40...@entur/menu@5.0.0) (2024-10-03)

### Bug Fixes

- **overflow menu:** add aria roles and close menu on select ([a61fb05](https://github.com/entur/design-system/commits/a61fb0538b07841c267574f6c451a979b598fd67))

### Performance Improvements

- **overflow menu:** switch from @reach/menu to floating-ui for overflow menu functionality ([eebc701](https://github.com/entur/design-system/commits/eebc701c1683db6b2981d851b0832fa101c9e529))
- **pagination:** use overflow menu in pagination instead of custom component ([31d9839](https://github.com/entur/design-system/commits/31d983950fc7dd85ea6169c422a7adc6456cde19))

### BREAKING CHANGES

- **pagination:** - some classNames have changed. If you have overriden this component, make sure things look as
  expected.
- **overflow menu:** - position is deprecated in favor of placement. This is done to improve naming consistency

* onSelect is deprecated in overflowMenuLink, href should be used.
* as is removed from overflowMenuItem. Element is now based only on if item is an action or a link
* change from @reach/menu to floating-ui may lead to unknown changes, check where component is used

## [4.2.40](https://github.com/entur/design-system/compare/@entur/menu@4.2.39...@entur/menu@4.2.40) (2024-09-19)

**Note:** Version bump only for package @entur/menu

## [4.2.39](https://github.com/entur/design-system/compare/@entur/menu@4.2.38...@entur/menu@4.2.39) (2024-09-10)

**Note:** Version bump only for package @entur/menu

## [4.2.38](https://github.com/entur/design-system/compare/@entur/menu@4.2.37...@entur/menu@4.2.38) (2024-08-28)

**Note:** Version bump only for package @entur/menu

## [4.2.37](https://github.com/entur/design-system/compare/@entur/menu@4.2.36...@entur/menu@4.2.37) (2024-08-12)

**Note:** Version bump only for package @entur/menu

## [4.2.36](https://github.com/entur/design-system/compare/@entur/menu@4.2.35...@entur/menu@4.2.36) (2024-07-11)

**Note:** Version bump only for package @entur/menu

## [4.2.35](https://github.com/entur/design-system/compare/@entur/menu@4.2.34...@entur/menu@4.2.35) (2024-07-11)

**Note:** Version bump only for package @entur/menu

## [4.2.34](https://github.com/entur/design-system/compare/@entur/menu@4.2.33...@entur/menu@4.2.34) (2024-06-11)

**Note:** Version bump only for package @entur/menu

## [4.2.33](https://github.com/entur/design-system/compare/@entur/menu@4.2.32...@entur/menu@4.2.33) (2024-05-29)

**Note:** Version bump only for package @entur/menu

## [4.2.32](https://github.com/entur/design-system/compare/@entur/menu@4.2.31...@entur/menu@4.2.32) (2024-05-21)

**Note:** Version bump only for package @entur/menu

## [4.2.31](https://github.com/entur/design-system/compare/@entur/menu@4.2.30...@entur/menu@4.2.31) (2024-05-13)

**Note:** Version bump only for package @entur/menu

## [4.2.30](https://github.com/entur/design-system/compare/@entur/menu@4.2.29...@entur/menu@4.2.30) (2024-05-07)

**Note:** Version bump only for package @entur/menu

## [4.2.29](https://github.com/entur/design-system/compare/@entur/menu@4.2.28...@entur/menu@4.2.29) (2024-04-24)

**Note:** Version bump only for package @entur/menu

## [4.2.28](https://github.com/entur/design-system/compare/@entur/menu@4.2.27...@entur/menu@4.2.28) (2024-04-22)

**Note:** Version bump only for package @entur/menu

## [4.2.27](https://github.com/entur/design-system/compare/@entur/menu@4.2.26...@entur/menu@4.2.27) (2024-04-18)

**Note:** Version bump only for package @entur/menu

## [4.2.26](https://github.com/entur/design-system/compare/@entur/menu@4.2.25...@entur/menu@4.2.26) (2024-04-18)

**Note:** Version bump only for package @entur/menu

## [4.2.25](https://github.com/entur/design-system/compare/@entur/menu@4.2.24...@entur/menu@4.2.25) (2024-04-12)

**Note:** Version bump only for package @entur/menu

## [4.2.24](https://github.com/entur/design-system/compare/@entur/menu@4.2.23...@entur/menu@4.2.24) (2024-04-11)

**Note:** Version bump only for package @entur/menu

## [4.2.23](https://github.com/entur/design-system/compare/@entur/menu@4.2.22...@entur/menu@4.2.23) (2024-04-10)

### Bug Fixes

- migrate away from legacy tilde imports in sass ([cc16e7f](https://github.com/entur/design-system/commits/cc16e7f1a8d65143ab0dd583aea76b5ba11be148))
- **pagination:** fix typo in type declaration for numberOfResults ([93fff59](https://github.com/entur/design-system/commits/93fff593201e8c5ffe4666ee46e13856de00d9f4))

## [4.2.22](https://github.com/entur/design-system/compare/@entur/menu@4.2.21...@entur/menu@4.2.22) (2024-03-27)

**Note:** Version bump only for package @entur/menu

## [4.2.21](https://github.com/entur/design-system/compare/@entur/menu@4.2.20...@entur/menu@4.2.21) (2024-03-25)

**Note:** Version bump only for package @entur/menu

## [4.2.20](https://github.com/entur/design-system/compare/@entur/menu@4.2.19...@entur/menu@4.2.20) (2024-03-21)

### Bug Fixes

- **side navigation:** fix incorrect aria label on collapsed menu ([5cb2f22](https://github.com/entur/design-system/commits/5cb2f221564856567f5c95f8b6c4776ecc262c41))

## [4.2.19](https://github.com/entur/design-system/compare/@entur/menu@4.2.18...@entur/menu@4.2.19) (2024-03-15)

**Note:** Version bump only for package @entur/menu

## [4.2.18](https://github.com/entur/design-system/compare/@entur/menu@4.2.17...@entur/menu@4.2.18) (2024-03-06)

**Note:** Version bump only for package @entur/menu

## [4.2.17](https://github.com/entur/design-system/compare/@entur/menu@4.2.16...@entur/menu@4.2.17) (2024-02-22)

**Note:** Version bump only for package @entur/menu

## [4.2.16](https://github.com/entur/design-system/compare/@entur/menu@4.2.15...@entur/menu@4.2.16) (2024-02-12)

**Note:** Version bump only for package @entur/menu

## [4.2.15](https://github.com/entur/design-system/compare/@entur/menu@4.2.14...@entur/menu@4.2.15) (2024-02-01)

**Note:** Version bump only for package @entur/menu

## [4.2.14](https://github.com/entur/design-system/compare/@entur/menu@4.2.13...@entur/menu@4.2.14) (2024-01-24)

**Note:** Version bump only for package @entur/menu

## [4.2.13](https://github.com/entur/design-system/compare/@entur/menu@4.2.12...@entur/menu@4.2.13) (2024-01-08)

**Note:** Version bump only for package @entur/menu

## [4.2.12](https://github.com/entur/design-system/compare/@entur/menu@4.2.11...@entur/menu@4.2.12) (2024-01-02)

### Bug Fixes

- **stepper:** fix visual bugs on small screen widths ([e2517d9](https://github.com/entur/design-system/commits/e2517d988457c4590e3e79cd77b8b6e0f126b348))

## [4.2.11](https://github.com/entur/design-system/compare/@entur/menu@4.2.10...@entur/menu@4.2.11) (2023-12-22)

### Bug Fixes

- add missing type="button" to several buttons ([c5ddbac](https://github.com/entur/design-system/commits/c5ddbac0ec3043694708fe146df77619218cb240))

## [4.2.10](https://github.com/entur/design-system/compare/@entur/menu@4.2.9...@entur/menu@4.2.10) (2023-12-18)

**Note:** Version bump only for package @entur/menu

## [4.2.9](https://github.com/entur/design-system/compare/@entur/menu@4.2.8...@entur/menu@4.2.9) (2023-12-11)

**Note:** Version bump only for package @entur/menu

## [4.2.7](https://github.com/entur/design-system/compare/@entur/menu@4.2.6...@entur/menu@4.2.7) (2023-12-04)

**Note:** Version bump only for package @entur/menu

## [4.2.6](https://github.com/entur/design-system/compare/@entur/menu@4.2.5...@entur/menu@4.2.6) (2023-11-16)

**Note:** Version bump only for package @entur/menu

## [4.2.5](https://github.com/entur/design-system/compare/@entur/menu@4.2.4...@entur/menu@4.2.5) (2023-10-30)

**Note:** Version bump only for package @entur/menu

## [4.2.4](https://github.com/entur/design-system/compare/@entur/menu@4.2.3...@entur/menu@4.2.4) (2023-10-23)

**Note:** Version bump only for package @entur/menu

## [4.2.3](https://github.com/entur/design-system/compare/@entur/menu@4.2.2...@entur/menu@4.2.3) (2023-10-11)

**Note:** Version bump only for package @entur/menu

## [4.2.2](https://github.com/entur/design-system/compare/@entur/menu@4.2.1...@entur/menu@4.2.2) (2023-10-11)

**Note:** Version bump only for package @entur/menu

## [4.2.1](https://github.com/entur/design-system/compare/@entur/menu@4.2.0...@entur/menu@4.2.1) (2023-10-06)

**Note:** Version bump only for package @entur/menu

# [4.2.0](https://github.com/entur/design-system/compare/@entur/menu@4.1.52...@entur/menu@4.2.0) (2023-10-06)

### Features

- **stepper:** improve accessibility ([7f22374](https://github.com/entur/design-system/commits/7f223745fa2165fa10c1bf5efb113c686b471797))

## [4.1.52](https://github.com/entur/design-system/compare/@entur/menu@4.1.50...@entur/menu@4.1.52) (2023-09-25)

**Note:** Version bump only for package @entur/menu

## [4.1.51](https://github.com/entur/design-system/compare/@entur/menu@4.1.50...@entur/menu@4.1.51) (2023-09-25)

**Note:** Version bump only for package @entur/menu

## [4.1.50](https://github.com/entur/design-system/compare/@entur/menu@4.1.49...@entur/menu@4.1.50) (2023-09-08)

**Note:** Version bump only for package @entur/menu

## [4.1.49](https://github.com/entur/design-system/compare/@entur/menu@4.1.48...@entur/menu@4.1.49) (2023-08-28)

**Note:** Version bump only for package @entur/menu

## [4.1.47](https://github.com/entur/design-system/compare/@entur/menu@4.1.46...@entur/menu@4.1.47) (2023-08-10)

**Note:** Version bump only for package @entur/menu

## [4.1.46](https://github.com/entur/design-system/compare/@entur/menu@4.1.45...@entur/menu@4.1.46) (2023-08-09)

**Note:** Version bump only for package @entur/menu

## [4.1.45](https://github.com/entur/design-system/compare/@entur/menu@4.1.44...@entur/menu@4.1.45) (2023-07-19)

**Note:** Version bump only for package @entur/menu

## [4.1.44](https://github.com/entur/design-system/compare/@entur/menu@4.1.43...@entur/menu@4.1.44) (2023-07-19)

**Note:** Version bump only for package @entur/menu

## [4.1.43](https://github.com/entur/design-system/compare/@entur/menu@4.1.42...@entur/menu@4.1.43) (2023-07-18)

**Note:** Version bump only for package @entur/menu

## [4.1.42](https://github.com/entur/design-system/compare/@entur/menu@4.1.41...@entur/menu@4.1.42) (2023-05-11)

**Note:** Version bump only for package @entur/menu

## [4.1.41](https://github.com/entur/design-system/compare/@entur/menu@4.1.40...@entur/menu@4.1.41) (2023-04-24)

**Note:** Version bump only for package @entur/menu

## [4.1.40](https://github.com/entur/design-system/compare/@entur/menu@4.1.39...@entur/menu@4.1.40) (2023-04-21)

**Note:** Version bump only for package @entur/menu

## [4.1.39](https://github.com/entur/design-system/compare/@entur/menu@4.1.38...@entur/menu@4.1.39) (2023-04-17)

**Note:** Version bump only for package @entur/menu

## [4.1.38](https://github.com/entur/design-system/compare/@entur/menu@4.1.35...@entur/menu@4.1.38) (2023-04-13)

### Bug Fixes

- **pagination:** fix duplicate word and indicate when on last page for screen readers ([f290181](https://github.com/entur/design-system/commits/f2901815ad41329117d0451c26ef2753d839b5ef))

## [4.1.37](https://github.com/entur/design-system/compare/@entur/menu@4.1.35...@entur/menu@4.1.37) (2023-04-05)

**Note:** Version bump only for package @entur/menu

## [4.1.36](https://github.com/entur/design-system/compare/@entur/menu@4.1.35...@entur/menu@4.1.36) (2023-04-04)

**Note:** Version bump only for package @entur/menu

## [4.1.35](https://github.com/entur/design-system/compare/@entur/menu@4.1.34...@entur/menu@4.1.35) (2023-04-03)

**Note:** Version bump only for package @entur/menu

## [4.1.34](https://github.com/entur/design-system/compare/@entur/menu@4.1.33...@entur/menu@4.1.34) (2023-04-03)

**Note:** Version bump only for package @entur/menu

## [4.1.33](https://github.com/entur/design-system/compare/@entur/menu@4.1.32...@entur/menu@4.1.33) (2023-03-27)

**Note:** Version bump only for package @entur/menu

## [4.1.32](https://github.com/entur/design-system/compare/@entur/menu@4.1.31...@entur/menu@4.1.32) (2023-03-13)

**Note:** Version bump only for package @entur/menu

## [4.1.31](https://github.com/entur/design-system/compare/@entur/menu@4.1.30...@entur/menu@4.1.31) (2023-03-07)

**Note:** Version bump only for package @entur/menu

## [4.1.30](https://github.com/entur/design-system/compare/@entur/menu@4.1.29...@entur/menu@4.1.30) (2023-03-03)

**Note:** Version bump only for package @entur/menu

## [4.1.29](https://github.com/entur/design-system/compare/@entur/menu@4.1.28...@entur/menu@4.1.29) (2023-02-20)

### Bug Fixes

- **menu:** fix broken styling for side navigation in contrast mode ([7664009](https://github.com/entur/design-system/commits/76640091f48a41734e87d5dfee272c2532f3ef27))

## [4.1.28](https://github.com/entur/design-system/compare/@entur/menu@4.1.24...@entur/menu@4.1.28) (2023-02-17)

**Note:** Version bump only for package @entur/menu

## [4.1.27](https://github.com/entur/design-system/compare/@entur/menu@4.1.24...@entur/menu@4.1.27) (2023-02-15)

**Note:** Version bump only for package @entur/menu

## [4.1.26](https://github.com/entur/design-system/compare/@entur/menu@4.1.24...@entur/menu@4.1.26) (2023-02-15)

**Note:** Version bump only for package @entur/menu

## [4.1.25](https://github.com/entur/design-system/compare/@entur/menu@4.1.24...@entur/menu@4.1.25) (2023-02-09)

**Note:** Version bump only for package @entur/menu

## [4.1.24](https://github.com/entur/design-system/compare/@entur/menu@4.1.23...@entur/menu@4.1.24) (2023-02-02)

**Note:** Version bump only for package @entur/menu

## [4.1.22](https://github.com/entur/design-system/compare/@entur/menu@4.1.21...@entur/menu@4.1.22) (2023-01-19)

### Performance Improvements

- **packages:** remove all referenves to react-polymorphic-types npm-package ([e47a304](https://github.com/entur/design-system/commits/e47a304d87eb77adae5dd002e89f03026c7eadce))

## [4.1.21](https://github.com/entur/design-system/compare/@entur/menu@4.1.20...@entur/menu@4.1.21) (2022-12-14)

### Bug Fixes

- **stepper:** fix broken showStepperIndex prop ([b85a9a2](https://github.com/entur/design-system/commits/b85a9a2cfd05caab60ba6f242ee488f5db71ad81))

## [4.1.20](https://github.com/entur/design-system/compare/@entur/menu@4.1.17...@entur/menu@4.1.20) (2022-12-09)

**Note:** Version bump only for package @entur/menu

## [4.1.19](https://github.com/entur/design-system/compare/@entur/menu@4.1.18...@entur/menu@4.1.19) (2022-11-24)

**Note:** Version bump only for package @entur/menu

## [4.1.18](https://github.com/entur/design-system/compare/@entur/menu@4.1.17...@entur/menu@4.1.18) (2022-10-31)

**Note:** Version bump only for package @entur/menu

## [4.1.17](https://github.com/entur/design-system/compare/@entur/menu@4.1.16...@entur/menu@4.1.17) (2022-10-31)

**Note:** Version bump only for package @entur/menu

## [4.1.16](https://github.com/entur/design-system/compare/@entur/menu@4.1.15...@entur/menu@4.1.16) (2022-10-31)

**Note:** Version bump only for package @entur/menu

## [4.1.15](https://github.com/entur/design-system/compare/@entur/menu@4.1.14...@entur/menu@4.1.15) (2022-10-20)

**Note:** Version bump only for package @entur/menu

## [4.1.14](https://github.com/entur/design-system/compare/@entur/menu@4.1.13...@entur/menu@4.1.14) (2022-10-20)

## [4.1.14-RC.2](https://github.com/entur/design-system/compare/@entur/menu@4.1.14-RC.1...@entur/menu@4.1.14-RC.2) (2022-11-22)

**Note:** Version bump only for package @entur/menu

## [4.1.14-RC.1](https://github.com/entur/design-system/compare/@entur/menu@4.1.14-RC.0...@entur/menu@4.1.14-RC.1) (2022-11-21)

**Note:** Version bump only for package @entur/menu

## [4.1.14-RC.0](https://github.com/entur/design-system/compare/@entur/menu@4.1.14-alpha.1...@entur/menu@4.1.14-RC.0) (2022-11-21)

**Note:** Version bump only for package @entur/menu

## [4.1.14-alpha.1](https://github.com/entur/design-system/compare/@entur/menu@4.1.14-alpha.0...@entur/menu@4.1.14-alpha.1) (2022-10-26)

**Note:** Version bump only for package @entur/menu

## [4.1.14-alpha.0](https://github.com/entur/design-system/compare/@entur/menu@4.1.13...@entur/menu@4.1.14-alpha.0) (2022-10-20)

**Note:** Version bump only for package @entur/menu

## [4.1.13](https://github.com/entur/design-system/compare/@entur/menu@4.1.12...@entur/menu@4.1.13) (2022-10-12)

**Note:** Version bump only for package @entur/menu

## [4.1.12](https://github.com/entur/design-system/compare/@entur/menu@4.1.11...@entur/menu@4.1.12) (2022-10-05)

### Bug Fixes

- **menu:** add missing warning about styles from @entur/a11y ([bd7265f](https://github.com/entur/design-system/commits/bd7265feab5a96039847b72728e203ae92f7e9a2))

## [4.1.10](https://github.com/entur/design-system/compare/@entur/menu@4.1.9...@entur/menu@4.1.10) (2022-09-02)

### Bug Fixes

- **collapsible side navigation:** add descriptive aria-label to open/close side navigation button ([a6a5faf](https://github.com/entur/design-system/commits/a6a5faf697123ca350e2c6df8e12bb4f27fdc7ad))
- **side navigation:** add descriptive label for side navigation group ([bd35115](https://github.com/entur/design-system/commits/bd351153e651e042aff04c7616ac2af4cc18901d))
- **side navigation item:** add aria-current=page to active side navigation item ([6b8f499](https://github.com/entur/design-system/commits/6b8f499184ee69c6d5dc1505a8dc866691ee577a))
- **side navigation item:** add descriptive aria-label to side navigation item when icon is used ([0757134](https://github.com/entur/design-system/commits/0757134121d9e78e401b3a05c277e7da67280486))
- **side navigation item:** add not-allowed cursor style to disabled navigation items ([a071782](https://github.com/entur/design-system/commits/a07178257a9ce41b37f162314b48674f77351197))
- **Stepper:** add more descriptive labels for screenreaders ([5077da7](https://github.com/entur/design-system/commits/5077da73d4add7e244641026dab49ba4f49d1125))

## [4.1.9](https://github.com/entur/design-system/compare/@entur/menu@4.1.8...@entur/menu@4.1.9) (2022-08-31)

**Note:** Version bump only for package @entur/menu

## [4.1.8](https://github.com/entur/design-system/compare/@entur/menu@4.1.7...@entur/menu@4.1.8) (2022-08-31)

### Bug Fixes

- **pagination:** add more descriptive screen reader texts to pagintion ([7673059](https://github.com/entur/design-system/commits/7673059920e94c75ff4e15c24feced7557a59676))

## [4.1.7](https://github.com/entur/design-system/compare/@entur/menu@4.1.6...@entur/menu@4.1.7) (2022-08-24)

### Bug Fixes

- add parameter and return types ([861b878](https://github.com/entur/design-system/commits/861b8782b1fae34242d64371a8af7887ac545df6))

## [4.1.6](https://github.com/entur/design-system/compare/@entur/menu@4.1.5...@entur/menu@4.1.6) (2022-08-09)

**Note:** Version bump only for package @entur/menu

## [4.1.5](https://github.com/entur/design-system/compare/@entur/menu@4.1.4...@entur/menu@4.1.5) (2022-07-05)

**Note:** Version bump only for package @entur/menu

## [4.1.4](https://github.com/entur/design-system/compare/@entur/menu@4.1.3...@entur/menu@4.1.4) (2022-06-28)

**Note:** Version bump only for package @entur/menu

## [4.1.3](https://github.com/entur/design-system/compare/@entur/menu@4.1.2...@entur/menu@4.1.3) (2022-06-24)

**Note:** Version bump only for package @entur/menu

## [4.1.2](https://github.com/entur/design-system/compare/@entur/menu@4.1.1...@entur/menu@4.1.2) (2022-06-02)

**Note:** Version bump only for package @entur/menu

## [4.1.1](https://github.com/entur/design-system/compare/@entur/menu@4.1.0...@entur/menu@4.1.1) (2022-05-13)

### Bug Fixes

- **pagination:** fix lint errors for react hooks ([937c18e](https://github.com/entur/design-system/commits/937c18ea4e595b520024af7d42944d612b5b471d))

# [4.1.0](https://github.com/entur/design-system/compare/@entur/menu@4.0.10...@entur/menu@4.1.0) (2022-05-04)

### Features

- **pagination:** change how page entries are displayed and make pagination wrap on smaller screens ([ce27211](https://github.com/entur/design-system/commits/ce27211aa2970f517eac3127a926215485236c5e))

## [4.0.10](https://github.com/entur/design-system/compare/@entur/menu@4.0.9...@entur/menu@4.0.10) (2022-04-27)

**Note:** Version bump only for package @entur/menu

## [4.0.9](https://github.com/entur/design-system/compare/@entur/menu@4.0.8...@entur/menu@4.0.9) (2022-04-20)

**Note:** Version bump only for package @entur/menu

## [4.0.8](https://github.com/entur/design-system/compare/@entur/menu@4.0.7...@entur/menu@4.0.8) (2022-04-19)

**Note:** Version bump only for package @entur/menu

## [4.0.7](https://github.com/entur/design-system/compare/@entur/menu@4.0.6...@entur/menu@4.0.7) (2022-03-01)

**Note:** Version bump only for package @entur/menu

## [4.0.6](https://github.com/entur/design-system/compare/@entur/menu@4.0.5...@entur/menu@4.0.6) (2022-02-09)

**Note:** Version bump only for package @entur/menu

## [4.0.5](https://github.com/entur/design-system/compare/@entur/menu@4.0.4...@entur/menu@4.0.5) (2021-11-17)

**Note:** Version bump only for package @entur/menu

## [4.0.4](https://github.com/entur/design-system/compare/@entur/menu@4.0.3...@entur/menu@4.0.4) (2021-10-18)

### Bug Fixes

- **pagination:** improve focus styling ([0e42eca](https://github.com/entur/design-system/commits/0e42eca9f5afcf94c7d4170b0d0df50ce8540ffc))

## [4.0.3](https://github.com/entur/design-system/compare/@entur/menu@4.0.2...@entur/menu@4.0.3) (2021-09-23)

### Bug Fixes

- **sidenavigation:** fix focus styling for components ([755ddf8](https://github.com/entur/design-system/commits/755ddf8393020eaadacaddcb33077d573365e652))

## [4.0.2](https://github.com/entur/design-system/compare/@entur/menu@4.0.1...@entur/menu@4.0.2) (2021-09-13)

### Bug Fixes

- **overflowmenu:** fix position bug in flex-box environments ([a244c91](https://github.com/entur/design-system/commits/a244c91547ec227db97675d60936b3de81925a5d))
- **overflowmenu item:** center align content properly ([fba5b6f](https://github.com/entur/design-system/commits/fba5b6f10fde5aa82eec992d8a4f4e70c3f8d8b3))

## [4.0.1](https://github.com/entur/design-system/compare/@entur/menu@4.0.0...@entur/menu@4.0.1) (2021-09-07)

### Bug Fixes

- fix lint warnings ([c4d620e](https://github.com/entur/design-system/commits/c4d620ebc008527beb22dd2cd553799cb053960c))
- update dependencies ([3dfc73e](https://github.com/entur/design-system/commits/3dfc73eaf90d0fccdb041adfe98c8a26ada0c47a))
- utilize reworked focus token ([586758f](https://github.com/entur/design-system/commits/586758fc86eb5aa52116c63c14ef033eb2e8b12f))

# [4.0.0](https://github.com/entur/design-system/compare/@entur/menu@3.6.6...@entur/menu@4.0.0) (2021-08-13)

### Bug Fixes

- **stepper:** make interactive prop false by default ([e6a89a3](https://github.com/entur/design-system/commits/e6a89a33ae348f43e7fe2821f86159f0d6cfb09d))

### Features

- **overflow menu:** add position prop for component ([58254ab](https://github.com/entur/design-system/commits/58254ab10b1385a175318ebc4ed5cf829b5dbd95))

### BREAKING CHANGES

- **stepper:** interactive prop has flipped is default state.
  if not provided, add interactive={true} to your component

## [3.6.6](https://github.com/entur/design-system/compare/@entur/menu@3.6.5...@entur/menu@3.6.6) (2021-07-16)

### Bug Fixes

- **pagination:** add small right margin to results label ([0a810c1](https://github.com/entur/design-system/commits/0a810c1f134675713078643038df2caf88b39baa))

## [3.6.5](https://github.com/entur/design-system/compare/@entur/menu@3.6.4...@entur/menu@3.6.5) (2021-06-25)

### Bug Fixes

- update dependencies ([eabf934](https://github.com/entur/design-system/commits/eabf934928ed4fdb56153c02620871bc3f2e5e6e))

## [3.6.4](https://github.com/entur/design-system/compare/@entur/menu@3.6.3...@entur/menu@3.6.4) (2021-06-04)

**Note:** Version bump only for package @entur/menu

## [3.6.3](https://github.com/entur/design-system/compare/@entur/menu@3.6.2...@entur/menu@3.6.3) (2021-05-19)

**Note:** Version bump only for package @entur/menu

## [3.6.2](https://github.com/entur/design-system/compare/@entur/menu@3.6.1...@entur/menu@3.6.2) (2021-05-05)

**Note:** Version bump only for package @entur/menu

## [3.6.1](https://github.com/entur/design-system/compare/@entur/menu@3.6.0...@entur/menu@3.6.1) (2021-04-23)

### Bug Fixes

- utilize new focus tokens ([17113ef](https://github.com/entur/design-system/commits/17113ef3f791c86fa6e19e71680fd5acdbae4990))

# [3.6.0](https://github.com/entur/design-system/compare/@entur/menu@3.5.6...@entur/menu@3.6.0) (2021-04-09)

### Features

- **overflowmenu:** add disabled prop ([34b1431](https://github.com/entur/design-system/commits/34b1431d20019b9fc066494492b49b34a745edc1))

## [3.5.6](https://github.com/entur/design-system/compare/@entur/menu@3.5.5...@entur/menu@3.5.6) (2021-03-02)

### Bug Fixes

- **overflowmenu:** remove portal usage ([b3353dc](https://github.com/entur/design-system/commits/b3353dcb810df388a30a215e86995f1f3e33e297))

## [3.5.5](https://github.com/entur/design-system/compare/@entur/menu@3.5.4...@entur/menu@3.5.5) (2021-02-17)

### Bug Fixes

- **polymorphism:** update polymorphism dependency ([dc4c31d](https://github.com/entur/design-system/commits/dc4c31d8e891a46c1f0c1fbd0a6a026c1638accc))
- add entur button to dependencies ([5ed4e89](https://github.com/entur/design-system/commits/5ed4e89fedc0c2a4f5ac4ff17f3cb0d091e345eb))

## [3.5.4](https://github.com/entur/design-system/compare/@entur/menu@3.5.3...@entur/menu@3.5.4) (2021-01-29)

### Bug Fixes

- **pagination:** update styling for active pagination page ([691dd0a](https://github.com/entur/design-system/commits/691dd0af5ed6917398f2cb0b5453d5d97ec4a46d))
- **topnavigationitem:** add styling for hover state ([f245e65](https://github.com/entur/design-system/commits/f245e65ea5f53deb83460737c99582ed2c19d633))

## [3.5.3](https://github.com/entur/design-system/compare/@entur/menu@3.5.2...@entur/menu@3.5.3) (2021-01-20)

**Note:** Version bump only for package @entur/menu

## [3.5.2](https://github.com/entur/design-system/compare/@entur/menu@3.5.1...@entur/menu@3.5.2) (2021-01-13)

### Bug Fixes

- transpose grey colors for updated color tokens ([d6a444c](https://github.com/entur/design-system/commits/d6a444c2c37339b9bac0702738ed52693367d344))
- update dependency ([ced744f](https://github.com/entur/design-system/commits/ced744f939ad05d530a483340dc33f6085d100ec))

## [3.5.1](https://github.com/entur/design-system/compare/@entur/menu@3.5.0...@entur/menu@3.5.1) (2021-01-05)

**Note:** Version bump only for package @entur/menu

# [3.5.0](https://github.com/entur/design-system/compare/@entur/menu@3.4.2...@entur/menu@3.5.0) (2020-12-04)

### Bug Fixes

- **overflowmenu:** improve typings ([3a96a84](https://github.com/entur/design-system/commits/3a96a843c3cc74a510f9b4ff8e3e83cb7f9c18ed))
- **overflowmenu:** increase z index ([5493a9f](https://github.com/entur/design-system/commits/5493a9fcadf73522dab5d1c2900d52ea11b7f965))

### Features

- **breadcrumb:** add support for polymorphic component typing ([ebea507](https://github.com/entur/design-system/commits/ebea507f73d37055151731ca4ca55d345a43a160))
- **sidenavigation:** add support for polymorphic component typing ([4913760](https://github.com/entur/design-system/commits/491376061de45dd03fb0be3568cce63b700a39a2))
- **topnavigationitem:** add support for polymorphic typings ([b188349](https://github.com/entur/design-system/commits/b18834915b5b8dd4f7859749fc4229aad3e11937))

## [3.4.2](https://github.com/entur/design-system/compare/@entur/menu@3.4.1...@entur/menu@3.4.2) (2020-11-10)

**Note:** Version bump only for package @entur/menu

## [3.4.1](https://github.com/entur/design-system/compare/@entur/menu@3.4.0...@entur/menu@3.4.1) (2020-11-05)

**Note:** Version bump only for package @entur/menu

# [3.4.0](https://github.com/entur/design-system/compare/@entur/menu@3.3.0...@entur/menu@3.4.0) (2020-10-28)

### Bug Fixes

- **sidenavigationitem:** adjust height ([cc3c7d8](https://github.com/entur/design-system/commits/cc3c7d85ff1e87fbf650d1dfc70efd8a7d025afc))

### Features

- **pagination:** add prop for resultsPerPage label ([b58f936](https://github.com/entur/design-system/commits/b58f93634a04216d4d2a278b3e21a648ec154e00))

# [3.3.0](https://github.com/entur/design-system/compare/@entur/menu@3.2.0...@entur/menu@3.3.0) (2020-10-23)

### Bug Fixes

- **breadcrumb:** add underline for breadcrumb items ([b9012cd](https://github.com/entur/design-system/commits/b9012cdd3780b825858e3a9e5fec938c8b7fbe48))

### Features

- **paginnation:** add showingresultslabel prop ([63cf5a1](https://github.com/entur/design-system/commits/63cf5a14f79020e47f7395aa87fc182ba4a4136e))

# [3.2.0](https://github.com/entur/design-system/compare/@entur/menu@3.1.4...@entur/menu@3.2.0) (2020-10-16)

### Bug Fixes

- **overflowmenu:** adjust height of menu items ([a00bac0](https://github.com/entur/design-system/commits/a00bac0909e07c626b9d4ea8c117bb541a77d519))

### Features

- **pagination:** add hide next/prev button prop ([9e148e3](https://github.com/entur/design-system/commits/9e148e3f4edbb72a78656f02ecfc98d55ca96287))

## [3.1.4](https://github.com/entur/design-system/compare/@entur/menu@3.1.3...@entur/menu@3.1.4) (2020-10-09)

**Note:** Version bump only for package @entur/menu

## [3.1.3](https://github.com/entur/design-system/compare/@entur/menu@3.1.2...@entur/menu@3.1.3) (2020-09-25)

**Note:** Version bump only for package @entur/menu

## [3.1.2](https://github.com/entur/design-system/compare/@entur/menu@3.1.1...@entur/menu@3.1.2) (2020-09-14)

### Bug Fixes

- **collapsiblesidenavigation:** remove auto closing of menu group ([180081e](https://github.com/entur/design-system/commits/180081e22f8b872fb9902849d37835c4e2f463fc))

## [3.1.1](https://github.com/entur/design-system/compare/@entur/menu@3.1.0...@entur/menu@3.1.1) (2020-09-10)

### Bug Fixes

- **collapsiblesidenavigation:** improve collapse functionality ([619f352](https://github.com/entur/design-system/commits/619f3523396ecc09ec0099eae2322a662978eda9))
- **sidenavigation:** adjust border-color and position ([63a151a](https://github.com/entur/design-system/commits/63a151a54ac98cd458c07d1cefcf21eabfb6275a))

# [3.1.0](https://github.com/entur/design-system/compare/@entur/menu@3.0.5...@entur/menu@3.1.0) (2020-09-02)

### Bug Fixes

- **pagination:** fix width for pagination with high pagecount ([d01d44d](https://github.com/entur/design-system/commits/d01d44d7a64032f476adeb5c2d8e6de2d857d59a))
- **pagination:** shift font size for new token ([5538ff3](https://github.com/entur/design-system/commits/5538ff30ed226e123fee5be6b2c036499b824f3c))
- **stepper:** fix stepper arrow edge ([0e37499](https://github.com/entur/design-system/commits/0e37499bdd7da55d768f9f4f6e5ea720c0530713))

### Features

- **stepper:** add prop showstepperindex ([48b3f25](https://github.com/entur/design-system/commits/48b3f256691e377b719ae1250b76af16f12b6445))

## [3.0.5](https://github.com/entur/design-system/compare/@entur/menu@3.0.4...@entur/menu@3.0.5) (2020-08-26)

**Note:** Version bump only for package @entur/menu

## [3.0.4](https://github.com/entur/design-system/compare/@entur/menu@3.0.3...@entur/menu@3.0.4) (2020-08-19)

**Note:** Version bump only for package @entur/menu

## [3.0.3](https://github.com/entur/design-system/compare/@entur/menu@3.0.2...@entur/menu@3.0.3) (2020-08-14)

**Note:** Version bump only for package @entur/menu

## [3.0.2](https://github.com/entur/design-system/compare/@entur/menu@3.0.1...@entur/menu@3.0.2) (2020-08-11)

### Bug Fixes

- **sidenavigation:** adjust fontweight and margin for sidenavigation ([8f9618b](https://github.com/entur/design-system/commits/8f9618b4ba82edc6d53dff62ae6a07128594d757))

## [3.0.1](https://github.com/entur/design-system/compare/@entur/menu@3.0.0...@entur/menu@3.0.1) (2020-07-24)

### Bug Fixes

- **pagination:** improve prop description ([64e7cd4](https://github.com/entur/design-system/commits/64e7cd47381f99715b0ab95deb6a4a1ce4836a1e))

# [3.0.0](https://github.com/entur/design-system/compare/@entur/menu@2.0.0...@entur/menu@3.0.0) (2020-07-22)

### Bug Fixes

- **breadcrumb:** fix padding between breadcrumb items ([357625a](https://github.com/entur/design-system/commits/357625a4f2a321df247e240590f3bd5a2be4ef45))
- **pagination:** fix event bubbling on submit in pagination input ([2823526](https://github.com/entur/design-system/commits/2823526ef5e2899f664bc6e92b64a336d223f2c6))
- **pagination:** fix last page result count ([d49974d](https://github.com/entur/design-system/commits/d49974de499008235a89a1cfb1a6f4942e8230a5))
- **sidenavigation:** fix unwanted margin on svgs in sidenavigation ([1c2ccdd](https://github.com/entur/design-system/commits/1c2ccdde654e2865a56874c08edf1eedba8079ae))

### Features

- **pagination:** add numberOfResults prop ([e723b09](https://github.com/entur/design-system/commits/e723b0927ea5459a28bfba9fcc3ee40dedb7875d))

### BREAKING CHANGES

- **pagination:** numberOfResults is now required if you are using resultsPerPage functionality of Pagination

# [2.0.0](https://github.com/entur/design-system/compare/@entur/menu@1.6.2...@entur/menu@2.0.0) (2020-07-16)

### Bug Fixes

- add collapsible behaviour in navigationgroup ([02cfe8e](https://github.com/entur/design-system/commits/02cfe8ebd6f30b7dfe2303e37d7c33d003c72f07))
- optimize styling for collapsible side navigation ([f2a83f8](https://github.com/entur/design-system/commits/f2a83f8e500aa92c0b7b796a3e0669e8ac932d62))

### Features

- add collapsibleSideNavigation component ([4c59dc1](https://github.com/entur/design-system/commits/4c59dc187345a768c3f9037d1819e523fb9bd188))
- add icon prop for sidenavigationitem ([a82f0c3](https://github.com/entur/design-system/commits/a82f0c3333df8147ab454a513c8d8fd881982992))
- sidenavigation is white by default ([b7a880d](https://github.com/entur/design-system/commits/b7a880d8bd8ec126fe2f0ce8dfc9a5a90c483be2))

### BREAKING CHANGES

- is now non-contrast by default. wrap sidenavigation in Contrast to get "old" styling

## [1.6.2](https://github.com/entur/design-system/compare/@entur/menu@1.6.1...@entur/menu@1.6.2) (2020-07-13)

**Note:** Version bump only for package @entur/menu

## [1.6.1](https://github.com/entur/design-system/compare/@entur/menu@1.6.0...@entur/menu@1.6.1) (2020-07-09)

### Bug Fixes

- remove cursor pointer if stepper is non interactive ([b966b6c](https://github.com/entur/design-system/commits/b966b6c61286707ab29058a21b8dd0ebaead6bd5))

# [1.6.0](https://github.com/entur/design-system/compare/@entur/menu@1.5.5...@entur/menu@1.6.0) (2020-07-03)

### Bug Fixes

- fix link styling for breadcrumb ([94d2115](https://github.com/entur/design-system/commits/94d2115213867144388c26c86e6612e026b4532b))
- fix offset arrow in stepper ([db8d790](https://github.com/entur/design-system/commits/db8d7907de4618eb92f3c7f7502a5d4d64cdb16b))
- new styling and implementation of stepper component ([ff72140](https://github.com/entur/design-system/commits/ff72140dd8848a9bd1db353ad9137b8a9d3151d9))
- overflowmenu contrast styling similar to normal styling ([6d671ed](https://github.com/entur/design-system/commits/6d671ed9ee456c72475dfa266f037423b4a93c13))
- update dependency for overflowmenu ([fd9f1cb](https://github.com/entur/design-system/commits/fd9f1cb09a97bbde33a0088c55c26c252429a675))

### Features

- add forwardref for sidenavigationitem ([26d0a17](https://github.com/entur/design-system/commits/26d0a17aaccd9b11146ee2247bdedfa30b82de32))
- add interactive prop to stepper ([6f0b0f8](https://github.com/entur/design-system/commits/6f0b0f800a7104133c9d665181ec89cf37abbc2c))

## [1.5.5](https://github.com/entur/design-system/compare/@entur/menu@1.5.4...@entur/menu@1.5.5) (2020-06-17)

### Bug Fixes

- add aria label to pagination input ([545a25e](https://github.com/entur/design-system/commits/545a25e84e960ebc3365ac3e938f86d1a2f49b71))

## [1.5.4](https://github.com/entur/design-system/compare/@entur/menu@1.5.3...@entur/menu@1.5.4) (2020-05-27)

**Note:** Version bump only for package @entur/menu

## [1.5.3](https://github.com/entur/design-system/compare/@entur/menu@1.5.2...@entur/menu@1.5.3) (2020-05-26)

**Note:** Version bump only for package @entur/menu

## [1.5.2](https://github.com/entur/design-system/compare/@entur/menu@1.5.1...@entur/menu@1.5.2) (2020-05-20)

### Bug Fixes

- use the expand arrow component instead of icon ([44e955a](https://github.com/entur/design-system/commits/44e955a636f0c42b72e19029c75c6324f90c5ac3))

## [1.5.1](https://github.com/entur/design-system/compare/@entur/menu@1.5.0...@entur/menu@1.5.1) (2020-04-27)

**Note:** Version bump only for package @entur/menu

# [1.5.0](https://github.com/entur/design-system/compare/@entur/menu@1.4.0...@entur/menu@1.5.0) (2020-04-23)

### Bug Fixes

- updated to use new focus styling where applicable ([d0a52c0](https://github.com/entur/design-system/commits/d0a52c096b673c6647070a90dd79bef9003ee0ad))

### Features

- add results functionality for pagination component ([b6fe497](https://github.com/entur/design-system/commits/b6fe497ade85aec18307bf4a7cb5fa7281b0be46))

# [1.4.0](https://github.com/entur/design-system/compare/@entur/menu@1.3.5...@entur/menu@1.4.0) (2020-04-08)

### Features

- **overflow menu:** add overflowmenu components ([37cb99d](https://github.com/entur/design-system/commits/37cb99da557c5c806c6c10631743608a7f57fe5f))

## [1.3.5](https://github.com/entur/design-system/compare/@entur/menu@1.3.3...@entur/menu@1.3.5) (2020-03-25)

**Note:** Version bump only for package @entur/menu

## [1.3.4](https://github.com/entur/design-system/compare/@entur/menu@1.3.3...@entur/menu@1.3.4) (2020-03-25)

**Note:** Version bump only for package @entur/menu

## [1.3.3](https://github.com/entur/design-system/compare/@entur/menu@1.3.2...@entur/menu@1.3.3) (2020-03-20)

**Note:** Version bump only for package @entur/menu

## [1.3.2](https://github.com/entur/design-system/compare/@entur/menu@1.3.1...@entur/menu@1.3.2) (2020-03-18)

### Bug Fixes

- react elementtype on breadcrumb item "as" prop ([fbb869c](https://github.com/entur/design-system/commits/fbb869c4ffb9a53e246dc4c18270deb11a4d4999))

## [1.3.1](https://github.com/entur/design-system/compare/@entur/menu@1.3.0...@entur/menu@1.3.1) (2020-03-05)

### Bug Fixes

- fix padding for nested menu items ([8019a13](https://github.com/entur/design-system/commits/8019a13dad1728e491dbd637373d01acf8b1229b))

# [1.3.0](https://github.com/entur/design-system/compare/@entur/menu@1.2.11...@entur/menu@1.3.0) (2020-02-26)

### Features

- **stepper:** add stepper ([e07ffed](https://github.com/entur/design-system/commits/e07ffedafb3a83dbf34fae45f32ae3f3b62c655a))

## [1.2.11](https://github.com/entur/design-system/compare/@entur/menu@1.2.10...@entur/menu@1.2.11) (2020-02-20)

**Note:** Version bump only for package @entur/menu

## [1.2.10](https://github.com/entur/design-system/compare/@entur/menu@1.2.9...@entur/menu@1.2.10) (2020-02-14)

**Note:** Version bump only for package @entur/menu

## [1.2.9](https://github.com/entur/design-system/compare/@entur/menu@1.2.8...@entur/menu@1.2.9) (2020-02-12)

**Note:** Version bump only for package @entur/menu

## [1.2.8](https://github.com/entur/design-system/compare/@entur/menu@1.2.7...@entur/menu@1.2.8) (2020-02-10)

**Note:** Version bump only for package @entur/menu

## [1.2.7](https://github.com/entur/design-system/compare/@entur/menu@1.2.6...@entur/menu@1.2.7) (2020-02-05)

### Bug Fixes

- increasing padding left on side navigation items, and increasing max width ([6bf7ce6](https://github.com/entur/design-system/commits/6bf7ce6b277996fffd9085b72f23225bf1213496))
- remove 'inline' on icon on side navigation group ([525370f](https://github.com/entur/design-system/commits/525370f349d1acaf5b2b2b8b59ece9ff28d61c4c))
- remove test-files from build process ([e0b24af](https://github.com/entur/design-system/commits/e0b24af05d5c2ad8de4ae587d83c389495235890))

## [1.2.6](https://github.com/entur/design-system/compare/@entur/menu@1.2.5...@entur/menu@1.2.6) (2020-01-28)

**Note:** Version bump only for package @entur/menu

## [1.2.5](https://github.com/entur/design-system/compare/@entur/menu@1.2.4...@entur/menu@1.2.5) (2020-01-27)

### Bug Fixes

- **types:** place types in the correct place ([acace09](https://github.com/entur/design-system/commits/acace09ec0e258c5cff3a65e13ab29d6603780d9))

## [1.2.4](https://github.com/entur/design-system/compare/@entur/menu@1.2.3...@entur/menu@1.2.4) (2020-01-20)

### Bug Fixes

- **Pagination:** fix bug where low page counts didn't work ([5b564d8](https://github.com/entur/design-system/commits/5b564d882afe33dab27b737328de1510c1cd5b1f))
- **Pagination:** make ellipsisisisis less clickable ([f63f241](https://github.com/entur/design-system/commits/f63f24150f059214dfa776a2d1c18def8ff85b5a))
- **Pagination:** show number when ellipsis is a single number ([7bd8048](https://github.com/entur/design-system/commits/7bd80482d3cfb6be927851007b5e98c0b6ddc2b8))
- **Pagination:** show two neighbors instead of one ([e426962](https://github.com/entur/design-system/commits/e42696249bc2318d9a6babe95ee30700d845d42d))

## [1.2.3](https://github.com/entur/design-system/compare/@entur/menu@1.2.2...@entur/menu@1.2.3) (2020-01-14)

**Note:** Version bump only for package @entur/menu

## [1.2.2](https://github.com/entur/design-system/compare/@entur/menu@1.2.1...@entur/menu@1.2.2) (2020-01-13)

**Note:** Version bump only for package @entur/menu

## [1.2.1](https://github.com/entur/design-system/compare/@entur/menu@1.2.0...@entur/menu@1.2.1) (2020-01-08)

### Bug Fixes

- warn in development if the developer have forgotten the CSS ([e5c30fc](https://github.com/entur/design-system/commits/e5c30fc08624ef22c02773892778abd92205c6b0))

# [1.2.0](https://github.com/entur/design-system/compare/@entur/menu@1.1.0...@entur/menu@1.2.0) (2020-01-06)

### Bug Fixes

- **Pagination:** fix ios safari bug with small prev/next buttons ([c3c06d4](https://github.com/entur/design-system/commits/c3c06d408e994a14d94d1536da86111327e55fbb))
- **Pagination:** make each pagination page text unselectable ([746fc7a](https://github.com/entur/design-system/commits/746fc7ab6a2e6348a0a5e03f4c8c0000f9ed75b2))

### Features

- **BreadcrumbNavigation, BreadcrumbItem:** create new components for composing breadcrumbs together ([37c3e5e](https://github.com/entur/design-system/commits/37c3e5e897d222d65e0ce51fceae9693788a0f0f))
- **Breadcrumbs:** add new component - Breadcrumbs ([0ee248d](https://github.com/entur/design-system/commits/0ee248d7ac936904eaf9dbc324197d4bb44b498e))

# [1.1.0](https://github.com/entur/design-system/compare/@entur/menu@1.0.3...@entur/menu@1.1.0) (2019-12-20)

### Features

- **Pagination:** add new component - Pagination ([bc6d042](https://github.com/entur/design-system/commits/bc6d0427041a784a42ae028ebffc6271e5ab5a67))
- **Pagination:** add support for showInput ([588d9f3](https://github.com/entur/design-system/commits/588d9f31c769298e1b6d8d2aee3c97b5e308b4fe))

## [1.0.3](https://github.com/entur/design-system/compare/@entur/menu@1.0.2...@entur/menu@1.0.3) (2019-12-10)

### Bug Fixes

- **border left:** fixing skewed left border on active item ([fd69f56](https://github.com/entur/design-system/commits/fd69f565355ad8e61bdb70b001a5393d866dc599))
- **disabled sidemenu:** spreading props on component if SideNavigationItem is disabled ([0a4125a](https://github.com/entur/design-system/commits/0a4125a503a1cade6dfd8df5ae5beeed132d5b32))
- **disabled sidemenuitem:** proper props spread, and aria-disabled label ([15a578d](https://github.com/entur/design-system/commits/15a578d1872c14cccf4a8d19ee3e018d511caf8a))
- adding default prop as part of documentation ([1ef7510](https://github.com/entur/design-system/commits/1ef75107362f6262429d7fe31519b4353eccc8de))

## [1.0.2](https://github.com/entur/design-system/compare/@entur/menu@1.0.1...@entur/menu@1.0.2) (2019-11-29)

**Note:** Version bump only for package @entur/menu

## [1.0.1](https://github.com/entur/design-system/compare/@entur/menu@1.0.0...@entur/menu@1.0.1) (2019-11-28)

### Bug Fixes

- **SideNavigationGroup:** reduce vertical padding between elements ([3a4131a](https://github.com/entur/design-system/commits/3a4131a957634a46dcd29870cb301542fecdb6dc))

# [1.0.0](https://github.com/entur/design-system/compare/@entur/menu@0.5.0...@entur/menu@1.0.0) (2019-11-22)

### Bug Fixes

- **Menu:** fix issue where an empty menu was rendered ([360d3b0](https://github.com/entur/design-system/commits/360d3b03a2803981b9f9c44565a05c0a4467c7f1))

### Code Refactoring

- **Menu, MenuItem, MenuGroup:** rename to SideNavigation, -Item and -Group ([61fd869](https://github.com/entur/design-system/commits/61fd8698b9c32eaeae4e9521237609b09201dac9))
- **NavBarItem:** rename to TopNavigationItem ([56a219c](https://github.com/entur/design-system/commits/56a219c8f58137c34e72878fa1672ec99a1338ad))

### Features

- **MenuItem:** require MenuItems to be links ([caa5798](https://github.com/entur/design-system/commits/caa57987f134322f33249d109286e4ae109ff1cf))
- **types:** exporting all public types for public components ([4a277ab](https://github.com/entur/design-system/commits/4a277ab266fdb32a6760821a07b1c6cc716bac85))

### BREAKING CHANGES

- **NavBarItem:** NavBarItem is renamed to TopNavigationItem, but maintains the same API
- **Menu, MenuItem, MenuGroup:** Menu, MenuItem and MenuGroup is renamed, but maintains the same APIs
- **MenuItem:** MenuItem now needs to be a link to a landing page

# [0.5.0](https://github.com/entur/design-system/compare/@entur/menu@0.4.2...@entur/menu@0.5.0) (2019-11-18)

### Bug Fixes

- add explicit import of expand styling ([a90e9ed](https://github.com/entur/design-system/commits/a90e9ed06ddf3dae6a225c7a05923978844292b4))
- add missing type="button" to sub menu togglers ([2a47e90](https://github.com/entur/design-system/commits/2a47e90fd72d03db17a2b5d656546266fdc0574b))
- ignore as prop on MenuItems with sub menus ([56c5216](https://github.com/entur/design-system/commits/56c5216d21dffc00220f1bb9ed52d6ad9655341a))
- make sure the typography is correct for all menus ([b4fc9ce](https://github.com/entur/design-system/commits/b4fc9ce120cbf0dcf0ffef67356cf80891a5a7ca))
- verify that a child element is an entur menu the correct way ([a3e766f](https://github.com/entur/design-system/commits/a3e766fba398891bc664fac54bada81d1352d40b))

### Features

- adding new component -> NavBarItem ([70d3af0](https://github.com/entur/design-system/commits/70d3af0d02c1847596354242ddc293212b311e4a))

## [0.4.2](https://github.com/entur/design-system/compare/@entur/menu@0.4.1...@entur/menu@0.4.2) (2019-11-14)

### Bug Fixes

- **docs:** fix bug in sidebar for when the menu prop is a string ([ea2f2d9](https://github.com/entur/design-system/commits/ea2f2d987f8fee90b6af40c94953dc773f9eaccf))
- add missing dependencies to dependency arrays ([15f1e81](https://github.com/entur/design-system/commits/15f1e81f5a3dfea3e60453195379d392e6d536a0))
- **css classnames:** fixing naming collisions with CSS classes ([a93ca43](https://github.com/entur/design-system/commits/a93ca435d3a01d61d8f02694a672686b9e943a66))

## [0.4.1](https://github.com/entur/design-system/compare/@entur/menu@0.4.0...@entur/menu@0.4.1) (2019-11-07)

**Note:** Version bump only for package @entur/menu

# [0.4.0](https://github.com/entur/design-system/compare/@entur/menu@0.3.1...@entur/menu@0.4.0) (2019-11-06)

### Bug Fixes

- **MenuGroup:** add 1 px letter spacing to menu group label ([93b46fa](https://github.com/entur/design-system/commits/93b46fa034d96d5bda22a4a279ad2563c3d8e34b))
- **MenuGroup:** add margin between menu groups ([3bd10ff](https://github.com/entur/design-system/commits/3bd10ffcf84712f119f50165a753a43444ea209d))

### Features

- add new component MenuGroup ([1f5b6f1](https://github.com/entur/design-system/commits/1f5b6f1a2f40146a22e71cc6f71e3157f6a7ab9c))

## [0.3.1](https://github.com/entur/design-system/compare/@entur/menu@0.3.0...@entur/menu@0.3.1) (2019-11-04)

### Bug Fixes

- **Menu:** make sub menu detection work more consistently ([096538e](https://github.com/entur/design-system/commits/096538e83714261398379e56d31704a59c7324fc))

# [0.3.0](https://github.com/entur/design-system/compare/@entur/menu@0.2.3...@entur/menu@0.3.0) (2019-10-30)

### Bug Fixes

- migrate to latest version of space tokens ([4330496](https://github.com/entur/design-system/commits/4330496e269bf628f7b9b7aec75f704800201101))
- update all packages to use new tokens ([4847835](https://github.com/entur/design-system/commits/48478359b0e562ba828e06d9b5c57239316805c2))

### Features

- **MenuItem:** add new prop forceExpandSubMenus ([c6c307d](https://github.com/entur/design-system/commits/c6c307d045838c1d938da5bf162baa5cda300c5b))

## [0.2.3](https://github.com/entur/design-system/compare/@entur/menu@0.2.2...@entur/menu@0.2.3) (2019-10-22)

**Note:** Version bump only for package @entur/menu

## [0.2.2](https://github.com/entur/design-system/compare/@entur/menu@0.2.1...@entur/menu@0.2.2) (2019-10-11)

### Bug Fixes

- **menu:** set max-width for menus on desktop ([476b56e](https://github.com/entur/design-system/commits/476b56e))

## [0.2.1](https://github.com/entur/design-system/compare/@entur/menu@0.2.0...@entur/menu@0.2.1) (2019-10-07)

### Bug Fixes

- **menu:** lock React version to 16.9.x ([9d6fc2b](https://github.com/entur/design-system/commits/9d6fc2b))
- **menu:** make icons show up in the correct place and color ([6b54369](https://github.com/entur/design-system/commits/6b54369))

# 0.2.0 (2019-09-25)

### Bug Fixes

- add explicit dependency on classnames package ([8f491ac](https://github.com/entur/design-system/commits/8f491ac))
- make sure disabled links are actually disabled ([645ffed](https://github.com/entur/design-system/commits/645ffed))

### Features

- add a new package "menu" ([24365ff](https://github.com/entur/design-system/commits/24365ff))
