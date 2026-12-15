import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  type PolymorphicComponentProps,
  forwardRefPolymorphic,
  mergeRefs,
} from '@entur/utils';
import classNames from 'classnames';
import './B2BApp.scss';

type B2BAppOwnProps = {
  className?: string;
  style?: React.CSSProperties;
  /** `Template.B2BApp.Sidebar` (optional) and `Template.B2BApp.Main` */
  children?: React.ReactNode;
};

// For the dark blue variant, wrap it in Contrast: <Contrast as={Template.B2BApp.Sidebar}>
type B2BAppSidebarOwnProps = {
  /** Accessible name of the navigation landmark
   * @default 'Sidemeny'
   */
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Content of the sidebar, such as `Sidebar.Data`, `SideNavigation` and `Sidebar.Footer` */
  children?: React.ReactNode;
};

type B2BAppSectionOwnProps = {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const defaultRootElement = 'div';
const defaultSidebarElement = 'nav';
const defaultSectionElement = 'div';
const defaultMainElement = 'main';

export type B2BAppProps<
  T extends React.ElementType = typeof defaultRootElement,
> = PolymorphicComponentProps<T, B2BAppOwnProps>;

export type B2BAppSidebarProps<
  T extends React.ElementType = typeof defaultSidebarElement,
> = PolymorphicComponentProps<T, B2BAppSidebarOwnProps>;

export type B2BAppSectionProps<
  T extends React.ElementType = typeof defaultSectionElement,
> = PolymorphicComponentProps<T, B2BAppSectionOwnProps>;

export type B2BAppMainProps<
  T extends React.ElementType = typeof defaultMainElement,
> = PolymorphicComponentProps<T, B2BAppSectionOwnProps>;

type PolymorphicComponent<P, Default extends React.ElementType> = (<
  E extends React.ElementType = Default,
>(
  props: P & { as?: E } & { ref?: React.Ref<Element> },
) => React.ReactElement | null) & { displayName?: string };

const B2BAppRoot = forwardRefPolymorphic<
  PolymorphicComponent<B2BAppProps, typeof defaultRootElement>
>(
  <E extends React.ElementType = typeof defaultRootElement>(
    { children, className, as, ...rest }: B2BAppProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultRootElement;
    return (
      <Element
        ref={ref}
        className={classNames('eds-layout-template-b2bapp', className)}
        {...rest}
      >
        {children}
      </Element>
    );
  },
);

const B2BAppSidebar = forwardRefPolymorphic<
  PolymorphicComponent<B2BAppSidebarProps, typeof defaultSidebarElement>
>(
  <E extends React.ElementType = typeof defaultSidebarElement>(
    {
      children,
      className,
      'aria-label': ariaLabel,
      as,
      ...rest
    }: B2BAppSidebarProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultSidebarElement;
    const elementRef = useRef<HTMLElement>(null);
    const setRefs = useMemo(
      () => mergeRefs<HTMLElement>(elementRef, ref as React.Ref<HTMLElement>),
      [ref],
    );
    const [hovered, setHovered] = useState(false);
    // The peek also stays open while focus is inside (see the :focus-within selector)
    const [focusWithin, setFocusWithin] = useState(false);
    // Keeps the peek open while a dialog opened from it is open, so focus can return to its trigger
    const [held, setHeld] = useState(false);
    const [peekDismissed, setPeekDismissed] = useState(false);

    // DOM events, not React's: React passes events from portals, such as a Modal,
    // up to the sidebar, while :hover and :focus-within in the CSS do not
    useEffect(() => {
      const element = elementRef.current;
      if (!element) return;
      const inDialog = (node: EventTarget | null) =>
        // window.Element, because Element is the rendered element type here
        node instanceof window.Element &&
        node.closest('dialog, [role="dialog"], [aria-modal="true"]') !== null;

      const enter = () => setHovered(true);
      const leave = () => setHovered(false);
      const focusIn = () => {
        setFocusWithin(true);
        setHeld(false);
      };
      const focusOut = (event: FocusEvent) => {
        if (element.contains(event.relatedTarget as Node)) return;
        setFocusWithin(false);
        if (inDialog(event.relatedTarget)) setHeld(true);
      };
      // Focus back anywhere but a dialog ends the hold
      const focusElsewhere = (event: FocusEvent) => {
        if (!element.contains(event.target as Node) && !inDialog(event.target))
          setHeld(false);
      };

      element.addEventListener('mouseenter', enter);
      element.addEventListener('mouseleave', leave);
      element.addEventListener('focusin', focusIn);
      element.addEventListener('focusout', focusOut);
      document.addEventListener('focusin', focusElsewhere);
      return () => {
        element.removeEventListener('mouseenter', enter);
        element.removeEventListener('mouseleave', leave);
        element.removeEventListener('focusin', focusIn);
        element.removeEventListener('focusout', focusOut);
        document.removeEventListener('focusin', focusElsewhere);
      };
    }, []);

    // Esc dismisses the peek until neither the pointer nor focus is in the sidebar
    useEffect(() => {
      if (!hovered && !focusWithin) setPeekDismissed(false);
    }, [hovered, focusWithin]);

    // Hover gives no focus, so Esc must be read on document to dismiss the peek (WCAG 1.4.13)
    useEffect(() => {
      if (!(hovered || focusWithin) || peekDismissed) return;
      const dismissOnEscape = (event: KeyboardEvent) => {
        // Skips an Escape that a component inside already handled, such as a
        // dropdown closing its list, as Drawer does
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        // Only the peek closes; a docked sidebar stays as it is
        if (
          document.documentElement.getAttribute('data-uniformen-sidebar') !==
          'collapsed'
        )
          return;
        setPeekDismissed(true);
        // The hidden panel would drop focus to <body>, so it goes to Uniformen's toggle
        if (focusWithin)
          document
            .querySelector<HTMLElement>('[data-uniformen-sidebar-toggle]')
            ?.focus();
      };
      document.addEventListener('keydown', dismissOnEscape);
      return () => document.removeEventListener('keydown', dismissOnEscape);
    }, [hovered, focusWithin, peekDismissed]);

    const labelledBy = (rest as { 'aria-labelledby'?: string })[
      'aria-labelledby'
    ];

    return (
      <Element
        ref={setRefs}
        className={classNames(
          'eds-layout-template-b2bapp__sidebar',
          {
            'eds-layout-template-b2bapp__sidebar--peek-held': held,
            'eds-layout-template-b2bapp__sidebar--peek-dismissed':
              peekDismissed,
          },
          className,
        )}
        aria-label={labelledBy ? ariaLabel : ariaLabel ?? 'Sidemeny'}
        {...rest}
      >
        <div className="eds-layout-template-b2bapp__sidebar-panel">
          <div className="eds-layout-template-b2bapp__sidebar-content">
            {children}
          </div>
        </div>
      </Element>
    );
  },
);

const B2BAppSidebarData = forwardRefPolymorphic<
  PolymorphicComponent<B2BAppSectionProps, typeof defaultSectionElement>
>(
  <E extends React.ElementType = typeof defaultSectionElement>(
    { children, className, as, ...rest }: B2BAppSectionProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultSectionElement;
    return (
      <Element
        ref={ref}
        className={classNames(
          'eds-layout-template-b2bapp__sidebar-data',
          className,
        )}
        {...rest}
      >
        {children}
      </Element>
    );
  },
);

const B2BAppSidebarFooter = forwardRefPolymorphic<
  PolymorphicComponent<B2BAppSectionProps, typeof defaultSectionElement>
>(
  <E extends React.ElementType = typeof defaultSectionElement>(
    { children, className, as, ...rest }: B2BAppSectionProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultSectionElement;
    return (
      <Element
        ref={ref}
        className={classNames(
          'eds-layout-template-b2bapp__sidebar-footer',
          className,
        )}
        {...rest}
      >
        {children}
      </Element>
    );
  },
);

// Exported from this file only, so the docs can generate its props. The
// displayName must follow the declaration directly for the props generator to read it
export const B2BAppMain = forwardRefPolymorphic<
  PolymorphicComponent<B2BAppMainProps, typeof defaultMainElement>
>(
  <E extends React.ElementType = typeof defaultMainElement>(
    { children, className, as, ...rest }: B2BAppMainProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultMainElement;
    return (
      <Element
        ref={ref}
        className={classNames('eds-layout-template-b2bapp__main', className)}
        {...rest}
      >
        {children}
      </Element>
    );
  },
);
B2BAppMain.displayName = 'Template.B2BApp.Main';

export type B2BAppSidebarComponent = typeof B2BAppSidebar & {
  Data: typeof B2BAppSidebarData;
  Footer: typeof B2BAppSidebarFooter;
};

export type B2BAppComponent = typeof B2BAppRoot & {
  Sidebar: B2BAppSidebarComponent;
  Main: typeof B2BAppMain;
};

// Exported from this file only, so the docs can generate its props. The
// displayName must follow the declaration directly for the props generator to read it
export const Sidebar: B2BAppSidebarComponent = Object.assign(B2BAppSidebar, {
  Data: B2BAppSidebarData,
  Footer: B2BAppSidebarFooter,
});
Sidebar.displayName = 'Template.B2BApp.Sidebar';

export const B2BApp: B2BAppComponent = Object.assign(B2BAppRoot, {
  Sidebar,
  Main: B2BAppMain,
});

B2BApp.displayName = 'Template.B2BApp';
B2BApp.Sidebar.Data.displayName = 'Template.B2BApp.Sidebar.Data';
B2BApp.Sidebar.Footer.displayName = 'Template.B2BApp.Sidebar.Footer';
