#!/usr/bin/env bash
# Checks what a uu-audit run needs. Usage: preflight.sh <audited path>...
# Exit 1 if a required check fails; optional checks only warn.
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1

fail=0
ok() { printf '  ok    %s\n' "$1"; }
req() { printf '  FEIL  %s\n        → %s\n' "$1" "$2"; fail=1; }
opt() { printf '  MERK  %s\n        → %s\n' "$1" "$2"; }

[ $# -gt 0 ] || { echo "Bruk: preflight.sh <sti>..." >&2; exit 2; }

echo "Påkrevd"
if git fetch -q origin main 2>/dev/null; then
  changed=$(git diff --name-only origin/main -- "$@"; git ls-files --others --exclude-standard -- "$@")
  if [ -z "$changed" ]; then ok "koden er lik origin/main"
  else req "koden avviker fra origin/main:
$(echo "$changed" | sed 's/^/          /')" "revider fra en fersk worktree av origin/main"; fi
else req "fikk ikke hentet origin/main" "sjekk nettverk og git-tilgang"; fi

[ -d node_modules ] && ok "node_modules" || req "node_modules mangler" "yarn install"

for p in "$@"; do
  case "$p" in packages/*)
    pkg=$(echo "$p" | cut -d/ -f2)
    [ -d "packages/$pkg/dist" ] && ok "bygget: $pkg" || req "packages/$pkg er ikke bygget" "yarn build:packages";;
  esac
done

# Start each browser: an installed binary can still fail to launch on some OS versions.
launch() {
  node -e "require('playwright-core').$1.launch({timeout:30000}).then(b=>b.close(),e=>{console.error(e.message.split('\\n')[0]);process.exit(1)})" 2>&1
}
if err=$(launch chromium); then ok "Playwright chromium starter"
else req "Playwright chromium starter ikke: $err" "npx playwright install chromium"; fi

if npm view axe-core version >/dev/null 2>&1; then ok "npm-registeret svarer"
else req "når ikke npm-registeret" "axe-core og Guidepup installeres derfra; sjekk nettverket"; fi

echo "Valgfritt"
[ -f "$HOME/.config/uu-audit/jira.json" ] && ok "jira.json" \
  || opt "~/.config/uu-audit/jira.json mangler" "skillen spør om å hente Jira-ID-ene i Chrome, ellers gir den teksten"
for b in firefox webkit; do
  if err=$(launch $b); then ok "Playwright $b starter"
  else opt "Playwright $b starter ikke: $err" "npx playwright install $b; ellers kjøres $b-sjekkene ikke, og rapporten sier det"; fi
done
# macOS has a /usr/bin/java stub without a JDK, so run it.
java -version >/dev/null 2>&1 && ok "java (lokal W3C-validator)" || opt "java virker ikke" "4.1.1 sjekkes med W3Cs nettvalidator i stedet"
command -v open >/dev/null && ok "open" || opt "open mangler (ikke macOS)" "skillen skriver stien til HTML-rapporten i stedet"
command -v pbcopy >/dev/null && ok "pbcopy" || opt "pbcopy mangler (ikke macOS)" "kopier teksten fra HTML-rapporten"
[ "$(uname)" = Darwin ] && opt "VoiceOver må settes opp for Guidepup for ekte skjermlesertest" "uten det brukes virtuell skjermleser" \
  || opt "ikke macOS: ingen VoiceOver" "virtuell skjermleser brukes"

exit $fail
