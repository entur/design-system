## 💡 Hvorfor?

<!-- Hva prøver vi å løse, forbedre eller forenkle? -->

## 🔧 Hvordan?

<!-- Forklar hvordan endringene er implementert -->

## ⚠️ Risiko

<!-- Hva kan gå i stykker? Hva har du sjekket for hver risiko, og hva bør den som ser over PR-en sjekke? Skriv hva som må fikses før merge. Er det ingen kjent risiko, skriv hvorfor. -->
<!-- Eksempel: Den felles fokusstilen kan endre fokusringen i andre komponenter. Jeg sjekket Button, TextField og Dropdown i lys, mørk og kontrastmodus. Før merge: sjekk at fokusringen synes på SegmentedControl. -->

## 👥 Konsekvenser for konsumenter

<!-- Hvem blir påvirket, hva endrer seg, og hva må de gjøre? Ta med synlige endringer selv om ingen kode må endres, og det brukere av linje.entur.no ser. -->
<!-- Breaking change: hva brytes, og hvordan migrerer man? Visuell endring: skriv om den er breaking eller ikke, og hvorfor. Se doc/adr/0005-public-interface.adoc -->
<!-- Eksempel uten handling: Nye tokens for kantlinjer er tilgjengelige. Ingen komponenter bruker dem ennå, så konsumentene trenger ikke gjøre noe. -->
<!-- Eksempel med handling: Den nye fokusfargen har lavere kontrast mot egne mørke bakgrunner. Overstyrer appen bakgrunnen på feltet, sjekk tastaturfokus og juster overstyringen. -->

## 🧩 Type endring

<!-- Kryss av det som passer -->

- [ ] 🐞 Feilretting
- [ ] 🚀 Ny funksjonalitet
- [ ] 💥 Breaking change (krever kodeendringer hos brukere)
- [ ] 🎨 Visuell endring som kan påvirke kontrast, layout eller hva komponenten kommuniserer
- [ ] 📝 Dokumentasjonsoppdatering
- [ ] 🧹 Refaktorering (ingen funksjonelle endringer)
- [ ] ⚡️ Ytelsesforbedring
- [ ] 🏗️ Bygg-/CI-endring

## 🖼️ Før og etter

<!-- Visuell endring: lenk til samme kode i sandkassen før og nå, så den som ser over kan åpne dem side om side. Før: https://linje.entur.no/sandkasse/preview/#?code=… (bygget fra main). Nå: <preview-lenken til PR-en>/sandkasse/preview/#?code=… med samme kode. Skriv i koden hva man skal se etter. -->
<!-- Endrer PR-en farger, legg ved en tabell med én rad per fargepar i hver komponent som berøres: Komponent | Endring | Fargepar | Modus | Krav | Før | Nå. Krav: 4,5:1 for tekst (WCAG 1.4.3), 3:1 for kanter, fyll og fokus (WCAG 1.4.11), – der det ikke er et krav. Uthev verdier under kravet. -->
<!-- Skjermbilder: legg ved hvis det hjelper å forstå endringen. -->

## 💬 Tilleggsnotater

<!-- Andre tanker, bekymringer eller relevante lenker -->

## ✅ Sjekkliste

<!-- Kryss av når punktene er oppfylt -->

- [ ] Navnestandarder følges
- [ ] Kode og Figma reflekterer hverandre
- [ ] Dokumentasjonen er oppdatert (hvis aktuelt)
- [ ] ADR-er er lagt til eller oppdatert (hvis endringen tar eller endrer en beslutning, se `doc/adr/`)
- [ ] Ingen ubrukte imports / varsler / console.logs
- [ ] Kommentarer fra Copilot etter siste push er fulgt opp

## 🧪 Testing

<!-- Hvordan er endringen testet og verifisert? -->

- [ ] Testet med skjermleser
- [ ] Testet i Safari og Firefox
- [ ] Testet i dokumentasjonsiden
