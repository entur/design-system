import React from 'react';
import classNames from 'classnames';

export type BlockquoteProps = {
  /** Ekstra klassenavn */
  className?: string;
} & React.DetailedHTMLProps<
  React.BlockquoteHTMLAttributes<HTMLElement>,
  HTMLQuoteElement
>;

/**
 * @deprecated Use `figure` with `<Text variant="quote">` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const Blockquote = ({ className, ref, ...rest }: BlockquoteProps) => {
  return (
    <blockquote
      className={classNames('eds-blockquote', className)}
      ref={ref}
      {...rest}
    />
  );
};

export type BlockquoteFooterProps = {
  /** Ekstra klassenavn */
  className?: string;
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

/**
 * @deprecated Use `figcaption` inside the `figure` around `<Text variant="quote">` from `@entur/typography`. `@entur/typography/legacy` will be removed in a later major.
 */
export const BlockquoteFooter = ({
  className,
  ...rest
}: BlockquoteFooterProps) => {
  return (
    <footer
      className={classNames('eds-blockquote__footer', className)}
      {...rest}
    />
  );
};
