import React from 'react';
import { BaseHeading } from './BaseHeading';
import { PolymorphicComponentProps } from '@entur/utils';

export type Heading5OwnProps = {
  /** HTML-elementet eller React-komponenten som rendres
   * @default "h5"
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

export type Heading5Props<T extends React.ElementType = typeof defaultElement> =
  PolymorphicComponentProps<T, Heading5OwnProps>;

const defaultElement = 'h5';

/**
 * @deprecated Use `<Heading as="h5" variant="section-1">` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const Heading5 = <E extends React.ElementType = typeof defaultElement>({
  margin = 'both',
  children,
  as,
  ...rest
}: Heading5Props<E>): React.JSX.Element => {
  const Element: React.ElementType = as || defaultElement;
  return (
    <BaseHeading as={Element} margin={margin} {...rest} level={5}>
      {children}
    </BaseHeading>
  );
};
