# Upgrade only: move the old components to `@entur/typography/legacy`

From `@entur/typography` 3.3, the old components (`Heading1`–`Heading6`, `Paragraph`, `Label`, `Link`, the lists …) are also exported from `@entur/typography/legacy`. In 4.0 the main entry `@entur/typography` exports only the new typography, so code that still imports the old components from the main entry breaks, or quietly gets the new `Label`, `Link` and lists, which look different.

This mode moves every import of the old components to `/legacy`. The old components themselves don't change. The package upgrade in step 3 can still change code that uses beta components, so step 1 checks for that first.

Set `SRC` and `CODE` as in step 1 of [SKILL.md](../SKILL.md).

## 1. Check the starting point

Read the installed versions of the `@entur/*` packages in the lockfile, and list the files that import from the main entry, and the files that use beta components:

```bash
grep -rlE "['\"]@entur/typography['\"]" "${CODE[@]}" "${SRC[@]}"
grep -rlE "@entur/(typography|layout)/beta['\"]" "${CODE[@]}" "${SRC[@]}"
```

- **`@entur/typography` below 3.3:** `/legacy` doesn't exist yet. Step 3 upgrades it.
- **3.x:** everything imported from the main entry is an old component. Move all of it.
- **4.0 or later:** the main entry is the new typography, so only some files from the first grep hold old components. Sort them:

  - **Old:** the file uses a name that exists only in the old typography. This lists them:

    ```bash
    OLD='Heading[1-6]|Paragraph|LeadParagraph|SubParagraph|SmallText|SubLabel|EmphasizedText|StrongText|CodeText|PreformattedText|Blockquote|BlockquoteFooter'
    grep -rlE --null "['\"]@entur/typography['\"]" "${CODE[@]}" "${SRC[@]}" | xargs -0 -r grep -lwE "$OLD"
    ```

  - **New:** the other files. `Label`, `Link`, `ListItem`, `UnorderedList` and `NumberedList` exist in both generations. In these files they are new, unless they have `margin` or `external`, or the type check fails on them. Leave the files alone, and list those exceptions for step 4.
  - **Both:** an old file that also imports `Heading`, `Text`, `TextContainer` or a new shared name. Check the whole import, which can span several lines. Step 4 splits it by hand.

- **The second grep finds files:** the project already uses the new typography from `/beta`, or `Flex` and `Grid` from `@entur/layout/beta`. Beta components can change in a minor version, and the upgrade in step 3 can rename their spacing values and remove their margins, which still type-checks but looks different. Read the "Features (beta)" and "Bug Fixes (beta)" sections between the installed and the new version in `CHANGELOG.md` of `@entur/typography` and `@entur/layout`. It ships in the package, so after step 3 it is in `node_modules/@entur/<package>/CHANGELOG.md`. If anything there applies, tell the user, and run steps 3–5 of [SKILL.md](../SKILL.md) on that code after step 3 here.

**Done when:** the user knows whether the upgrade touches beta code, and which files need a hand fix on 4.x.

## 2. Check the tools

`/legacy` is a subpath in `package.json` `exports`, so the project's tools must read `exports`.

**TypeScript:** `moduleResolution` must be `bundler`, `node16` or `nodenext`. With `node` (or `node10`), TypeScript can't find the types for `@entur/typography/legacy`. The setting can be inherited through `extends` or left to its default, so read the resolved value for every `tsconfig`, with the project's own TypeScript. Run it from the folder where TypeScript is installed, the root in most monorepos. `npx` can run a cached copy instead.

```bash
TSC="$PWD/node_modules/.bin/tsc"
find . -name 'tsconfig*.json' -not -path '*/node_modules/*' -exec sh -c 'echo "$1: $("$0" --showConfig --project "$1" | grep -iE "\"(moduleResolution|module)\"" | tr -d " \n")"' "$TSC" {} \;
```

