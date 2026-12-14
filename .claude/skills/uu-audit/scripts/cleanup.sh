#!/usr/bin/env bash
# Lists, or with --delete removes, the files a uu-audit run recorded in .uu-audit/manifest.
# Usage: cleanup.sh [--delete] [--keep-reports]
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1
manifest=.uu-audit/manifest
[ -f "$manifest" ] || { echo "Ingen $manifest – ingenting å rydde."; exit 0; }

delete=0 keep=0
for a in "$@"; do
  case "$a" in --delete) delete=1;; --keep-reports) keep=1;; *) echo "Ukjent valg: $a" >&2; exit 2;; esac
done

tools="${TMPDIR:-/tmp}"; tools="${tools%/}/uu-audit-tools"
allowed() {
  case "$1" in
    tests/browser/fixture/uu-audit-*|tests/browser/uu-audit-*.browser.ts|"$tools"|"$tools"/*) return 0;;
    .uu-audit/*) return 0;;
    *) return 1;;
  esac
}

sort -u "$manifest" | while IFS= read -r p; do
  [ -n "$p" ] || continue
  case "/$p/" in */../*) echo "  hopper over (inneholder ..): $p"; continue;; esac
  [ -e "$p" ] || continue
  case "$p" in .uu-audit/*) if [ $keep -eq 1 ]; then echo "  beholder $p"; continue; fi;; esac
  if ! allowed "$p"; then echo "  hopper over (utenfor tillatte steder): $p"; continue; fi
  if [ $delete -eq 1 ]; then rm -rf -- "$p" && echo "  slettet $p"; else echo "  $p"; fi
done

if [ $delete -eq 1 ] && [ $keep -eq 0 ]; then rm -f "$manifest"; rmdir .uu-audit 2>/dev/null; fi
if [ $delete -eq 1 ]; then git status --short; fi
exit 0
