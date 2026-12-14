import React, {
  MutableRefObject,
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
} from 'react';

import classNames from 'classnames';
import {
  autoUpdate,
  flip,
  limitShift,
  offset,
  shift,
  useFloating,
} from '@floating-ui/react-dom';

import { Contrast } from '@entur/layout';
import { mergeRefs, useOnClickOutside, useOnEscape } from '@entur/utils';
import { space } from '@entur/tokens';

import { Placement, standardisePlacement } from './utils';

import './Popover.scss';

export type PopoverProps = {
  /** Innholdet i Popover */
  children: React.ReactNode;
  /** Plasseringen av Popover
   * @default "bottom-start"
   */
  placement?: Placement;
  /** Hvis du ønsker å styre state selv kan du sende inn state her */
  showPopover?: boolean;
  /** Hvis du ønsker å styre state selv kan du sende inn setState her */
  setShowPopover?: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Popover = ({
  children,
  placement = 'bottom-start',
  showPopover: controlledState,
  setShowPopover: setControlledState,
}: PopoverProps) => {
  const [showPopover, setShowPopover, controlled] = useCustomState(
    controlledState,
    setControlledState,
  );

  // calculations for floating-UI popover position
  const { refs, floatingStyles, elements, update } =
    useFloating<HTMLButtonElement>({
      placement: standardisePlacement(placement),
      // Fixed positions the popover against the viewport, so an overflow
      // ancestor can't clip it (unless an ancestor sets transform/filter/contain)
      strategy: 'fixed',
      middleware: [
        offset(space.extraSmall),
        flip(),
        shift({
          padding: space.extraSmall,
          limiter: limitShift({ offset: 8 }),
        }),
      ],
    });

  // Since we use CSS instead of conditional rendering when hiding dropdownlist
  // we can't use the whileElementsMounted option and need to handle
  // cleanup ourselves. See https://floating-ui.com/docs/autoupdate
  useEffect(() => {
    if (showPopover && elements.reference && elements.floating) {
      const cleanup = autoUpdate(elements.reference, elements.floating, update);
      return cleanup;
    }
  }, [showPopover, elements, update]);

  useOnClickOutside([refs.floating, refs.reference], () =>
    setShowPopover(false),
  );

  // Runs before a surrounding Drawer handles the same Escape
  const closePopover = useCallback(
    () => setShowPopover(false),
    [setShowPopover],
  );
  useOnEscape(refs.reference, closePopover, { enabled: showPopover });

  // Fallback on the document, since Safari leaves focus outside a clicked trigger
  useEffect(() => {
    if (!showPopover) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // Stops a surrounding modal from closing on the same keypress
      event.preventDefault();
      setShowPopover(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [showPopover, setShowPopover]);

  const triggerId = `eds-popover-trigger${useId()}`;

  const popoverTriggerProps = {
    id: triggerId,
    'aria-haspopup': 'dialog',
    'aria-expanded': showPopover,
    ref: refs.setReference,
    type: 'button',
    ...(!controlled && {
      onClick: () => setShowPopover(prev => !prev),
    }),
  };

  const popoverContentProps = {
    role: 'dialog',
    'aria-labelledby': elements.reference?.id || undefined,
    'aria-modal': false,
    'aria-hidden': !showPopover,
    ref: refs.setFloating,
    style: { ...(!showPopover && { display: 'none' }) },
    // A React handler, so a component inside that handles Escape runs first
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !showPopover)
        return;
      // Stops a surrounding modal from closing on the same keypress
      event.preventDefault();
      closePopover();
    },
    onBlur: (event: React.FocusEvent) => {
      const elementReceivingFocus = event.relatedTarget as HTMLElement;
      // The check for 'tabindex=-1' is a special case for focus handling in Docz
      if (
        !elementReceivingFocus ||
        elementReceivingFocus.getAttribute('tabindex') === '-1'
      )
        return;
      const focusedElementIsPopover = elementContainsElement(
        refs.floating.current,
        elementReceivingFocus,
      );
      const focusedElementIsTrigger = elementContainsElement(
        refs.reference.current,
        elementReceivingFocus,
      );
      const popoverShouldClose =
        !focusedElementIsPopover && !focusedElementIsTrigger;
      if (showPopover && popoverShouldClose) setShowPopover(false);
    },
  };

  const closeButtonProps = {
    onClick: () => setShowPopover(false),
    type: 'button',
  };

  const contextValue: PopoverContextProps = {
    showPopover,
    floatingStyles,
    popoverTriggerProps,
    popoverContentProps,
    closeButtonProps,
  };

  return (
    <PopoverContext.Provider value={contextValue}>
      {children}
    </PopoverContext.Provider>
  );
};

export type PopoverTriggerProps = {
  /** Knapp som skal brukes for å åpne Popover */
  children: React.ReactElement;
};

export const PopoverTrigger = ({ children }: PopoverTriggerProps) => {
  const { popoverTriggerProps } = usePopoverContext();
  const child = React.Children.only(children) as React.ReactElement<any>;
  return cloneElement(child, {
    ...popoverTriggerProps,
    id: child.props.id ?? popoverTriggerProps.id,
  });
};

export type PopoverCloseButtonProps = {
  /** En valgfri knapp som kan legges inn for å lukke Popover */
  children: React.ReactElement;
};

export const PopoverCloseButton = ({
  children,
  ...rest
}: PopoverCloseButtonProps) => {
  const { closeButtonProps } = usePopoverContext();
  return cloneElement(children, { ...closeButtonProps, ...rest });
};

export type PopoverContentProps = {
  /**Innholdet til Popover */
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
} & Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'role' | 'aria-modal' | 'aria-hidden' | 'onKeyDown' | 'onBlur'
>;

export const PopoverContent = React.forwardRef<
  HTMLDivElement,
  PopoverContentProps
>(({ children, className, style, ...rest }, ref: React.Ref<HTMLDivElement>) => {
  const { floatingStyles, popoverContentProps } = usePopoverContext();
  return (
    <Contrast
      {...rest}
      className={classNames(className, 'eds-popover')}
      {...popoverContentProps}
      aria-labelledby={
        rest['aria-labelledby'] ??
        (rest['aria-label']
          ? undefined
          : popoverContentProps['aria-labelledby'])
      }
      style={{ ...floatingStyles, ...popoverContentProps.style, ...style }}
      // @ts-expect-error correct type for floating cannot be set via useFloating
      ref={mergeRefs(popoverContentProps.ref, ref)}
    >
      {children}
    </Contrast>
  );
});

type PopoverContextProps = {
  showPopover: boolean;
  floatingStyles: React.CSSProperties;
  closeButtonProps: Record<string, unknown>;
  popoverContentProps: {
    role: string;
    'aria-labelledby': string | undefined;
    'aria-modal': boolean;
    'aria-hidden': boolean;
    ref: MutableRefObject<HTMLElement> | ((node: HTMLElement | null) => void);
    style: React.CSSProperties;
    onKeyDown: (event: React.KeyboardEvent) => void;
    onBlur: (event: React.FocusEvent) => void;
  };
  popoverTriggerProps: Record<string, unknown>;
};

const PopoverContext = createContext<PopoverContextProps | undefined>(
  undefined,
);
const usePopoverContext = () => {
  const context = useContext(PopoverContext);
  if (context == null) {
    throw Error('usePopoverContext must be used within <Popover/>');
  }
  return context;
};

const useCustomState = (
  state?: boolean,
  setState?: React.Dispatch<React.SetStateAction<boolean>>,
): [boolean, React.Dispatch<React.SetStateAction<boolean>>, boolean] => {
  const [internalState, setInternalState] = React.useState<boolean>(false);
  const controlled = state !== undefined && setState !== undefined;
  if (controlled) return [state, setState, controlled];
  return [internalState, setInternalState, controlled];
};

function elementContainsElement(
  parent: HTMLElement | null,
  child: HTMLElement,
) {
  if (!parent) return false;
  return parent === child || parent.contains(child);
}
