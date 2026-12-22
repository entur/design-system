import {
  buildColorTokenSummary,
  buildTypographySummary,
  majorsOfRange,
  typographyMajor,
} from './rollups';
import type {
  ColorTokenFinding,
  ComponentUsage,
  CssOverrideFinding,
  HardcodedColorFinding,
  ImportUsage,
  PackageUsage,
} from './types';

function pkg(overrides: Partial<PackageUsage> = {}): PackageUsage {
  return {
    name: '@entur/typography',
    version: '^3.0.4',
    isDev: false,
    isImported: true,
    filesImportingCount: 1,
    symbolCountUsed: 1,
    ...overrides,
  };
}

function component(overrides: Partial<ComponentUsage> = {}): ComponentUsage {
  return {
    packageName: '@entur/typography',
    componentName: 'Heading',
    instanceCount: 1,
    props: {},
    propsSpreadCount: 0,
    files: ['App.tsx'],
    importStyle: 'named',
    isAliased: false,
    ...overrides,
  };
}

function override(
  overrides: Partial<CssOverrideFinding> = {},
): CssOverrideFinding {
  return {
    selector: '.eds-heading',
    filePath: 'src/app.scss',
    lineNumber: 1,
    fileExtension: '.scss',
    packageName: '@entur/typography',
    baseClass: 'eds-heading',
    classGeneration: 'beta',
    source: 'stylesheet',
    ...overrides,
  };
}

