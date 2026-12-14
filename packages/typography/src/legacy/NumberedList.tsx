import React from 'react';
import classNames from 'classnames';

export type NumberedListProps = {
  /** Ekstra klassenavn */
  className?: string;
  /** Innholdet */
  children: React.ReactNode;
} & React.OlHTMLAttributes<HTMLOListElement>;

/**
 * @deprecated Use `NumberedList` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const NumberedList = ({
  className,
  type = '1',
  ...rest
}: NumberedListProps) => (
  <ol
    className={classNames(
      'eds-numbered-list',
      { [`eds-numbered-list--type-${type}`]: type },
      className,
    )}
    type={type}
    {...rest}
  />
);
