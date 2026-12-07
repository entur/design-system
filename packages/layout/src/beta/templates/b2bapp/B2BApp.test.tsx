import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describeComponentContract } from '../../../../../../tests/jest/componentContract';
import { Template } from '..';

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

test('Sidebar is standard by default and switches to contrast with the contrast prop', () => {
  const { rerender } = render(
    <Template.B2BApp.Sidebar data-testid="sidebar" />,
  );
  const sidebar = screen.getByTestId('sidebar');
  expect(sidebar).not.toHaveClass('eds-contrast');
  expect(sidebar).not.toHaveClass(
    'eds-layout-template-b2bapp__sidebar--contrast',
  );

  rerender(<Template.B2BApp.Sidebar data-testid="sidebar" contrast />);
  expect(sidebar).toHaveClass('eds-contrast');
  expect(sidebar).toHaveClass('eds-layout-template-b2bapp__sidebar--contrast');
});

test('Esc dismisses the hover peek until the pointer leaves the sidebar', async () => {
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
  render(<Template.B2BApp.Sidebar data-testid="sidebar" />);
  // keydown on document stands in for a key press with focus elsewhere on the page
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByTestId('sidebar')).not.toHaveClass(
    'eds-layout-template-b2bapp__sidebar--peek-dismissed',
  );
});