`bundler` fits projects built with Vite, webpack, Next.js or similar, and needs `module` set to `es2015` or later (such as `esnext`) or `preserve`. Changing either can surface other errors, so tell the user and ask before you change it.

**Jest:** 28 or newer. Jest 27 and older fail with `Cannot find module '@entur/typography/legacy'`. Vitest works. Read the installed version in every package that runs tests, not the range in `package.json`:

```bash
find . -name package.json -not -path '*/node_modules/*' -exec grep -lE '"(jest|vitest|react-scripts)"' {} +
node -p "require('jest/package.json').version"
node -p "require('react-scripts/package.json').version"
```

Run the last two in each folder the first one finds. They read the installed copy, and fail when the package isn't installed there. Don't use `npx jest --version`: it prints npm's version, or a cached Jest the project doesn't have. `react-scripts` (Create React App) bundles its own Jest, version 27 in `react-scripts` 5, which can't read `exports`. Tell the user if Jest must be upgraded, since that is a separate piece of work.

**CSS layers:** 4.x puts the typography CSS in a cascade layer named `eds`, where 3.x used `core` and `components`. This only matters when the target is 4.x. Look for layer order lines:

```bash
grep -rnE "@layer[^;{]*[,;]|layer\((core|components)[.)]|@entur/utils/styles/layers" --include='*.css' --include='*.scss' --include='*.less' --exclude-dir={node_modules,dist,build,.next,.output,coverage} .
```

- **An order line that names `core` or `components` but not `eds`:** add `eds` to it, after the resets and base styles and before the components and utilities, for example `@layer theme, core, eds, components, utilities, app;`. Without it, the browser puts `eds` above every layer, and the typography reset beats the app's layered CSS, Tailwind utilities included. Nothing fails, so don't skip this.
- **`@entur/utils/styles/layers`:** it is deprecated. Its order already has `eds`, but replace it with the app's own order line.
- **Imports with `layer(core.…)` or `layer(components.…)`:** the old names mean nothing to the 4.x typography. Keep them if the app uses them for its own CSS, and make sure the order line names both `eds` and every layer those imports use. A layer missing from the order line is added after the last one, above `eds` and `utilities`. For example, `@layer base, theme, utilities;` with Tailwind's preflight imported into `layer(core.reset)` becomes `@layer core, eds, base, theme, utilities;`. Without `core` there, preflight beats both the typography and the utilities: headings lose their size, lists their bullets and links their colour.
- **A host or a micro frontend** (module federation, single-spa, scripts or styles loaded from other apps): 3.x and 4.x CSS on the same page break each other's components, depending on which loads first. Ask the user whether every app on the page moves to 4.x together. If not, the host must declare `@layer core, eds, components;` as its first CSS statement until they do.

**Done when:** both tools read `exports`, the layer order names `eds` and every layer the app's imports use (or the target is 3.x), or the user knows what must change first.

## 3. Upgrade the packages

Upgrade `@entur/typography` to 3.3 or later. Upgrade every other `@entur/*` package in the project in the same command, to the latest version within its current major (on 0.x, within its current minor, since a 0.x minor can break). In a monorepo, update every `package.json` that lists them, also where versions are pinned exactly. The other packages depend on `@entur/typography`, so mixing versions can install two copies.

Stop and ask the user if a package other than `@entur/typography` would need a new major to work with it. In particular, if the project is not on React 18 yet, the `migrate-react-18` skill comes first.

**On 4.x, check libraries outside `@entur/*`.** An internal library that lists `@entur/typography` as a peer dependency and imports old components from the main entry breaks on 4.x: the build fails on `Heading1` or `Paragraph`, and `Label`, `Link` and the lists quietly become the new ones. A peer range such as `>=1.5.0` gives no warning, and Yarn and pnpm only warn on `^3`. List the installed libraries that import the main entry:

```bash
grep -rlE "(from ?|require\()['\"]@entur/typography['\"]" node_modules --include='*.js' --include='*.mjs' --include='*.cjs' 2>/dev/null | grep -v "node_modules/@entur/" | sort -u
```

