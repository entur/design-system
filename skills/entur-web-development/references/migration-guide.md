# Entur Linje — Migration Guide

Use this when upgrading `@entur/*` packages or fixing deprecation warnings. Each entry has the old API, the replacement, and a before/after code pair.

Two migrations have their own skill, which the user starts because it changes a lot of code. If the user asks for one, tell them to run the command and don't do the migration without it:

- Upgrading to `@entur/typography` 4.0 (the old components moved to `@entur/typography/legacy`), moving off the old components to the new typography, or the layout beta spacing scale → `/entur-linje:migrate-typography`
- Upgrading from `@entur/*` versions that still accept React 16 or 17 → `/entur-linje:migrate-react-18`

---

## Deprecated props and components

### `@entur/button`

| Deprecated                       | Replacement                          | Notes                                                                               |
| -------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------- |
| `TertiaryButton`                 | `SecondaryButton size="small"`       | `TertiaryButton` still exported but deprecated                                      |
| `TertiarySquareButton`           | `SecondarySquareButton size="small"` | Stay on the square variant — `SecondarySquareButton` is current API, not deprecated |
| `variant="tertiary"` on `Button` | `variant="secondary" size="small"`   | Internal variant string deprecated                                                  |

`SecondarySquareButton` and `SuccessSquareButton` are **not** deprecated — only `TertiarySquareButton` is.

```tsx
// Before
<TertiaryButton onClick={fn}>Avbryt</TertiaryButton>

// After
<SecondaryButton size="small" onClick={fn}>Avbryt</SecondaryButton>
```

---

### `@entur/form` — variant strings

`TextField`, `TextArea` and `FeedbackText` all share the same variant rename. (`SegmentedControl` has no `variant` prop and is unaffected.)

| Deprecated variant | Replacement     |
| ------------------ | --------------- |
| `"info"`           | `"information"` |
| `"error"`          | `"negative"`    |

```tsx
// Before
<TextField variant="info" label="E-post" />
<TextField variant="error" label="E-post" />

// After
<TextField variant="information" label="E-post" />
<TextField variant="negative" label="E-post" />
```

---

### `@entur/dropdown` — variant strings

Same rename as `@entur/form`.

```tsx
// Before
<Dropdown variant="info" {...rest} />
<NativeDropdown variant="error" {...rest} />

// After
<Dropdown variant="information" {...rest} />
<NativeDropdown variant="negative" {...rest} />
```

---

### `@entur/table` — `DataCell` and `EditableCell`

| Deprecated                    | Replacement          |
| ----------------------------- | -------------------- |
| `status="positive"`           | `variant="success"`  |
| `status="negative"`           | `variant="negative"` |
| `status="neutral"`            | `variant="neutral"`  |
| `DataCell` variant `"info"`   | `"information"`      |
| `DataCell` variant `"danger"` | `"negative"`         |

```tsx
// Before
<DataCell status="positive">OK</DataCell>
<DataCell status="negative">Feil</DataCell>

// After
<DataCell variant="success">OK</DataCell>
<DataCell variant="negative">Feil</DataCell>
```

---

### `@entur/layout` — `StatusBadge` and `Badge type="status"` → `Tag`

`StatusBadge`, and `Badge` with `type="status"`, are deprecated in favour of `Tag`. Both still
render and are not going away this round, but they log a deprecation warning in development.
`type` defaults to `"status"`, so a plain `<Badge>` hits this too.

| Deprecated            | Replacement                  | Notes                                       |
| --------------------- | ---------------------------- | ------------------------------------------- |
| `StatusBadge`         | `Tag`                        | Same package, `@entur/layout`               |
| `Badge type="status"` | `Tag`                        | Includes `<Badge>` with no `type` at all    |
| `variant="primary"`   | `variant="neutral"` on `Tag` | No direct equivalent — `neutral` is closest |
| `variant="info"`      | `variant="information"`      | Also still deprecated on `Badge` itself     |
| `variant="danger"`    | `variant="negative"`         | Also still deprecated on `Badge` itself     |

