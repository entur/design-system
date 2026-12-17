import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { describeComponentContract } from '../../../../../../tests/jest/componentContract';
import { Contrast } from '../../../Contrast';
import { Template } from '..';

expect.extend(toHaveNoViolations);

describeComponentContract('Template.B2BApp', {
  render: props => <Template.B2BApp data-testid="app" {...props} />,
  getElement: () => screen.getByTestId('app'),
  baseClassName: 'eds-layout-template-b2bapp',
  refElement: HTMLDivElement,
  as: 'section',
});

describeComponentContract('Template.B2BApp.Sidebar', {
  render: props => <Template.B2BApp.Sidebar data-testid="sidebar" {...props} />,
  getElement: () => screen.getByTestId('sidebar'),
  baseClassName: 'eds-layout-template-b2bapp__sidebar',
  refElement: HTMLElement,
  as: 'aside',
});

describeComponentContract('Template.B2BApp.Sidebar.Data', {
  render: props => (
    <Template.B2BApp.Sidebar.Data data-testid="data" {...props} />
  ),
  getElement: () => screen.getByTestId('data'),
  baseClassName: 'eds-layout-template-b2bapp__sidebar-data',
  refElement: HTMLDivElement,
  as: 'section',
});

describeComponentContract('Template.B2BApp.Sidebar.Footer', {
  render: props => (
    <Template.B2BApp.Sidebar.Footer data-testid="footer" {...props} />
  ),
  getElement: () => screen.getByTestId('footer'),
  baseClassName: 'eds-layout-template-b2bapp__sidebar-footer',
  refElement: HTMLDivElement,
  as: 'section',
});

describeComponentContract('Template.B2BApp.Main', {
  render: props => <Template.B2BApp.Main data-testid="main" {...props} />,
  getElement: () => screen.getByTestId('main'),
  baseClassName: 'eds-layout-template-b2bapp__main',
  refElement: HTMLElement,
  as: 'div',
});

