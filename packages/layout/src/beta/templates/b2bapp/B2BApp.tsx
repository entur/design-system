import React, { useEffect, useState } from 'react';
import {
  type PolymorphicComponentProps,
  forwardRefPolymorphic,
} from '@entur/utils';
import classNames from 'classnames';
import './B2BApp.scss';

type B2BAppOwnProps = {
  className?: string;
  style?: React.CSSProperties;
  /** `Template.B2BApp.Sidebar` (optional) and `Template.B2BApp.Main` */
  children?: React.ReactNode;
};

type B2BAppSidebarOwnProps = {
  /** Dark blue background. Use the same colour variant as the Uniformen top bar.
   * @default false
   */
  contrast?: boolean;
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
      contrast = false,
      'aria-label': ariaLabel,
      as,
      onMouseEnter,
      onMouseLeave,
      ...rest
    }: B2BAppSidebarProps<E>,
    ref?: React.Ref<Element>,
  ) => {
    const Element: React.ElementType = as || defaultSidebarElement;
    const [hovered, setHovered] = useState(false);
    const [peekDismissed, setPeekDismissed] = useState(false);

    // Hover gives no focus, so Esc must be read on document to dismiss the peek (WCAG 1.4.13)
    useEffect(() => {
      if (!hovered || peekDismissed) return;
      const dismissOnEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setPeekDismissed(true);
      };
      document.addEventListener('keydown', dismissOnEscape);
      return () => document.removeEventListener('keydown', dismissOnEscape);
    }, [hovered, peekDismissed]);

    const labelledBy = (rest as { 'aria-labelledby'?: string })[
      'aria-labelledby'
    ];

    return (
      <Element
        ref={ref}
        className={classNames(
          'eds-layout-template-b2bapp__sidebar',
          {
            'eds-contrast': contrast,
            'eds-layout-template-b2bapp__sidebar--contrast': contrast,
            'eds-layout-template-b2bapp__sidebar--peek-dismissed':
              peekDismissed,
          },
          className,
        )}
        aria-label={labelledBy ? ariaLabel : ariaLabel ?? 'Sidemeny'}
        onMouseEnter={(event: React.MouseEvent<HTMLElement>) => {
          setHovered(true);
          onMouseEnter?.(event);
        }}
        onMouseLeave={(event: React.MouseEvent<HTMLElement>) => {
          setHovered(false);
          setPeekDismissed(false);
          onMouseLeave?.(event);
        }}
        {...rest}
      >
        <div className="eds-layout-template-b2bapp__sidebar-panel">
          {children}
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

const B2BAppMain = forwardRefPolymorphic<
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

export type B2BAppSidebarComponent = typeof B2BAppSidebar & {
  Data: typeof B2BAppSidebarData;
  Footer: typeof B2BAppSidebarFooter;
};

export type B2BAppComponent = typeof B2BAppRoot & {
  Sidebar: B2BAppSidebarComponent;
  Main: typeof B2BAppMain;
};

const Sidebar: B2BAppSidebarComponent = Object.assign(B2BAppSidebar, {
  Data: B2BAppSidebarData,
  Footer: B2BAppSidebarFooter,
});

export const B2BApp: B2BAppComponent = Object.assign(B2BAppRoot, {
  Sidebar,
  Main: B2BAppMain,
});

B2BApp.displayName = 'Template.B2BApp';
B2BApp.Sidebar.displayName = 'Template.B2BApp.Sidebar';
B2BApp.Sidebar.Data.displayName = 'Template.B2BApp.Sidebar.Data';
B2BApp.Sidebar.Footer.displayName = 'Template.B2BApp.Sidebar.Footer';
B2BApp.Main.displayName = 'Template.B2BApp.Main';
