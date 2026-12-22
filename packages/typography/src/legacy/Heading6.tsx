import React from 'react';
import { BaseHeading } from './BaseHeading';
import { PolymorphicComponentProps } from '@entur/utils';

export type Heading6OwnProps = {
  /** HTML-elementet eller React-komponenten som rendres
   * @default "h6"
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

export type Heading6Props<T extends React.ElementType = typeof defaultElement> =
  PolymorphicComponentProps<T, Heading6OwnProps>;

const defaultElement = 'h6';

/**
 * @deprecated Use `<Heading as="h6" variant="section-2">` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const Heading6 = <E extends React.ElementType = typeof defaultElement>({
  margin = 'both',
  children,
  as,
  ...rest
}: Heading6Props<E>): React.JSX.Element => {
  const Element: React.ElementType = as || defaultElement;
  return (
    <BaseHeading as={Element} margin={margin} {...rest} level={6}>
      {children}
    </BaseHeading>
  );
};
