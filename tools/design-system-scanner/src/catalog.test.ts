import { buildEnumPropIndex } from './catalog';
import { symbolKey } from './analyzers/packageAnalyzer';
import type { DesignSystemCatalog } from './types';

const catalog = {
  packages: [
    {
      packageName: '@entur/typography',
      symbols: [{ symbolName: 'Link', enumProps: ['size'] }],
    },
    {
      packageName: '@entur/typography',
      deepImportPath: '/legacy',
      symbols: [
        { symbolName: 'Heading1', enumProps: ['margin'] },
        { symbolName: 'Link', enumProps: ['external', 'margin'] },
      ],
    },
  ],
} as unknown as DesignSystemCatalog;

describe('buildEnumPropIndex', () => {
  const index = buildEnumPropIndex(catalog);

  it('keeps enum props for old components imported from the package root', () => {
    expect(
      index.get(symbolKey('@entur/typography', undefined, 'Heading1')),
    ).toEqual(new Set(['margin']));
  });

  it('merges old and new enum props for names in both generations', () => {
    expect(
      index.get(symbolKey('@entur/typography', undefined, 'Link')),
    ).toEqual(new Set(['size', 'external', 'margin']));
  });

  it('keeps the /legacy entry as its own key', () => {
    expect(
      index.get(symbolKey('@entur/typography', '/legacy', 'Link')),
    ).toEqual(new Set(['external', 'margin']));
  });
});
