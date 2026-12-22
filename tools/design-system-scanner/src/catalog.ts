import * as fs from 'fs';
import * as path from 'path';
import { symbolKey } from './analyzers/packageAnalyzer';
import type { DesignSystemCatalog } from './types';

/** The catalog.json shipped next to the scanner (same path from src/ and dist/). */
export const DEFAULT_CATALOG_PATH = path.resolve(
  __dirname,
  '..',
  'catalog.json',
);

/** Read a catalog, or null when the file is missing or unreadable. */
export function loadCatalog(
  catalogPath: string = DEFAULT_CATALOG_PATH,
): DesignSystemCatalog | null {
  try {
    return JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
  } catch {
    return null;
  }
}

/** symbolKey(package, subpath, component) → enum-like prop names. */
export type EnumPropIndex = Map<string, Set<string>>;

export function buildEnumPropIndex(
  catalog: DesignSystemCatalog | null,
): EnumPropIndex {
  const index: EnumPropIndex = new Map();
  const add = (key: string, props: string[]) => {
    const existing = index.get(key) ?? new Set<string>();
    props.forEach(prop => existing.add(prop));
    index.set(key, existing);
  };
  for (const pkg of catalog?.packages ?? []) {
    for (const symbol of pkg.symbols) {
      if (!symbol.enumProps?.length) continue;
      add(
        symbolKey(pkg.packageName, pkg.deepImportPath, symbol.symbolName),
        symbol.enumProps,
      );
      // Repos on the previous major still import these from the package root
      if (pkg.deepImportPath === '/legacy') {
        add(
          symbolKey(pkg.packageName, undefined, symbol.symbolName),
          symbol.enumProps,
        );
      }
    }
  }
  return index;
}