describe('buildTypographySummary', () => {
  it('reports no adoption for a repo without the package', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [],
      componentUsage: [],
      cssOverrides: [],
    });

    expect(summary.hasPackage).toBe(false);
    expect(summary.usesNewTypography).toBe(false);
    expect(summary.usesLegacyTypography).toBe(false);
    expect(summary.newShare).toBeNull();
  });

  it('counts Heading and Text as the new typography without a subpath', () => {
    // The metric has to survive the new typography being promoted out of
    // beta, when both generations are imported from the package root
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({ componentName: 'Heading', instanceCount: 2 }),
        component({ componentName: 'Text', instanceCount: 5 }),
        component({ componentName: 'Paragraph', instanceCount: 3 }),
      ],
      cssOverrides: [],
    });

    expect(summary.usesNewTypography).toBe(true);
    expect(summary.usesLegacyTypography).toBe(true);
    expect(summary.newInstanceCount).toBe(7);
    expect(summary.legacyInstanceCount).toBe(3);
    expect(summary.newShare).toBe(0.7);
  });

  it('keeps components shared by both generations out of the share', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({ componentName: 'Heading', instanceCount: 1 }),
        component({ componentName: 'Link', instanceCount: 40 }),
        component({ componentName: 'ListItem', instanceCount: 20 }),
        component({ componentName: 'BlockquoteFooter', instanceCount: 2 }),
      ],
      cssOverrides: [],
    });

    expect(summary.newInstanceCount).toBe(1);
    expect(summary.legacyInstanceCount).toBe(0);
    expect(summary.sharedInstanceCount).toBe(62);
    expect(summary.newShare).toBe(1);
  });

  it('classifies a shared component the same way on both sides of the release', () => {
    // The subpath could tell these apart today, but only until the new
    // typography leaves beta — using it would make the same component count as
    // new before the release and as shared after
    const fraBeta = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({
          componentName: 'Link',
          instanceCount: 4,
          deepImportPath: '/beta',
        }),
      ],
      cssOverrides: [],
    });
    const fraRot = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [component({ componentName: 'Link', instanceCount: 4 })],
      cssOverrides: [],
    });

    // Only the KR fields; the generation fields use the subpath on purpose
    const krFields = (summary: typeof fraBeta) => ({
      usesNewTypography: summary.usesNewTypography,
      usesLegacyTypography: summary.usesLegacyTypography,
      newInstanceCount: summary.newInstanceCount,
      legacyInstanceCount: summary.legacyInstanceCount,
      sharedInstanceCount: summary.sharedInstanceCount,
      newShare: summary.newShare,
    });
    expect(krFields(fraBeta)).toEqual(krFields(fraRot));
    expect(fraBeta.usesNewTypography).toBe(false);
    expect(fraBeta.sharedInstanceCount).toBe(4);
  });

  it('counts beta instances as the new typography', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({ instanceCount: 3, deepImportPath: '/beta' }),
        component({
          componentName: 'Text',
          instanceCount: 1,
          deepImportPath: '/beta',
        }),
      ],
      cssOverrides: [],
    });

    expect(summary.usesNewTypography).toBe(true);
    expect(summary.usesLegacyTypography).toBe(false);
    expect(summary.newInstanceCount).toBe(4);
    expect(summary.newShare).toBe(1);
  });

  it('reports the share of instances for a partially migrated repo', () => {
    // A repo that uses both generations shows as adopting; the share is what
    // makes the remaining migration visible
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({ instanceCount: 3, deepImportPath: '/beta' }),
        component({ componentName: 'Heading1', instanceCount: 9 }),
      ],
      cssOverrides: [],
    });

    expect(summary.usesNewTypography).toBe(true);
    expect(summary.usesLegacyTypography).toBe(true);
    expect(summary.newInstanceCount).toBe(3);
    expect(summary.legacyInstanceCount).toBe(9);
    expect(summary.newShare).toBe(0.25);
  });

  it('separates the package being a devDependency from being used', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ isDev: true })],
      componentUsage: [component({ deepImportPath: '/beta' })],
      cssOverrides: [],
    });

    expect(summary.usesNewTypography).toBe(true);
    expect(summary.isDevDependency).toBe(true);
  });

  it('counts class overrides per generation and ignores other packages', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [],
      cssOverrides: [
        override({ classGeneration: 'beta' }),
        override({ classGeneration: 'legacy', selector: '.eds-h1' }),
        override({ classGeneration: 'legacy', selector: '.eds-paragraph' }),
        override({
          packageName: '@entur/button',
          selector: '.eds-primary-button',
          classGeneration: 'legacy',
        }),
      ],
    });

    expect(summary.classOverrideCount).toBe(3);
    expect(summary.classOverrideBetaCount).toBe(1);
    expect(summary.classOverrideLegacyCount).toBe(2);
  });

  it('counts an override the generations share as its own bucket', () => {
    // .eds-contrast ships in both generations, so the class name cannot say
    // which one is being overridden. Counting it as neither would leave
    // classOverrideCount larger than the two buckets with nothing to explain it
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [],
      cssOverrides: [
        override({ classGeneration: 'legacy', selector: '.eds-h1' }),
        override({ classGeneration: 'unknown', selector: '.eds-contrast' }),
      ],
    });

    expect(summary.classOverrideUnknownCount).toBe(1);
    expect(
      summary.classOverrideLegacyCount +
        summary.classOverrideBetaCount +
        summary.classOverrideUnknownCount,
    ).toBe(summary.classOverrideCount);
  });

  it('ignores components from other packages', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg()],
      componentUsage: [
        component({
          packageName: '@entur/button',
          componentName: 'PrimaryButton',
        }),
      ],
      cssOverrides: [],
    });

    expect(summary.newInstanceCount).toBe(0);
    expect(summary.legacyInstanceCount).toBe(0);
  });
});

