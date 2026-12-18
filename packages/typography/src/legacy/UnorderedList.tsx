import React from 'react';
import classNames from 'classnames';

export type UnorderedListProps = {
  /** Ekstra klassenavn */
  className?: string;
  /** Innholdet */
  children: React.ReactNode;
} & React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLUListElement>,
  HTMLUListElement
>;

/**
 * @deprecated Use `UnorderedList` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const UnorderedList = ({ className, ...rest }: UnorderedListProps) => (
  <ul className={classNames('eds-unordered-list', className)} {...rest} />
);
