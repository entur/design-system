import * as main from '..';
import * as legacy from '.';

test('legacy re-exports every component from the main entry', () => {
  const components = Object.keys(main).filter(name => /^[A-Z]/.test(name));
  expect(Object.keys(legacy).sort()).toEqual(components.sort());
  for (const name of components) {
    expect(legacy[name as keyof typeof legacy]).toBe(
      main[name as keyof typeof main],
    );
  }
});