describe('buildColorTokenSummary', () => {
  const tokens: ColorTokenFinding[] = [
    {
      tokenName: 'fill-background-tint-light',
      tokenLayer: 'semantic',
      tokenGeneration: 'new',
      occurrenceCount: 7,
      fileCount: 2,
      sources: ['stylesheet'],
    },
    {
      tokenName: 'colors-blues-blue50',
      tokenLayer: 'legacy',
      tokenGeneration: 'legacy',
      occurrenceCount: 3,
      fileCount: 1,
      sources: ['js-token-object'],
    },
  ];

  const hardcoded: HardcodedColorFinding[] = [
    {
      value: '#181c56',
      colorFormat: 'hex',
      occurrenceCount: 4,
      fileCount: 2,
      matchesTokenName: 'basecolors-frame-contrast',
      matchesTokenLayer: 'base',
      sources: ['stylesheet'],
    },
    {
      value: '#abcdef',
      colorFormat: 'hex',
      occurrenceCount: 2,
      fileCount: 1,
      sources: ['stylesheet'],
    },
  ];

  it('splits occurrences by token generation', () => {
    const summary = buildColorTokenSummary({
      analysisComplete: true,
      styleFilesScanned: 5,
      colorTokenUsage: tokens,
      hardcodedColors: hardcoded,
    });

    expect(summary.usageCount).toBe(10);
    expect(summary.newTokenCount).toBe(7);
    expect(summary.legacyTokenCount).toBe(3);
    expect(summary.distinctTokenCount).toBe(2);
  });

  it('counts hardcoded colours that already exist as a token', () => {
    const summary = buildColorTokenSummary({
      analysisComplete: true,
      styleFilesScanned: 5,
      colorTokenUsage: tokens,
      hardcodedColors: hardcoded,
    });

    expect(summary.hardcodedColorCount).toBe(6);
    expect(summary.hardcodedMatchingTokenCount).toBe(4);
  });

  it('marks the analysis incomplete when it could not run', () => {
    const summary = buildColorTokenSummary({
      analysisComplete: false,
      styleFilesScanned: 0,
      colorTokenUsage: [],
      hardcodedColors: [],
    });

    expect(summary.analysisComplete).toBe(false);
    expect(summary.usageCount).toBe(0);
  });
});

function importOf(overrides: Partial<ImportUsage> = {}): ImportUsage {
  return {
    packageName: '@entur/typography',
    symbolName: 'Heading1',
    symbolType: 'component',
    importStyle: 'named',
    isAliased: false,
    referenceCount: 1,
    filesUsedIn: 1,
    ...overrides,
  };
}

describe('majorsOfRange', () => {
  it.each([
    ['^3.0.4', [3]],
    ['~4.0.0', [4]],
    ['4.0.0', [4]],
    ['v4.1.0', [4]],
    ['4.0.0-next.2', [4]],
    ['^3.0.0 || ^4.0.0', [3, 4]],
  ])('reads %s', (range, majors) => {
    expect(majorsOfRange(range)).toEqual(majors);
  });

  it.each([
    'workspace:*',
    'catalog:',
    '*',
    'latest',
    'next',
    '<4.0.0',
    'github:entur/x',
    '>=3.2.0',
    '>=3.2.0 <5.0.0',
    '3.2.0 - 4.0.0',
  ])('gives up on %s', range => {
    expect(majorsOfRange(range)).toBeNull();
  });
});

describe('typographyMajor', () => {
  it('prefers agreement between the range and the lockfile', () => {
    expect(
      typographyMajor(pkg({ version: '^4.0.0', resolvedVersion: '4.0.0' })),
    ).toBe(4);
  });

  it('is unknown when the workspaces declare different majors', () => {
    expect(
      typographyMajor(
        pkg({ version: '^3.3.0', declaredVersions: ['^3.3.0', '^4.0.0'] }),
      ),
    ).toBeNull();
  });

  it('is unknown when the range allows two majors', () => {
    expect(typographyMajor(pkg({ version: '^3.0.0 || ^4.0.0' }))).toBeNull();
  });
});