`Tag` adds nine category hues alongside the four status variants, plus `size`. It has no `hide`
prop — render it conditionally instead.

```tsx
// Before
<StatusBadge variant="info">Informasjon</StatusBadge>
<StatusBadge variant="primary">Kategori</StatusBadge>
<Badge variant="success">Betalt</Badge>
{erKansellert && <StatusBadge variant="danger">Kansellert</StatusBadge>}

// After
<Tag variant="information">Informasjon</Tag>
<Tag variant="neutral">Kategori</Tag>
<Tag variant="success">Betalt</Tag>
{erKansellert && <Tag variant="negative">Kansellert</Tag>}
```

`BulletBadge` and `NotificationBadge` are **not** deprecated — keep using them.

---

### `@entur/layout` — `Tag`

| Deprecated prop | Replacement    | Notes                                        |
| --------------- | -------------- | -------------------------------------------- |
| `compact`       | `size="small"` | Still works; an explicit `size` wins over it |
| `as="span"`     | Drop it        | `span` is now the default element            |

`Tag` was redesigned and now takes `variant` (nine category hues, `neutral`, and the four status
variants) and `size` (`"small" | "medium" | "large"`). The old look is gone: no uppercasing, and
colours come from tokens rather than being hardcoded. Icons are passed as `children` and inherit
the text colour.

`Tag` previously rendered as a `div`, which is invalid inside a `<p>` or any inline context, so
`as="span"` was a common workaround. The default element is now `span` and the override can go.

```tsx
// Before
<Tag compact>Sone 2</Tag>
<Tag as="span" compact>Sone 2</Tag>

// After
<Tag size="small" variant="lilac">Sone 2</Tag>
<Tag size="small" variant="lilac">Sone 2</Tag>
```

---

### `@entur/layout` — `NavigationCard`

| Deprecated prop | Replacement                                          |
| --------------- | ---------------------------------------------------- |
| `externalLink`  | Drop it — still exported and working, but deprecated |

```tsx
// Before
<NavigationCard title="Lenke" externalLink />

// After
<NavigationCard title="Lenke" />
```

---

### `@entur/menu` — `OverflowMenu`

| Deprecated prop             | Replacement                              |
| --------------------------- | ---------------------------------------- |
| `position="left"`           | `placement="bottom-end"`                 |
| `position="right"`          | `placement="bottom-start"` (the default) |
| `OverflowMenuLink.onSelect` | Use `href` prop instead                  |

`position` only ever accepted `"left"` or `"right"`. `placement` takes the full Floating UI `Placement` union (`"bottom-start"`, `"bottom-end"`, `"top-start"`, …) and defaults to `"bottom-start"`.

```tsx
// Before
<OverflowMenu position="left">
  <OverflowMenuLink onSelect={fn}>Rediger</OverflowMenuLink>
</OverflowMenu>

// After
<OverflowMenu placement="bottom-end">
  <OverflowMenuLink href="/rediger">Rediger</OverflowMenuLink>
</OverflowMenu>
```

---

### `@entur/menu` — `SideNavigation` → `@entur/menu/beta`

The beta `SideNavigation` supersedes the stable one. The stable component still works and is not deprecated yet, so migrate when convenient — but new code should use the beta.

```tsx
// Before
import {
  SideNavigation,
  SideNavigationGroup,
  SideNavigationItem,
} from '@entur/menu';

// After
import { SideNavigation } from '@entur/menu/beta';
import '@entur/expand/dist/styles.css'; // required — the submenu uses BaseExpand
import '@entur/menu/beta/styles'; // in addition to @entur/menu/styles
```

Everything is reached through one compound component:

| Stable                             | Beta                                                |
| ---------------------------------- | --------------------------------------------------- |
| `SideNavigation`                   | `SideNavigation`                                    |
| `SideNavigationItem`               | `SideNavigation.Item`                               |
| `SideNavigationGroup` (expandable) | `SideNavigation.ExpandableItem`                     |
| — (no equivalent)                  | `SideNavigation.Group` (a non-interactive heading)  |
| `CollapsibleSideNavigation`        | `Template.Portal.Sidebar` from `@entur/layout/beta` |