test('renders a named navigation landmark and a main landmark', () => {
  render(
    <Template.B2BApp>
      <Template.B2BApp.Sidebar>
        <Template.B2BApp.Sidebar.Data>Datasett</Template.B2BApp.Sidebar.Data>
        <Template.B2BApp.Sidebar.Footer>
          Sted: Oslo S
        </Template.B2BApp.Sidebar.Footer>
      </Template.B2BApp.Sidebar>
      <Template.B2BApp.Main>Innhold</Template.B2BApp.Main>
    </Template.B2BApp>,
  );

  expect(
    screen.getByRole('navigation', { name: 'Sidemeny' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('main')).toHaveTextContent('Innhold');
});

test.each([
  ['standard', Template.B2BApp.Sidebar],
  [
    'contrast',
    (props: React.ComponentProps<typeof Template.B2BApp.Sidebar>) => (
      <Contrast as={Template.B2BApp.Sidebar} {...props} />
    ),
  ],
])('has no axe violations with a %s sidebar', async (_, Sidebar) => {
  const { container } = render(
    <Template.B2BApp>
      <Sidebar>
        <Template.B2BApp.Sidebar.Data>Datasett</Template.B2BApp.Sidebar.Data>
        <a href="/oversikt">Oversikt</a>
        <Template.B2BApp.Sidebar.Footer>
          Sted: Oslo S
        </Template.B2BApp.Sidebar.Footer>
      </Sidebar>
      <Template.B2BApp.Main>
        <h1>Innhold</h1>
      </Template.B2BApp.Main>
    </Template.B2BApp>,
  );

  expect(await axe(container)).toHaveNoViolations();
});

test('Sidebar takes a custom accessible name, and keeps aria-labelledby without a default label', () => {
  const { rerender } = render(
    <Template.B2BApp.Sidebar aria-label="Hovedmeny" />,
  );
  expect(
    screen.getByRole('navigation', { name: 'Hovedmeny' }),
  ).toBeInTheDocument();

  rerender(
    <>
      <h2 id="nav-title">Portalmeny</h2>
      <Template.B2BApp.Sidebar aria-labelledby="nav-title" />
    </>,
  );
  const nav = screen.getByRole('navigation', { name: 'Portalmeny' });
  expect(nav).not.toHaveAttribute('aria-label');
});

test('Sidebar is standard by default and takes contrast from Contrast', () => {
  const { rerender } = render(
    <Template.B2BApp.Sidebar data-testid="sidebar" />,
  );
  expect(screen.getByTestId('sidebar')).not.toHaveClass('eds-contrast');

  rerender(<Contrast as={Template.B2BApp.Sidebar} data-testid="sidebar" />);
  const sidebar = screen.getByTestId('sidebar');
  expect(sidebar).toHaveClass('eds-contrast');
  expect(sidebar).toHaveClass('eds-layout-template-b2bapp__sidebar');
  expect(sidebar.tagName).toBe('NAV');
});

const collapse = () =>
  document.documentElement.setAttribute('data-uniformen-sidebar', 'collapsed');

afterEach(() =>
  document.documentElement.removeAttribute('data-uniformen-sidebar'),
);

test('Esc dismisses the hover peek until the pointer leaves the sidebar', async () => {
  collapse();
  const user = userEvent.setup();
  const onMouseLeave = jest.fn();
  render(
    <Template.B2BApp.Sidebar
      data-testid="sidebar"
      onMouseLeave={onMouseLeave}
    />,
  );
  const sidebar = screen.getByTestId('sidebar');
  const dismissed = 'eds-layout-template-b2bapp__sidebar--peek-dismissed';

  await user.hover(sidebar);
  await user.keyboard('{Escape}');
  expect(sidebar).toHaveClass(dismissed);

  await user.unhover(sidebar);
  expect(sidebar).not.toHaveClass(dismissed);
  expect(onMouseLeave).toHaveBeenCalledTimes(1);
});

test('Esc does nothing while the sidebar is not hovered', () => {
  collapse();
  render(<Template.B2BApp.Sidebar data-testid="sidebar" />);
  // keydown on document stands in for a key press with focus elsewhere on the page
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByTestId('sidebar')).not.toHaveClass(
    'eds-layout-template-b2bapp__sidebar--peek-dismissed',
  );
});

test('Esc in the peek moves focus to the toggle in the top bar', async () => {
  collapse();
  const user = userEvent.setup();
  render(
    <>
      <button data-uniformen-sidebar-toggle="true">Sidemeny</button>
      <Template.B2BApp.Sidebar>
        <a href="#linjer">Linjer</a>
      </Template.B2BApp.Sidebar>
    </>,
  );

  act(() => screen.getByRole('link', { name: 'Linjer' }).focus());
  await user.keyboard('{Escape}');
  expect(screen.getByRole('button', { name: 'Sidemeny' })).toHaveFocus();
});

test('Esc leaves focus in a docked sidebar', async () => {
  const user = userEvent.setup();
  render(
    <>
      <button data-uniformen-sidebar-toggle="true">Sidemeny</button>
      <Template.B2BApp.Sidebar>
        <a href="#linjer">Linjer</a>
      </Template.B2BApp.Sidebar>
    </>,
  );

  const link = screen.getByRole('link', { name: 'Linjer' });
  act(() => link.focus());
  await user.keyboard('{Escape}');
  expect(link).toHaveFocus();
});

const dismissed = 'eds-layout-template-b2bapp__sidebar--peek-dismissed';
const held = 'eds-layout-template-b2bapp__sidebar--peek-held';

test('a dismissed peek resets when focus leaves the sidebar', async () => {
  collapse();
  const user = userEvent.setup();
  render(
    <>
      <Template.B2BApp.Sidebar data-testid="sidebar">
        <a href="#linjer">Linjer</a>
      </Template.B2BApp.Sidebar>
      <button>Utenfor</button>
    </>,
  );
  const sidebar = screen.getByTestId('sidebar');

  act(() => screen.getByRole('link', { name: 'Linjer' }).focus());
  await user.keyboard('{Escape}');
  expect(sidebar).toHaveClass(dismissed);

  act(() => screen.getByRole('button', { name: 'Utenfor' }).focus());
  expect(sidebar).not.toHaveClass(dismissed);
});

test('Esc that a component inside already handled leaves the peek open', async () => {
  collapse();
  const user = userEvent.setup();
  render(
    <Template.B2BApp.Sidebar data-testid="sidebar">
      <input
        aria-label="Søk"
        onKeyDown={event => {
          if (event.key === 'Escape') event.preventDefault();
        }}
      />
    </Template.B2BApp.Sidebar>,
  );

  await user.click(screen.getByRole('textbox', { name: 'Søk' }));
  await user.keyboard('{Escape}');
  expect(screen.getByTestId('sidebar')).not.toHaveClass(dismissed);
});

test('the peek is held open while a dialog opened from it has focus', () => {
  collapse();
  render(
    <>
      <Template.B2BApp.Sidebar data-testid="sidebar">
        <a href="#linjer">Linjer</a>
      </Template.B2BApp.Sidebar>
      <div role="dialog" aria-modal="true">
        <button>I dialogen</button>
      </div>
      <button>Utenfor</button>
    </>,
  );
  const sidebar = screen.getByTestId('sidebar');
  const link = screen.getByRole('link', { name: 'Linjer' });

  act(() => link.focus());
  act(() => screen.getByRole('button', { name: 'I dialogen' }).focus());
  expect(sidebar).toHaveClass(held);

  // Focus returns to the trigger when the dialog closes
  act(() => link.focus());
  expect(sidebar).not.toHaveClass(held);

  act(() => screen.getByRole('button', { name: 'I dialogen' }).focus());
  act(() => screen.getByRole('button', { name: 'Utenfor' }).focus());
  expect(sidebar).not.toHaveClass(held);
});

test('Sidebar passes mouse and focus handlers through', async () => {
  const user = userEvent.setup();
  const onMouseEnter = jest.fn();
  const onFocus = jest.fn();
  const onBlur = jest.fn();
  render(
    <>
      <Template.B2BApp.Sidebar
        data-testid="sidebar"
        onMouseEnter={onMouseEnter}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <a href="#linjer">Linjer</a>
      </Template.B2BApp.Sidebar>
      <button>Utenfor</button>
    </>,
  );

  await user.hover(screen.getByTestId('sidebar'));
  act(() => screen.getByRole('link', { name: 'Linjer' }).focus());
  act(() => screen.getByRole('button', { name: 'Utenfor' }).focus());
  expect(onMouseEnter).toHaveBeenCalledTimes(1);
  expect(onFocus).toHaveBeenCalledTimes(1);
  expect(onBlur).toHaveBeenCalledTimes(1);
});

test('Sidebar forwards its ref', () => {
  const ref = React.createRef<HTMLElement>();
  render(<Template.B2BApp.Sidebar ref={ref} data-testid="sidebar" />);
  expect(ref.current).toBe(screen.getByTestId('sidebar'));
});