describe('buildTypographySummary: generation by import path and version', () => {
  it('counts shared names from the 3.x main entry as old', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^3.3.0' })],
      componentUsage: [
        component({ componentName: 'Link', instanceCount: 2 }),
        component({ componentName: 'Label', instanceCount: 1 }),
      ],
      cssOverrides: [],
    });

    expect(summary.majorVersion).toBe(3);
    expect(summary.oldInstanceCount).toBe(3);
    expect(summary.currentInstanceCount).toBe(0);
    expect(summary.usesOld).toBe(true);
  });

  it('counts shared names from the 4.x main entry and /beta as current', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [
        component({ componentName: 'Link', instanceCount: 2 }),
        component({
          componentName: 'Label',
          instanceCount: 1,
          deepImportPath: '/beta',
        }),
        component({ componentName: 'Heading', instanceCount: 5 }),
      ],
      cssOverrides: [],
    });

    expect(summary.currentInstanceCount).toBe(8);
    expect(summary.betaEntryInstanceCount).toBe(1);
    expect(summary.usesOld).toBe(false);
  });

  it('counts everything from /legacy as old', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [
        component({
          componentName: 'Link',
          instanceCount: 2,
          deepImportPath: '/legacy',
        }),
        component({
          componentName: 'Heading1',
          instanceCount: 3,
          deepImportPath: '/legacy',
        }),
      ],
      cssOverrides: [],
    });

    expect(summary.oldInstanceCount).toBe(5);
    expect(summary.legacyEntryInstanceCount).toBe(5);
    expect(summary.usesOld).toBe(true);
  });

  it('counts names only the old typography has as old, whatever the version', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [
        component({ componentName: 'Heading1', instanceCount: 1 }),
        component({ componentName: 'Blockquote', instanceCount: 1 }),
      ],
      cssOverrides: [],
    });

    expect(summary.oldInstanceCount).toBe(2);
  });

  it('leaves shared names from the main entry unknown when the major is unknown', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [
        pkg({ version: '^3.3.0', declaredVersions: ['^3.3.0', '^4.0.0'] }),
      ],
      componentUsage: [
        component({ componentName: 'Link', instanceCount: 2 }),
        component({ componentName: 'Paragraph', instanceCount: 1 }),
      ],
      cssOverrides: [],
    });

    expect(summary.majorVersion).toBeNull();
    expect(summary.generationUnknownInstanceCount).toBe(2);
    expect(summary.oldInstanceCount).toBe(1);
  });

  it('flags old usage that never renders as JSX', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [],
      cssOverrides: [],
      importUsage: [
        importOf({ symbolName: 'Heading2', deepImportPath: '/legacy' }),
      ],
    });

    expect(summary.oldInstanceCount).toBe(0);
    expect(summary.usesOld).toBe(true);
  });

  it('counts a namespace import from the 3.x main entry as old', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^3.3.0' })],
      componentUsage: [],
      cssOverrides: [],
      importUsage: [
        importOf({
          symbolName: '*',
          importStyle: 'namespace',
          symbolType: 'unknown',
        }),
      ],
    });

    expect(summary.usesOld).toBe(true);
  });

  it('does not count a namespace import from the 4.x main entry as old', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [],
      cssOverrides: [],
      importUsage: [
        importOf({
          symbolName: '*',
          importStyle: 'namespace',
          symbolType: 'unknown',
        }),
      ],
    });

    expect(summary.usesOld).toBe(false);
  });

  it('flags imports whose generation is unknown', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [
        pkg({ version: '^3.3.0', declaredVersions: ['^3.3.0', '^4.0.0'] }),
      ],
      componentUsage: [],
      cssOverrides: [],
      importUsage: [importOf({ symbolName: 'Link' })],
    });

    expect(summary.usesOld).toBe(false);
    expect(summary.importsUnknownGeneration).toBe(true);
  });

  it('ignores imports of types and helpers', () => {
    const summary = buildTypographySummary({
      designSystemPackages: [pkg({ version: '^3.3.0' })],
      componentUsage: [],
      cssOverrides: [],
      importUsage: [
        importOf({
          symbolName: 'TypographyTextVariant',
          symbolType: 'unknown',
        }),
      ],
    });

    expect(summary.usesOld).toBe(false);
  });

  it('leaves the existing fields unchanged', () => {
    const input = {
      designSystemPackages: [pkg({ version: '^4.0.0' })],
      componentUsage: [
        component({ componentName: 'Label', instanceCount: 2 }),
        component({ componentName: 'Link', instanceCount: 3 }),
        component({ componentName: 'Heading', instanceCount: 5 }),
      ],
      cssOverrides: [],
    };
    const summary = buildTypographySummary(input);

    expect(summary.legacyInstanceCount).toBe(2);
    expect(summary.sharedInstanceCount).toBe(3);
    expect(summary.newInstanceCount).toBe(5);
    expect(summary.newShare).toBe(5 / 7);
  });
});