**`Group` changed meaning.** In the stable component a group is the expandable thing. In the beta a group is a heading that labels a set of items, and expanding is `ExpandableItem`'s job. A stable `SideNavigationGroup` almost always maps to `ExpandableItem`, not to `Group`.

**Before:**

```tsx
// Before
import {
  SideNavigation,
  SideNavigationGroup,
  SideNavigationItem,
} from '@entur/menu';

<SideNavigation>
  <SideNavigationGroup title="Rapporter" defaultOpen onToggle={fn}>
    <SideNavigationItem as={Link} to="/salg" active>
      Salg
    </SideNavigationItem>
  </SideNavigationGroup>
</SideNavigation>;
```

**After:**

```tsx
import { SideNavigation } from '@entur/menu/beta';

<SideNavigation>
  <SideNavigation.ExpandableItem title="Rapporter" onOpenChange={fn}>
    <SideNavigation.Item as={Link} to="/salg" active>
      Salg
    </SideNavigation.Item>
  </SideNavigation.ExpandableItem>
</SideNavigation>;
```

Prop changes on the expandable:

| Stable                             | Beta                                     | Notes                            |
| ---------------------------------- | ---------------------------------------- | -------------------------------- |
| `onToggle?: (e?: boolean) => void` | `onOpenChange?: (open: boolean) => void` | Always called with the new value |
| `open`, `defaultOpen`              | `open`, `defaultOpen`                    | Unchanged                        |
| `icon`                             | `icon`                                   | Unchanged                        |
| `title`                            | `title`                                  | Unchanged                        |

**Drop `defaultOpen` when the submenu contains the active page.** The beta opens itself when any descendant has `active`, resolved during render so it is already open in server-rendered HTML. Only pass `open`/`defaultOpen` when you need to override that — for example when a wrapper component renders the items internally, since the check only sees items passed as JSX children.

Other changes:

- **`size` is gone.** All rows are 48px.
- **Dividers between items are gone.**
- **`badge` and `alert` slots added.** Content that used to be crammed into the item's children now has a home: `badge` takes a node (typically a `StatusBadge`), `alert` renders a dot at the far right, and `alertLabel` sets its screen-reader text (default `"Varsel"`).
- **Contrast is inherited**: wrap the navigation in `<Contrast>` from `@entur/layout`, exactly as before. There is no `contrast` prop.

**Before** — badge stuffed into the label:

```tsx
// Before
import { SideNavigationItem } from '@entur/menu';
import { StatusBadge } from '@entur/layout';
import { Flex } from '@entur/layout/beta';

<SideNavigationItem as={Link} to="/varsler">
  <Flex justify="space-between">
    Varsler <StatusBadge variant="neutral">3</StatusBadge>
  </Flex>
</SideNavigationItem>;
```

**After:**

```tsx
import { SideNavigation } from '@entur/menu/beta';
import { StatusBadge } from '@entur/layout';

<SideNavigation.Item
  as={Link}
  to="/varsler"
  badge={<StatusBadge variant="neutral">3</StatusBadge>}
>
  Varsler
</SideNavigation.Item>;
```

Replacing `CollapsibleSideNavigation` means moving the collapse state up to the app shell:

**Before:**

```tsx
// Before
import { CollapsibleSideNavigation, SideNavigationItem } from '@entur/menu';

<CollapsibleSideNavigation
  collapsed={collapsed}
  onCollapseToggle={setCollapsed}
>
  <SideNavigationItem as={Link} to="/oversikt">
    Oversikt
  </SideNavigationItem>
</CollapsibleSideNavigation>;
```

**After:**

