// The old path to the new typography, removed together with @entur/typography/legacy
import {
  Heading as StableHeading,
  Text as StableText,
  Link as StableLink,
  Label as StableLabel,
  UnorderedList as StableUnorderedList,
  NumberedList as StableNumberedList,
  ListItem as StableListItem,
  TextContainer as StableTextContainer,
} from '@entur/typography';

/** @deprecated Import `Heading` from `@entur/typography`. */
export const Heading = StableHeading;
/** @deprecated Import `Text` from `@entur/typography`. */
export const Text = StableText;
/** @deprecated Import `Link` from `@entur/typography`. */
export const Link = StableLink;
/** @deprecated Import `Label` from `@entur/typography`. */
export const Label = StableLabel;
/** @deprecated Import `UnorderedList` from `@entur/typography`. */
export const UnorderedList = StableUnorderedList;
/** @deprecated Import `NumberedList` from `@entur/typography`. */
export const NumberedList = StableNumberedList;
/** @deprecated Import `ListItem` from `@entur/typography`. */
export const ListItem = StableListItem;
/** @deprecated Import `TextContainer` from `@entur/typography`. */
export const TextContainer = StableTextContainer;

export type {
  HeadingComponent,
  HeadingOwnProps,
  HeadingProps,
  TypographyHeadingSize,
  TypographyHeadingVariant,
} from '@entur/typography';
export type {
  TextComponent,
  TextOwnProps,
  TextProps,
  TypographyTextSize,
  TypographyTextVariant,
  TypographyTone,
  TypographyWeight,
} from '@entur/typography';
export type { LinkComponent, LinkOwnProps, LinkProps } from '@entur/typography';
export type { LabelOwnProps, LabelProps } from '@entur/typography';
export type {
  UnorderedListComponent,
  UnorderedListOwnProps,
  UnorderedListProps,
} from '@entur/typography';
export type {
  NumberedListComponent,
  NumberedListOwnProps,
  NumberedListProps,
} from '@entur/typography';
export type {
  ListItemComponent,
  ListItemOwnProps,
  ListItemProps,
} from '@entur/typography';
export type {
  TextContainerComponent,
  TextContainerOwnProps,
  TextContainerProps,
} from '@entur/typography';

export type {
  TypographySize,
  TypographySpacing,
  TypographySpacingProps,
} from '@entur/typography';
