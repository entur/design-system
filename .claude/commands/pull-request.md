# Pull Request

Create the pull request for the current branch, or update the description of the one already open, so it says what the branch actually does.

## Arguments

Optional: a PR number (e.g. `/pull-request 303`), or `ready` to open a PR that is ready for review. Without `ready`, a new PR is opened as a draft.

## Step 1: Find the PR

Run `gh pr view $PR_NUMBER --json number,title,body,isDraft,headRefName,baseRefName`. Without a PR number, gh uses the current branch.

- **A PR exists:** update it (Step 4b).
- **No PR:** create one (Step 4a). The branch must be pushed and must not be `main`. If it has no Jira ID at the start of its name, ask for one.

## Step 2: Gather ground truth from the branch

Run these in parallel:

1. `git diff $BASE_BRANCH...HEAD --name-only` — all files changed on this branch
2. `git log $BASE_BRANCH...HEAD --format='%h %s%n%b'` — commits with their bodies and footers
3. Read `.github/pull_request_template.md` — the sections and what each one means. The template is the contract.

Then read the changed files that show intent: source in `packages/`, workflows, config, `AGENTS.md`, ADRs. Skip tests, lockfiles and generated files unless they are the only change.

If the branch adds, replaces or deletes ADRs, check them against "Keeping them true" in `doc/adr/README.adoc`: new ADRs are in the index, and a replaced or deleted ADR has no links left to it.

## Step 3: Assess consumer impact and breaking changes

Read `doc/adr/0005-public-interface.adoc`, then check the diff against it:

- **Public interface changed** (exports, props, union values, defaults, size scales, tokens, stylesheet entries, `exports` subpaths, consumer `data-*` attributes, specificity, cascade layers, peer dependency ranges): breaking. Tick "Breaking change", and check that a commit has a `BREAKING CHANGE:` footer that names the element, the action and the replacement.
- **`eds-*` classes or DOM structure changed:** not breaking. Check that the commit body names what moved.
- **Visual change** that can lower contrast, shift layout or change meaning: tick "Visuell endring", and give a verdict with the reason under "Konsekvenser for konsumenter". If you cannot tell, write that it needs a verdict, and say so to the user. Never guess "ikke breaking".
- **New `@deprecated`:** check for a `DEPRECATED:` footer with the removal version.

Beta components can break in a minor, but still need the footer. Report any footer that is missing or vague to the user. Fixing a commit message is their call.

Then fill the two sections the agent is expected to take a stand on. They are a check for the reviewer, not proof, so claim only what was actually run:

- **Risiko:** what could regress, what was checked against each risk, with numbers ("12 testsuiter, Chromium og WebKit, fire komponenter i mørk modus"), and what must happen before merge, such as a rebase on an updated `main` or a decision still open. With no known risk, say why. Never just "testet, OK". How the tests were run goes under Testing.
- **Konsekvenser for konsumenter:** who is affected (package users, linje.entur.no users, skill users), what changes and what they must do, including visible changes that need no code change. The breaking verdict from above goes here. When a component in `packages/` changes its API or look, count the repos that use it in the latest scan with the `scanner-data` skill, and give the number with the scan date and the number of scanned repos. If the scanner data is unavailable, say so. Never name consumer repos or teams: the repo is public.

For a visual change, fill **Før og etter**:

- Write one Playroom scenario that shows the changed components in the states that changed, in light and dark mode where it matters (`<Contrast>`, `data-color-mode`). Start the code with a comment that says what to look for.
- Make two links with the same code: `https://linje.entur.no/sandkasse/preview/#?code=` for before (deployed from `main`) and `<preview link>/sandkasse/preview/#?code=` for now, where the preview link is the one the `github-actions` bot posts on the PR. The code part is `compressToEncodedURIComponent(JSON.stringify({ code }))` from the repo's `lz-string`. Keep it after `#`, so long code never reaches the server. If the preview is not deployed yet, write the before link and add the now link when it is.
- When colours change, add a table with one row per colour pair in every affected component: Komponent | Endring | Fargepar | Modus | Krav | Før | Nå. Find the components from the changed tokens and classes, not only the ones the PR set out to change, and write the change in words a designer understands ("mørkere flate", "egen farge for valgt element"). Use – as the requirement where none applies, such as a shadow. Measure the computed colours in a browser, lay translucent colours over what is behind them before measuring, and bold a value under the requirement: 4.5:1 for text (WCAG 1.4.3), 3:1 for borders, fills and focus (WCAG 1.4.11).

## Step 4a: Create

Write the body following the template. Title: the main commit subject, or a summary in the same `type(scope): description` form. Then:

```bash
gh pr create --draft --title "..." --body-file /path/to/body.md
```

Leave out `--draft` only when the user passed `ready`. Copilot reviews a PR when it is ready for review, including the breaking-change check.

## Step 4b: Update

Go through the current description section by section and check each claim against the branch:

- Does **Hvordan** describe the implementation? Is anything mentioned that is not in the code, or in the code but not mentioned?
- Do **Type endring**, **Risiko** and **Konsekvenser for konsumenter** match Step 3?
- Are the **Sjekkliste** boxes right for this kind of change?
- Does **Hvorfor** state the problem and the decision, not an external source the branch is catching up to?

Keep what is accurate and fix only what is wrong or missing. Then:

```bash
gh pr edit PR_NUMBER --body-file /path/to/body.md
```

`gh pr edit` is verified to work on this repo. If a `GraphQL: ... Projects` deprecation
warning shows up in the output, it is noise from an unrelated field and does not mean the
update failed — check the returned PR URL and exit code, and filter it with
`2>&1 | grep -v "GraphQL.*Projects"` if it clutters the output.

## Writing rules

**Code is the source of truth.** Never describe the work as implementing, matching or
catching up to Figma — "Figma har fått ny utforming, så komponenten er oppdatert" gets the
direction wrong and makes deliberate work read as catch-up. A redesign is a decision about
the component that rolls out to both Figma and code, and neither is downstream of the other.
Write **Hvorfor** as the problem with the component and the decision taken ("vi har utarbeidet
et nytt design for X som erstatter Y"), and mention Figma only as a place the design also
ships — never as the origin of the requirement. The same goes for any other upstream artefact
a description could be tempted to defer to: a spec, a ticket or another team's component.

Norwegian wording rules:

- Bokmål, never Nynorsk.
- Do not translate technical terms. Prop, function, keyword, type, HTML element and CSS feature names stay in English (`children`, `ref`, `disabled`, `useEffect`, `aria-live`), as do framework concepts a Norwegian developer would say in English anyway (`parent`, `state`, `hook`, `callback`, `default`, `token`, `wrapper`).
- Translate only ordinary words: component → komponent, page → side, button → knapp.
- Inflect around the English term: `props`-ene, `prop`-en, `children`-en. Never `proppene`, and never invent a Norwegian noun for something the code calls something else.
- Prefer a comma or full stop over a dash when joining clauses. When a dash is right, use an en-dash (–), never an em-dash.

If a section is genuinely not applicable (e.g. no before and after for a tooling change), keep it with the existing N/A note or omit gracefully — don't add noise.

End the body with the attribution lines the session gives for pull requests, if any.

## Step 5: Confirm

Give the PR URL, and a short summary: created or updated, which sections changed, and the breaking-change verdict.

Then nudge the user to update the Jira issue from the branch name, with its link (`https://entur.atlassian.net/browse/ETU-…`). Say which status it should get, following "Tasks and Plans" in `AGENTS.md`:

- Changes in `packages/`: it stays in its current status after merge, and goes to Ferdig when the package is published.
- Everything else: Ferdig when the PR is merged.

Agents cannot write to Jira yet, so the user moves it.