```tsx
import { SideNavigation } from '@entur/menu/beta';
import { Template } from '@entur/layout/beta';

<Template.Portal.Sidebar collapsed={collapsed} onCollapseToggle={setCollapsed}>
  <Template.Portal.Sidebar.Navigation>
    <SideNavigation>
      <SideNavigation.Item as={Link} to="/oversikt">
        Oversikt
      </SideNavigation.Item>
    </SideNavigation>
  </Template.Portal.Sidebar.Navigation>
</Template.Portal.Sidebar>;
```

---

## Common migration patterns

### Variant string normalisation (applies across packages)

Most `@entur/*` packages renamed variant strings for consistency. Apply this find-replace across all `@entur/*` usages:

| Old                | New                     |
| ------------------ | ----------------------- |
| `variant="info"`   | `variant="information"` |
| `variant="error"`  | `variant="negative"`    |
| `variant="danger"` | `variant="negative"`    |

### Button size refactor

`TertiaryButton` was a stylistic alias for a small secondary button. Replace all occurrences:

```
TertiaryButton → SecondaryButton size="small"
TertiarySquareButton → SecondarySquareButton size="small"
```

---

### `@entur/modal`

| Old                                  | New                     |
| ------------------------------------ | ----------------------- |
| `<Modal isOpen={…}>`                 | `<Modal open={…}>`      |
| Top-level `<Heading>` inside `Modal` | `title` prop on `Modal` |

`size` is **required** on `Modal` (`'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge'`); `title` is optional. Modal content is passed as children — `Modal` renders the overlay and the content wrapper itself.

```tsx
// Before
<Modal isOpen={showModal} onDismiss={close}>
  <Heading2>Bekreft kjøp</Heading2>
  …
</Modal>

// After
<Modal open={showModal} onDismiss={close} size="small" title="Bekreft kjøp">
  …
</Modal>
```

---

### `@entur/travel` — transport types

Four transport type names are deprecated and log a runtime warning. They apply to every component taking a `transport` prop — `TravelTag`, `TravelLeg`, `LegLine` and friends all share the same `Transport` type.

| Old (deprecated, warns) | New          |
| ----------------------- | ------------ |
| `'scooter'`             | `'mobility'` |
| `'bike'`                | `'bicycle'`  |
| `'car'`                 | `'taxi'`     |
| `'foot'`                | `'walk'`     |

`'plane'`, `'train'` and `'ferry'` are **not** deprecated — they are first-class members of the `Transport` union, handled as silent aliases for `'air'`, `'rail'` and `'water'`. Prefer the newer names in new code, but there is nothing to migrate.

`TravelSwitch` moved packages:

```tsx
// Before
import { TravelSwitch } from '@entur/form';

// After
import { TravelSwitch } from '@entur/travel';
```

---

### `@entur/expand`

| Old                            | New                             |
| ------------------------------ | ------------------------------- |
| `ExpandableGroup`              | `Accordion`                     |
| `ExpandableTextButton onClick` | `ExpandableTextButton onToggle` |

```tsx
// Before
import { ExpandableGroup } from '@entur/expand';
<ExpandableGroup>…</ExpandableGroup>
<ExpandableTextButton onClick={toggle}>Se mer</ExpandableTextButton>

// After
import { Accordion } from '@entur/expand';
<Accordion>…</Accordion>
<ExpandableTextButton onToggle={toggle}>Se mer</ExpandableTextButton>
```

---

### `@entur/table` — breaking prop renames

| Old                                       | New                                            |
| ----------------------------------------- | ---------------------------------------------- |
| `<Table density="middle">`                | `<Table spacing="middle">`                     |
| `<Table compact>`                         | `<Table spacing="middle">`                     |
| `<EditableCell value={…} onChange={…} />` | `<EditableCell><TextField … /></EditableCell>` |

```tsx
// Before
<Table compact>{rows}</Table>
<EditableCell value={cellValue} onChange={handleChange} />

// After
<Table spacing="middle">{rows}</Table>
<EditableCell>
  <TextField label="Verdi" value={cellValue} onChange={e => handleChange(e.target.value)} />
</EditableCell>
```