Each hit that also uses an old name (the `OLD` list from step 1, or `Label`, `Link` and the lists in a library built for 3.x) needs a newer version of the library that imports `@entur/typography/legacy`. If there is none, stop and tell the user: the project stays on 3.3 until the library is released. With Yarn Plug'n'Play there is no `node_modules`, so read the libraries' versions and changelogs instead.

**Done when:** the packages are upgraded and the project installs.

## 4. Rewrite the imports

Rewrite every import from the exact path `@entur/typography` to `@entur/typography/legacy`. The command covers the forms a search on `from` misses:

| Form                                     | Example                                              |
| ---------------------------------------- | ---------------------------------------------------- |
| Named, type and namespace imports        | `import type { LinkProps } from '@entur/typography'` |
| Re-exports                               | `export { Paragraph } from '@entur/typography'`      |
| `require` and dynamic `import()`         | `const { Label } = require('@entur/typography')`     |
| Test mocks                               | `jest.mock('@entur/typography', …)`, `vi.mock(…)`    |
| `jest.requireActual` / `vi.importActual` | `jest.requireActual('@entur/typography')`            |
| Module declarations in `.d.ts` shims     | `declare module '@entur/typography'`                 |

It runs on code files only, including `.mdx`. `package.json` and lockfiles contain `"@entur/typography"` as a dependency name and must not change. On 4.x, run it only on the old files from step 1 (replace the first `grep` with the command there), never on the whole project, since that would move new components to `/legacy`:

```bash
grep -rlE --null "['\"]@entur/typography['\"]" "${CODE[@]}" "${SRC[@]}" \
  | xargs -0 -r perl -pi -e "s#(['\"])\@entur/typography\1#\1\@entur/typography/legacy\1#g"
```

Then run the project's import sorting on the changed files: `biome check --write`, `eslint --fix` or the formatter the project uses. `/legacy` sorts after `/beta`, so files that import both can fail lint after the rewrite.

**On 4.x,** go through the files step 1 sorted as "both" afterwards. Move `Heading`, `Text`, `TextContainer` and the new `Label`, `Link` and lists back to an import from `@entur/typography`, and keep the old ones in the `/legacy` import. The type check catches `Heading`, `Text` and `TextContainer`, but not the shared names. Then move the exceptions step 1 listed in "new" files to `/legacy`.

Then find configuration that points the package somewhere other than its `exports`:

```bash
grep -rnE "@entur/(typography|\(|\*|\.\*)" --include='*.config.*' --include='tsconfig*.json' --include='*.d.ts' --include='main.*' --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=build --exclude-dir=.next --exclude-dir=coverage .
find . -name package.json -not -path '*/node_modules/*' -exec grep -lE '"(jest|moduleNameMapper|alias)"' {} +
```

The search only finds aliases that name the package. A bundler config that builds its aliases in code or reads them from a generated file needs a look by hand.

