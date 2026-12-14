import React from 'react';
import { BaseHeading } from './BaseHeading';
import { PolymorphicComponentProps } from '@entur/utils';

export type Heading3OwnProps = {
  /** HTML-elementet eller React-komponenten som rendres
   * @default "h3"
   */
  as?: string | React.ElementType;
  /** Ekstra klassenavn */
  className?: string;
  /** Innholdet */
  children: React.ReactNode;
  /** Hvor du vil ha marginer
   * @default "both"
   */
  margin?: 'top' | 'bottom' | 'both' | 'none';
};

export type Heading3Props<T extends React.ElementType = typeof defaultElement> =
  PolymorphicComponentProps<T, Heading3OwnProps>;

const defaultElement = 'h3';

/**
 * @deprecated Use `<Heading as="h3" variant="subtitle-1">` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const Heading3 = <E extends React.ElementType = typeof defaultElement>({
  margin = 'both',
  children,
  as,
  ...rest
}: Heading3Props<E>): React.JSX.Element => {
  const Element: React.ElementType = as || defaultElement;
  return (
    <BaseHeading as={Element} margin={margin} {...rest} level={3}>
      {children}
    </BaseHeading>
  );
};
