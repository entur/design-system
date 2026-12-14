import React from 'react';
import { Heading5 } from '@entur/typography/legacy';
import { ExpandArrow } from './ExpandArrow';

export type ExpandableTextButtonProps = {
  children: React.ReactNode;
  /** Prop for om innholdet er åpent */
  open?: boolean;
  /** Funksjonen som styrer åpningen av ExpandableTextButton */
  onToggle: () => void;
  /** Den typografiske komponenten for tittelen
   * @default Heading5
   */
  as?: React.ElementType;
  [key: string]: any;
};

export const ExpandableTextButton = React.forwardRef<
  HTMLButtonElement,
  ExpandableTextButtonProps
>(({ children, open, onToggle, as: Component = Heading5, ...rest }, ref) => {
  return (
    <button
      ref={ref}
      className="eds-expandable-text__trigger"
      aria-expanded={open}
      type="button"
      onClick={onToggle}
      {...rest}
    >
      <Component>{children}</Component>
      <ExpandArrow open={open} className="eds-expandable-text__arrow" />
    </button>
  );
});