- **An alias for the exact path** (`'@entur/typography': …`, `'^@entur/typography$': …` in Jest's `moduleNameMapper`, Vite or webpack `resolve.alias`, or `paths` in `tsconfig`): add a matching entry for `@entur/typography/legacy`, or remove the alias so the package's `exports` apply. Ask the user why it is there before you remove it.
- **A pattern for all packages** (`'^@entur/(.*)$': '<rootDir>/node_modules/@entur/$1'`): it bypasses `exports`, so `/legacy` resolves to a folder that doesn't exist. Remove it or ask the user.
- **The `jest` key in `package.json`** (where Create React App keeps it) and `.storybook/main.*` count as configuration too.

`.mdx` files are code here, so the rewrite above already covered them. The project's own docs and agent instructions can show the old import too (`README.md`, `AGENTS.md`, `CLAUDE.md`, `.github/instructions/`, `.cursor/rules/`). An agent that reads them later writes new code with it. List them and ask the user whether to update them:

```bash
grep -rnE "['\"]@entur/typography['\"]" --include='*.md' --include='*.mdc' --exclude-dir=node_modules --exclude='CHANGELOG.md' .
```

Leave these alone:

- **Styles.** `@entur/typography/styles`, `@entur/typography/dist/styles.css`, `@entur/typography/styles/no-base-tokens` and the Sass or CSS `@use`/`@import` of them keep working in 3.3 and 4.0. They contain the old styles for as long as `/legacy` exists.
- **`@entur/typography/beta`.** It is the new typography, not the old.
- **`@entur/typography/fonts/*`.**

**Done when:** no old component is imported from the exact path `@entur/typography`, every alias is handled, and `package.json` and the lockfile only changed through step 3.

## 5. Add the lint warning

A warning on `/legacy` stops new code from using the old components, and shows how much is left. Use `warn`, never `error`: every import from step 4 triggers it, so `error` would fail the build right away.

The message must say where the new typography is: `@entur/typography/beta` on 3.x, `@entur/typography` on 4.x.

On 3.x, use the message `Old typography. In new code, use Heading, Text and the other components from @entur/typography/beta.` On 4.x, use the one in the samples below. The full migration changes a 3.x message when the project moves to 4.x.

**ESLint** (flat config, `eslint.config.*`, with the 4.x message):

```js
rules: {
  'no-restricted-imports': ['warn', {
    paths: [{
      name: '@entur/typography/legacy',
      message: 'Old typography. In new code, use Heading, Text and the other components from @entur/typography.',
    }],
  }],
},
```

- In `.eslintrc.*`, the same rule goes under `rules`.
- If the project already configures `no-restricted-imports`, add the path to the existing `paths`. A second config object with the rule replaces the first one's options instead of merging them.
- If the project turned off `no-restricted-imports` in favour of `@typescript-eslint/no-restricted-imports`, add it there instead, with the same options.

**Biome** (`biome.json` or `biome.jsonc`): the rule is `noRestrictedImports`, in the group `style` from Biome 2 and `nursery` in Biome 1. Check the installed version.

```json
"noRestrictedImports": {
  "level": "warn",
  "options": {
    "paths": {
      "@entur/typography/legacy": "Old typography. In new code, use Heading, Text and the other components from @entur/typography."
    }
  }
}
```

- If the project already configures `noRestrictedImports`, add the path there, including in every entry under `overrides` that sets the rule: an override replaces the top-level options for its files, so a top-level path has no effect there.
- A Biome rule has one level for all its paths. If the existing rule is `error`, the `/legacy` path becomes an error too. Ask the user whether to accept that, move the existing paths to a level of their own, or skip the warning.

Every file from step 4 now warns. If lint runs with `--max-warnings 0` (or `--max-warnings=0`) in ESLint, or `--error-on-warnings` in Biome, the warning fails it. Look in `package.json`, CI workflows and the pre-commit setup (`.lintstagedrc*`, `lint-staged.config.*`, the `lint-staged` key in `package.json`, `.husky/`), where it blocks the commit of this upgrade itself. Tell the user and ask whether to add the rule anyway, raise the limit, or skip it.

**Done when:** a file from step 4 shows the warning when you lint it, or the user chose to skip it.

## 6. Verify

Run the project's type check, tests, lint and build. Then:

```bash
grep -rnE "['\"]@entur/typography['\"]" "${CODE[@]}" "${SRC[@]}"
```

It should find nothing on 3.x, and only new components on 4.x. The old components should look the same in the browser: a quick look at one page with text is enough, plus the pages with beta code from step 1.

**Done when:** everything passes and the grep is clean.

## 7. Report

Tell the user what changed and what was left for them: tool upgrades from step 2, beta changes from step 1, aliases from step 4 and the lint rule from step 5. Then say that the real migration can be done one screen or folder at a time with the partial migration in [SKILL.md](../SKILL.md).
