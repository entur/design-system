import React, { useEffect, useState } from 'react';
import { IconButton } from '@entur/button';
import { MenuIcon } from '@entur/icons';
import { Contrast } from '@entur/layout';
import { Paragraph } from '@entur/typography';
import classNames from 'classnames';
import './UniformenPlaceholder.scss';

type UniformenPlaceholderProps = {
  /** Contrast variant of the bar */
  contrast?: boolean;
};

/** Stand-in for Uniformen's top bar in Template.B2BApp examples. Its toggle sets the same attribute as Uniformen. */
export const UniformenPlaceholder: React.FC<UniformenPlaceholderProps> = ({
  contrast = false,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute(
      'data-uniformen-sidebar',
      collapsed ? 'collapsed' : 'expanded',
    );
    return () => root.removeAttribute('data-uniformen-sidebar');
  }, [collapsed]);

  const Element = contrast ? Contrast : 'div';
  return (
    <Element
      className={classNames('uniformen-placeholder', {
        'uniformen-placeholder--contrast': contrast,
      })}
    >
      <IconButton
        data-uniformen-sidebar-toggle
        aria-label={collapsed ? 'Vis sidemeny' : 'Skjul sidemeny'}
        aria-expanded={!collapsed}
        onClick={() => setCollapsed(!collapsed)}
      >
        <MenuIcon />
      </IconButton>
      <Paragraph margin="none">Topbar / Uniformen</Paragraph>
    </Element>
  );
};
