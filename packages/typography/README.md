# Typography

## Read before use

Entur's official font is Nationale and is created by Playtype Foundry, located in Copenhagen. The font is protected under licence and shall only be used in official Entur products. By downloading this font you confirm that you are employed by Entur and that the font only will be used in developing official Entur products. **All other uses will be regarded as a violation to the licence agreement and to Entur's brand, and legal actions may be filed.**

This package contains styles and React components for all of our typography.

> 💡 Looking for the [documentation](https://linje.entur.no/komponenter/ressurser/typography)?

## Installation

```bash
npm install @entur/typography
# or
yarn add @entur/typography
```

## Usage

```typescript
import { Heading, Text, Link } from '@entur/typography';
import '@entur/typography/styles';

function MyComponent() {
  return (
    <div>
      <Heading as="h1" variant="title-1">
        My Title
      </Heading>
      <Text variant="paragraph">My content</Text>
      <Link href="/more">Learn more</Link>
    </div>
  );
}
```

- **Semantic variants** - Title, subtitle, section, paragraph, etc.
- **Size variants** - Extra large, large, medium, small, extra small
- **Weight variants** - Medium and bold
- **No margins by default** - Text sits flush wherever you place it
- **Spacing** - `spacing="m"` or `spacing={{ top: 's', bottom: 'xl' }}`, on the same scale as `gap` in `@entur/layout/beta`
- **TextContainer** - Wrap running text to get the rhythm between headings, paragraphs and lists
- **Accessibility** - Built-in ARIA support and semantic HTML

`@entur/typography/styles` contains the styles for both the new and the old components.

## Upgrading from 3.x

The old components (`Heading1`–`Heading6`, `Paragraph`, `Label`, `Link`, the lists …) have moved to `@entur/typography/legacy`. Change the import path, and they look the same as before:

```typescript
// Before
import { Heading1, Paragraph } from '@entur/typography';
// After
import { Heading1, Paragraph } from '@entur/typography/legacy';
```

`@entur/typography/legacy` is deprecated and will be removed in a later major. `@entur/typography/beta` still works, but import from `@entur/typography` instead. Remove any import of `@entur/typography/beta/styles`: it is now empty, and `@entur/typography/styles` holds everything.

If your app uses `@layer` in its own CSS, or uses Tailwind 4, add `eds` to your list of layers at the very top of your first stylesheet, for example `@layer theme, base, eds, components, utilities;`. See [CSS layers](https://github.com/entur/design-system/tree/main/skills/entur-web-development/references/css-layers.md).

Use the [`migrate-typography`](https://github.com/entur/design-system/tree/main/skills/migrate-typography) skill with your AI coding agent, both to upgrade and to move to the new components one page at a time.

## Licenses

- Source code is licensed under European Union Public License, version 1.2 (EUPL-1.2)
- The fonts are licensed separately, and all use should follow its licence.
