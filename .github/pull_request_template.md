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
<!-- Endret token i semantic.json: list alle komponentene som bruker den, med kontrast før og etter, og skriv at design har bekreftet endringen (doc/adr/0010-semantic-token-changes.adoc). Kjente kontrastbrudd design har valgt: list dem med Jira-saken (doc/adr/0009-contrast-failures-chosen-by-design.adoc). -->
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

## 🖼️ Skjermbilder

<!-- Legg ved hvis det hjelper å forstå endringen -->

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