---

### `@entur/layout/beta` — spacing scale in whole steps

The spacing scale lost its in-between steps (`s-m`, `m-l`) and `l` became `lg`. Every size kept its value but got a new name, so from `m` upwards the **old names now mean a different size** — `gap="m"` still type-checks but renders 16 px instead of 20 px. Rename every value on `Flex` and `Grid` (`gap`, `rowGap`, `columnGap`):

| Old | `2xs` | `xs` | `s` | `s-m` | `m`  | `m-l` | `l`   | `xl`  | `2xl` | …   | `11xl` |
| --- | ----- | ---- | --- | ----- | ---- | ----- | ----- | ----- | ----- | --- | ------ |
| New | `2xs` | `xs` | `s` | `m`   | `lg` | `xl`  | `2xl` | `3xl` | `4xl` | …   | `13xl` |

Rename in one pass, highest first, or `m` → `lg` and `l` → `2xl` will be renamed twice. In responsive objects, rename only the values — the breakpoint keys (`base`, `s`, `m`, `lg`, `xl`) are unchanged.

The CSS variables moved to `@entur/tokens` (`@entur/tokens/styles/spacing`) and got a `spacing-` prefix. Apply the same renaming table: `--m` → `--spacing-lg`, `--s-m` → `--spacing-m`, `--l` → `--spacing-2xl`.

```tsx
// Before
<Flex gap="m" rowGap={{ base: 's-m', lg: 'l' }}>…</Flex>

// After
<Flex gap="lg" rowGap={{ base: 'm', lg: '2xl' }}>…</Flex>
```

---

### `@entur/menu` — Stepper

`interactive` default flipped — was `true`, now `false`.

```tsx
// Before (interactive by default)
<Stepper activeIndex={step} steps={steps} />

// After — must be explicit
<Stepper activeIndex={step} steps={steps} interactive />
```

---

### `@entur/tooltip`

| Old                    | New                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `popperModifiers` prop | Drop it — deprecated, no replacement. Ask in #talk-designsystem if you need placement overrides |
| Plain text children    | Must wrap in an element                                                                         |

`placement` is a **required** prop on `Tooltip`.

```tsx
// Before
<Tooltip content="Info" popperModifiers={[…]}>
  Vis mer
</Tooltip>

// After
<Tooltip content="Info" placement="top">
  <span>Vis mer</span>
</Tooltip>
```

---

### `@entur/datepicker`

`maxDate` is now **inclusive** — remove +1 day workarounds.

`onChange` can be called with `null` (when the field is cleared), so null-check before setting state. The value type follows `selectedDate`: a `CalendarDate` when `selectedDate` is `null`, otherwise the same type as `selectedDate`. Pass `forcedReturnType` if you need to pin it to `ZonedDateTime`.

```tsx
<DatePicker
  label="Sluttdato"
  selectedDate={endDate}
  onChange={date => {
    if (date) setEndDate(date);
  }}
/>
```

---

### `@entur/utils`

```tsx
// Before
import { debounce } from '@entur/utils';

// After
import { useDebounce } from '@entur/utils';
```

---

## Finding deprecation warnings in a codebase

```bash
# Find all usages of deprecated variant strings
grep -rn 'variant="info"\|variant="error"\|variant="danger"' src/

# Find TertiaryButton usages
grep -rn 'TertiaryButton\|TertiarySquareButton' src/

# Find deprecated DataCell status prop
grep -rn 'status="positive"\|status="negative"\|status="neutral"' src/

# Find status badges to move to Tag — the second pattern catches <Badge> with no type
grep -rn 'StatusBadge\|type="status"' src/
grep -rn '<Badge' src/

# Find the deprecated compact prop on Tag
grep -rn '<Tag[^>]*compact' src/

# Find layout beta spacing values and CSS variables to rename
grep -rnE '(gap|rowGap|columnGap)=' src/
grep -rnE 'var\(--([0-9]*x?[sml]|s-m|m-l)\)' src/
```
