// Content for /beta-promotering. Update status here as the work moves on.

export type Status =
  | 'ikke-startet'
  | 'pagar'
  | 'merget'
  | 'ferdig'
  | 'blokkert';
export type Role = 'utvikling' | 'design' | 'produkt';

export type Step = {
  id: string;
  title: string;
  description: string;
  roles: Role[];
  status: Status;
  jira?: string;
  /** Runs in parallel or after the release, and never holds it back. */
  nonBlocking?: boolean;
};

export type Phase = {
  id: string;
  title: string;
  summary: string;
  steps: Step[];
};

export const lastUpdated = '22. desember 2026';

const branch = 'https://github.com/entur/design-system/blob/main';
export const planUrl = `${branch}/doc/beta-graduation-plan.md`;

export const roleLabels: Record<Role, string> = {
  utvikling: 'Utvikling',
  design: 'Design',
  produkt: 'Produkt',
};

export const statusLabels: Record<Status, string> = {
  'ikke-startet': 'Ikke startet',
  pagar: 'Pågår',
  merget: 'Merget, ikke publisert',
  ferdig: 'Ferdig',
  blokkert: 'Blokkert',
};

export const phases: Phase[] = [
  {
    id: 'forberedelse',
    title: 'Forberedelse',
    summary: 'Plan, beslutninger og data vi trenger før vi starter.',
    steps: [
      {
        id: 'plan',
        title: 'Plan og beslutninger',
        description:
          'Planen ligger i repoet, og beslutningene er skrevet ned som ADR 6, 7 og 17.',
        roles: ['utvikling', 'design', 'produkt'],
        status: 'ferdig',
        jira: 'ETU-82055',
      },
      {
        id: 'prop-verdier',
        title: 'Data om varianter i alert',
        description:
          'Verdiene til props er nå i analyseverktøyet. Variantene info og error brukes 465 ganger i 51 repoer, så de blir værende.',
        roles: ['utvikling', 'produkt'],
        status: 'ferdig',
      },
    ],
  },
  {
    id: 'fase-a',
    title: 'Fase A – klargjøring uten brudd',
    summary:
      'Gammel typografi får en egen inngang (/legacy). Ingenting slutter å virke, og team kan begynne å oppgradere med én gang.',
    steps: [
      {
        id: 'a1',
        title: 'Ny inngang for gammel typografi',
        description:
          '@entur/typography 3.3 får @entur/typography/legacy. Hovedinngangen er uendret.',
        roles: ['utvikling'],
        status: 'ferdig',
        jira: 'ETU-82105',
      },
      {
        id: 'a2',
        title: 'Våre egne komponenter bruker /legacy',
        description:
          'Én linje per fil i komponentene våre. Ingen synlig endring.',
        roles: ['utvikling'],
        status: 'ferdig',
        jira: 'ETU-82106',
      },
      {
        id: 'a4',
        title: 'Dokumentasjonssiden bruker /legacy',
        description:
          'Gamle importer på dokumentasjonssiden og i kodelekeplassen flyttes.',
        roles: ['utvikling'],
        status: 'ferdig',
        jira: 'ETU-82107',
      },
      {
        id: 'a5',
        title: 'Migreringsskill med to nye moduser',
        description:
          '«Bare oppgrader» bytter importene uten synlig endring. Delvis migrering tar én mappe eller skjerm om gangen.',
        roles: ['utvikling'],
        status: 'ferdig',
        jira: 'ETU-82108',
      },
      {
        id: 'a6',
        title: 'Lansering og varsel på Slack',
        description:
          'Vi forteller hva som kommer, når, og at oppgraderingen kan gjøres allerede nå.',
        roles: ['produkt', 'utvikling'],
        status: 'ferdig',
        jira: 'ETU-82109',
      },
    ],
  },
  {
    id: 'fase-b',
    title: 'Fase B – ny typografi blir standard (egen PR)',
    summary:
      'Hovedinngangen i @entur/typography bytter til ny typografi. Uavhengig av fase C, så den kan slippes så snart den er verifisert.',
    steps: [
      {
        id: 'b1',
        title: 'Ny typografi blir standard (4.0)',
        description:
          'Hovedinngangen eksporterer bare ny typografi. /beta blir et alias, og gammel typografi ligger i /legacy.',
        roles: ['utvikling', 'design'],
        status: 'merget',
        jira: 'ETU-82111',
      },
      {
        id: 'b1-lag',
        title: 'Typografien får sitt eget CSS-lag',
        description:
          'All typografi-CSS ligger i laget eds. Apper med egne lag eller Tailwind setter eds inn i rekkefølgen sin. @entur/utils/styles/layers utfases.',
        roles: ['utvikling'],
        status: 'merget',
        jira: 'ETU-82227',
      },
      {
        id: 'b2',
        title: 'Dokumentasjon og migreringsguide',
        description:
          'Typografidokumentasjonen skrives om, beta-merkene fjernes, og gamle adresser videresendes. Eksempler som gir Link eller Label props bare den gamle har, rettes før lansering.',
        roles: ['utvikling', 'design', 'produkt'],
        status: 'merget',
        jira: 'ETU-82112',
      },
      {
        id: 'b2-eksempler',
        title: 'Eksemplene i Sanity over på ny typografi',
        description:
          'Gamle eksempler virker fortsatt, så de kan oppdateres etter lansering.',
        roles: ['utvikling'],
        status: 'ikke-startet',
        jira: 'ETU-82116',
        nonBlocking: true,
      },
      {
        id: 'b3',
        title: 'Skills oppdateres',
        description:
          'Skillsene anbefaler ny typografi, og migreringsskillen kommer i pluginen.',
        roles: ['utvikling'],
        status: 'merget',
        jira: 'ETU-82113',
      },
      {
        id: 'b4',
        title: 'Skanneren teller riktig',
        description:
          'Skanneren må kjenne igjen /legacy og /beta etter flyttingen. Trengs før vi følger med på bruken av /legacy, ikke før lansering.',
        roles: ['utvikling'],
        status: 'ikke-startet',
        jira: 'ETU-82117',
        nonBlocking: true,
      },
      {
        id: 'b5',
        title: 'Lansering',
        description:
          'Testet lokalt med to ekte repoer. PR-ene er merget. Gjenstår: publisere 4.0, publisere dokumentasjonen i Sanity, flytte skills-pinnen og varsle på Slack.',
        roles: ['utvikling', 'produkt'],
        status: 'pagar',
        jira: 'ETU-82115',
      },
    ],
  },
  {
    id: 'fase-c',
    title: 'Fase C – ingen pakker på 0.x (egen PR)',
    summary:
      'Åtte pakker går til 1.0.0. Uavhengig av fase B, så den kan slippes før eller etter.',
    steps: [
      {
        id: 'c1',
        title: 'Avklare hvordan vi slipper 1.0.0',
        description:
          'Verktøyet vårt hopper ikke fra 0.x til 1.0.0 av seg selv. Vi tester en løsning før vi slipper.',
        roles: ['utvikling'],
        status: 'ikke-startet',
        jira: 'ETU-82110',
      },
      {
        id: 'c2',
        title: 'Åtte pakker til 1.0.0',
        description:
          'a11y, alert, chip, fileupload, grid, loader, tab og utils. useRandomId og @entur/utils/styles/layers fjernes. Variantene info og error i alert blir værende.',
        roles: ['utvikling'],
        status: 'ikke-startet',
        jira: 'ETU-82118',
      },
      {
        id: 'c3',
        title: 'Lansering',
        description:
          'Vi sjekker versjonene med en prøvekjøring, slipper stabilt og forteller det på Slack.',
        roles: ['utvikling', 'produkt'],
        status: 'ikke-startet',
      },
    ],
  },
  {
    id: 'figma',
    title: 'Figma',
    summary:
      'Går parallelt med fase B og holder ikke igjen 4.0. Hver endring godkjennes først.',
    steps: [
      {
        id: 'f1',
        title: 'Fjerne «Beta» i navn',
        description:
          'Text, Heading, Body text, Label text og sidenavnene. Variabelfilen «Βeta Typography variables» får nytt navn.',
        roles: ['design'],
        status: 'ikke-startet',
        jira: 'ETU-82114',
        nonBlocking: true,
      },
      {
        id: 'f2',
        title: 'Publisere bibliotekene',
        description:
          'Tokens-Component, typografivariablene og UI Beta publiseres, og oppdateringene godtas i UI-biblioteket.',
        roles: ['design'],
        status: 'ikke-startet',
        jira: 'ETU-82114',
        nonBlocking: true,
      },
    ],
  },
  {
    id: 'etterpa',
    title: 'Etterpå',
    summary: 'Egne oppgaver etter 4.0.',
    steps: [
      {
        id: 'e1',
        title: 'Våre komponenter over på ny typografi',
        description:
          'Én pakke om gangen. Margene inne i komponentene trenger en designbeslutning.',
        roles: ['utvikling', 'design'],
        status: 'ikke-startet',
      },
      {
        id: 'e2',
        title: 'Advarsler i konsollen',
        description:
          'Når våre egne komponenter er migrert, advarer /legacy i utviklingsmodus.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'e3',
        title: 'Følge med på bruken',
        description:
          'Skanneren viser hvor mye /legacy som er igjen. Team med egne CSS-overstyringer eller egne lag-rekkefølger får beskjed når de oppgraderer.',
        roles: ['produkt', 'utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'e4',
        title: 'Fjerne /legacy og /beta',
        description:
          'I første hovedversjon etter at høyst fem aktive repoer bruker /legacy, eller 22. desember 2027, det som kommer først.',
        roles: ['utvikling', 'produkt'],
        status: 'ikke-startet',
      },
    ],
  },
];

export type Decision = {
  title: string;
  why: string;
  source?: { label: string; href: string };
};

export const decisions: Decision[] = [
  {
    title: 'Ny typografi blir hovedinngangen i @entur/typography 4.0',
    why: 'Nye skjermer skal bruke ny typografi uten at noen må tenke over det.',
    source: {
      label: 'ADR 7',
      href: `${branch}/doc/adr/0007-legacy-typography-entry.adoc`,
    },
  },
  {
    title:
      'All gammel typografi flyttes til /legacy, også navnene som finnes i begge',
    why: 'Én regel er lett å forklare, og oppgraderingen blir ett søk-og-erstatt uten synlig endring.',
    source: {
      label: 'ADR 7',
      href: `${branch}/doc/adr/0007-legacy-typography-entry.adoc`,
    },
  },
  {
    title: '/legacy kommer før 4.0',
    why: 'Team kan oppgradere i sitt eget tempo, før noe brytes.',
  },
  {
    title: '/legacy fjernes etter bruk eller dato, det som kommer først',
    why: 'Høyst fem aktive repoer bruker den, eller tolv måneder har gått. Gammel kode skal ikke henge igjen i årevis.',
    source: {
      label: 'ADR 7',
      href: `${branch}/doc/adr/0007-legacy-typography-entry.adoc`,
    },
  },
  {
    title:
      'En komponent som går ut av beta, ligger igjen i /beta til neste hovedversjon',
    why: 'Kode som virker i dag, skal ikke brytes i en mindre versjon.',
    source: {
      label: 'ADR 6',
      href: `${branch}/doc/adr/0006-beta-graduation.adoc`,
    },
  },
  {
    title: 'Typografien ligger i ett eget CSS-lag, eds',
    why: 'Med generiske lagnavn blandet apper og Tailwind sin CSS inn i våre lag, og for eksempel weight på Text sluttet å virke.',
    source: {
      label: 'ADR 18',
      href: `${branch}/doc/adr/0018-typography-eds-layer.adoc`,
    },
  },
  {
    title: 'Ingen andre betaer i denne runden',
    why: 'Flex, Grid og Footer trenger ingen hovedversjon og påvirker ingen 0.x-pakke, så de kan tas når som helst.',
  },
  {
    title: 'Ingen pakker på 0.x',
    why: 'Versjonsnummeret skal bety det samme i alle pakker. Ustabile komponenter legges i /beta.',
    source: {
      label: 'ADR 17',
      href: `${branch}/doc/adr/0017-no-zero-major.adoc`,
    },
  },
  {
    title: '@entur/grid går til 1.0.0 nå og avvikles senere',
    why: 'Verktøy som oppdaterer avhengigheter automatisk, stopper på pakker på 0.x. Pakken avvikles når Grid i @entur/layout går ut av beta.',
    source: {
      label: 'ADR 17',
      href: `${branch}/doc/adr/0017-no-zero-major.adoc`,
    },
  },
  {
    title: 'Ny typografi og 1.0.0 er to separate PR-er',
    why: 'De henger ikke sammen. Typografien skal ikke vente på arbeidet med 1.0.0, og hver pakke får fortsatt bare én hovedversjon.',
  },
  {
    title: 'Ingen ekstern testversjon før lansering',
    why: 'Ny typografi er allerede i bruk, og fase A tester oppgraderingen. Vi verifiserer selv og slipper raskere.',
  },
  {
    title: 'Avviklede API-er fjernes bare der det blir hovedversjon uansett',
    why: 'Å fjerne resten ville gitt flere hovedversjoner og arbeid for rundt 25 repoer.',
  },
  {
    title: 'Variantene info og error i alert blir værende i 1.0.0',
    why: 'De brukes 465 ganger i 51 repoer, og error er vanligere enn negative i BannerAlertBox.',
  },
];

export type VersionRow = { phase: string; packages: string; version: string };

export const versions: VersionRow[] = [
  { phase: 'A', packages: 'typography', version: '3.3.0 – ny /legacy' },
  {
    phase: 'A',
    packages: 'Pakker som bruker gammel typografi',
    version: 'Feilretting',
  },
  { phase: 'B', packages: 'typography', version: '4.0.0' },
  { phase: 'B', packages: 'Andre pakker', version: 'Feilretting' },
  {
    phase: 'C',
    packages: 'a11y, alert, chip, fileupload, grid, loader, tab, utils',
    version: '1.0.0',
  },
  { phase: 'C', packages: 'Andre pakker', version: 'Feilretting' },
];

export const legacyImport =
  "import { Heading1, Paragraph } from '@entur/typography/legacy';";
export const newImport = "import { Heading, Text } from '@entur/typography';";

export type Fact = { value: string; label: string };

export const dataDate = '2. desember 2026, 130 skannede repoer';

export const facts: Fact[] = [
  { value: '78', label: 'repoer bruker gammel typografi' },
  { value: '2 266', label: 'filer må bytte import ved oppgradering' },
  {
    value: '58',
    label: 'repoer bruker navn som finnes i begge (Label, Link, lister)',
  },
  { value: '19', label: 'repoer bruker allerede en /beta-inngang' },
];

export type RoleInfo = { role: Role; next: string; points: string[] };

export const roleInfo: RoleInfo[] = [
  {
    role: 'utvikling',
    next: 'Publisere 4.0, så Sanity-utkastene, flytte skills-pinnen og varsle på Slack. Deretter fase C.',
    points: [
      'Fase A: /legacy-inngangen, våre egne komponenter over på /legacy, og to nye moduser i migreringsskillen.',
      'Fase B (egen PR): hovedinngangen bytter til ny typografi, og skanneren og skillsene oppdateres.',
      'Fase C (egen PR): åtte pakker til 1.0.0. Uavhengig av fase B.',
      'Alt verifiseres lokalt med pakkede tarballer og to ekte repoer før vi slipper.',
      'Den tekniske planen med filer og rekkefølge ligger i repoet.',
    ],
  },
  {
    role: 'design',
    next: 'Gå gjennom Figma-stegene og godkjenne hver endring.',
    points: [
      'Fjerne «Beta» fra navn på komponenter, sider og variabelfilen. Holder ikke igjen 4.0.',
      'Publisere Tokens-Component, typografivariablene og UI Beta, og godta oppdateringene i UI-biblioteket.',
      'Etter 4.0: bestemme margene inne i komponentene våre når de migreres.',
    ],
  },
  {
    role: 'produkt',
    next: '4.0 lanseres 22. desember 2026. /legacy og /beta kan fjernes tidligst etter 22. desember 2027.',
    points: [
      'Tre lanseringer: fase A uten brudd, så ny typografi (B) og 1.0.0 (C) hver for seg, i den rekkefølgen som passer.',
      'Varsel på Slack ved fase A, ved 4.0 og ved 1.0.0. Vi skriver utkastene.',
      'Kontakte team med egne CSS-overstyringer etter 4.0.',
      'Følge bruken av /legacy i skanneren. Den fjernes når høyst fem aktive repoer bruker den, eller etter tolv måneder.',
    ],
  },
];

export const consumerExperience: string[] = [
  'Fase A: ingenting brytes. Team kan bytte importene til /legacy med ett søk-og-erstatt, uten synlig endring.',
  'Fase B: team som har byttet til /legacy, oppgraderer til 4.0 uten flere kodeendringer. Team på /beta merker ingenting.',
  'Team som ikke har byttet, må gjøre søk-og-erstatt når de oppgraderer. Migreringsskillen gjør det.',
  'Fase C: pakkene går fra 0.x til 1.0.0. Team må oppdatere versjonsområdet, men ingen kode endres utenom useRandomId, som ingen bruker.',
  'Tester må kjøre på Jest 28 eller nyere, eller Vitest, og TypeScript må bruke moduleResolution bundler, node16 eller nodenext.',
  'Apper med egen @layer-rekkefølge setter eds inn i den. Globale stiler legges i et lag under eds.',
  'Migreringen til ny typografi kan tas én mappe eller skjerm om gangen.',
];

export type OpenQuestion = { title: string; body: string };

export const openQuestions: OpenQuestion[] = [
  {
    title: 'Hvordan slipper vi 1.0.0?',
    body: 'Verktøyet vårt gjør en hovedversjon på 0.x om til en mindre versjon. Vi tester tre løsninger før fase C. Fase B trenger ikke svaret.',
  },
];
