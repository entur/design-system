// Content for /beta-promotering. Update status here as the work moves on.

export type Status = 'ikke-startet' | 'pagar' | 'ferdig' | 'blokkert';
export type Role = 'utvikling' | 'design' | 'produkt';

export type Step = {
  id: string;
  title: string;
  description: string;
  roles: Role[];
  status: Status;
  jira?: string;
};

export type Phase = {
  id: string;
  title: string;
  summary: string;
  steps: Step[];
};

export const lastUpdated = '3. desember 2026';

const branch =
  'https://github.com/entur/design-system/blob/ETU-82053-promotering-typografi-og-beta';
export const planUrl = `${branch}/doc/beta-graduation-plan.md`;

export const roleLabels: Record<Role, string> = {
  utvikling: 'Utvikling',
  design: 'Design',
  produkt: 'Produkt',
};

export const statusLabels: Record<Status, string> = {
  'ikke-startet': 'Ikke startet',
  pagar: 'Pågår',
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
          'Planen ligger i repoet, og beslutningene er skrevet ned som ADR 6–8.',
        roles: ['utvikling', 'design', 'produkt'],
        status: 'ferdig',
        jira: 'ETU-82055',
      },
      {
        id: 'prop-verdier',
        title: 'Data om varianter i alert',
        description:
          'Få verdiene til props inn i analyseverktøyet, så vi ser om noen fortsatt bruker variantene info og error.',
        roles: ['utvikling', 'produkt'],
        status: 'pagar',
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
        status: 'ikke-startet',
      },
      {
        id: 'a2',
        title: 'Våre egne komponenter bruker /legacy',
        description:
          'Én linje per fil i komponentene våre. Ingen synlig endring.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'a3',
        title: 'Flex, Grid og Footer ut av beta',
        description:
          'De flyttes til hovedinngangen i @entur/layout og @entur/menu. /beta virker fortsatt.',
        roles: ['utvikling', 'design'],
        status: 'ikke-startet',
      },
      {
        id: 'a4',
        title: 'Dokumentasjonssiden bruker /legacy',
        description:
          'Gamle importer på dokumentasjonssiden og i kodelekeplassen flyttes.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'a5',
        title: 'Migreringsskill med to nye moduser',
        description:
          '«Bare oppgrader» bytter importene uten synlig endring. Delvis migrering tar én mappe eller skjerm om gangen.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'a6',
        title: 'Lansering og varsel på Slack',
        description:
          'Vi forteller hva som kommer, når, og at oppgraderingen kan gjøres allerede nå.',
        roles: ['produkt', 'utvikling'],
        status: 'ikke-startet',
      },
    ],
  },
  {
    id: 'fase-b',
    title: 'Fase B – nye hovedversjoner',
    summary:
      'Ny typografi blir standard, og ingen pakker er lenger på 0.x. Slippes samlet når alt er verifisert.',
    steps: [
      {
        id: 'b0',
        title: 'Avklare hvordan vi slipper 1.0.0',
        description:
          'Verktøyet vårt hopper ikke fra 0.x til 1.0.0 av seg selv. Vi tester en løsning før vi slipper.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'b1',
        title: 'Ny typografi blir standard (4.0)',
        description:
          'Hovedinngangen eksporterer bare ny typografi. /beta blir et alias, og gammel typografi ligger i /legacy.',
        roles: ['utvikling', 'design'],
        status: 'ikke-startet',
      },
      {
        id: 'b2',
        title: 'Sju pakker til 1.0.0',
        description:
          'a11y, alert, chip, fileupload, loader, tab og utils. useRandomId fjernes, og varianter i alert hvis dataene tillater det.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'b3',
        title: '@entur/grid avvikles',
        description:
          'Pakken fjernes fra repoet og merkes som avviklet på npm. Bruk Grid fra @entur/layout.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'b4',
        title: 'Dokumentasjon og migreringsguide',
        description:
          'Typografidokumentasjonen skrives om, beta-merkene fjernes, gamle adresser videresendes, og eksemplene oppdateres.',
        roles: ['utvikling', 'design', 'produkt'],
        status: 'ikke-startet',
      },
      {
        id: 'b5',
        title: 'Skills oppdateres',
        description:
          'Skillsene anbefaler ny typografi, og migreringsskillen kommer i pluginen.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'b6',
        title: 'Skanneren teller riktig',
        description:
          'Skanneren må kjenne igjen /legacy og /beta etter flyttingen.',
        roles: ['utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'b7',
        title: 'Lansering',
        description:
          'Vi tester lokalt med to ekte repoer, slipper stabilt og publiserer dokumentasjonen samme dag.',
        roles: ['utvikling', 'produkt'],
        status: 'ikke-startet',
      },
    ],
  },
  {
    id: 'figma',
    title: 'Figma',
    summary: 'Gjøres før 4.0, og hver endring godkjennes først.',
    steps: [
      {
        id: 'f1',
        title: 'Fjerne «Beta» i navn',
        description:
          'Text, Heading, Body text, Label text og sidenavnene. Variabelfilen «Βeta Typography variables» får nytt navn.',
        roles: ['design'],
        status: 'ikke-startet',
      },
      {
        id: 'f2',
        title: 'Publisere bibliotekene',
        description:
          'Tokens-Component, typografivariablene og UI Beta publiseres, og oppdateringene godtas i UI-biblioteket.',
        roles: ['design'],
        status: 'ikke-startet',
      },
      {
        id: 'f3',
        title: 'Flex, Grid og Footer',
        description: 'Fjerne beta-merket også i Figma, hvis de har det.',
        roles: ['design'],
        status: 'ikke-startet',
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
          'Skanneren viser hvor mye /legacy som er igjen. Team med egne CSS-overstyringer får beskjed direkte.',
        roles: ['produkt', 'utvikling'],
        status: 'ikke-startet',
      },
      {
        id: 'e4',
        title: 'Fjerne /legacy og /beta',
        description:
          'I neste hovedversjon, når færre enn seks aktive repoer bruker /legacy eller tolv måneder har gått.',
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
    title: 'Ingen pakker på 0.x',
    why: 'Versjonsnummeret skal bety det samme i alle pakker. Ustabile komponenter legges i /beta.',
    source: {
      label: 'ADR 8',
      href: `${branch}/doc/adr/0008-no-zero-major.adoc`,
    },
  },
  {
    title: 'Ingen ekstern testversjon før lansering',
    why: 'Ny typografi er allerede i bruk, og fase A tester oppgraderingen. Vi verifiserer selv og slipper raskere.',
  },
  {
    title: 'Avviklede API-er fjernes bare der det blir hovedversjon uansett',
    why: 'Å fjerne resten ville gitt flere hovedversjoner og arbeid for rundt 25 repoer.',
  },
];

export type VersionRow = { phase: string; packages: string; version: string };

export const versions: VersionRow[] = [
  { phase: 'A', packages: 'typography', version: '3.3.0 – ny /legacy' },
  { phase: 'A', packages: 'layout, menu', version: 'Mindre versjon' },
  {
    phase: 'A',
    packages: 'Pakker som bruker gammel typografi',
    version: 'Feilretting',
  },
  { phase: 'B', packages: 'typography', version: '4.0.0' },
  {
    phase: 'B',
    packages: 'a11y, alert, chip, fileupload, loader, tab, utils',
    version: '1.0.0',
  },
  { phase: 'B', packages: 'Andre pakker', version: 'Feilretting' },
  { phase: 'B', packages: 'grid', version: 'Avvikles' },
];

export const upgradeStep1 =
  "import { Heading1, Paragraph } from '@entur/typography/legacy';";
export const upgradeStep2 =
  "import { Heading, Text } from '@entur/typography';";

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

export type RoleInfo = { role: Role; points: string[] };

export const roleInfo: RoleInfo[] = [
  {
    role: 'utvikling',
    points: [
      'Fase A: bytt importene til @entur/typography/legacy, eller bruk migreringsskillens «bare oppgrader». Ingenting endrer seg visuelt.',
      'Fase B: oppgrader alle @entur/*-pakker samtidig. Importer fra /legacy virker fortsatt.',
      'Tester må kjøre på Jest 28 eller nyere, eller Vitest.',
      'Migrer til ny typografi én mappe eller skjerm om gangen.',
    ],
  },
  {
    role: 'design',
    points: [
      'Ny typografi er standard i Figma og i kode fra 4.0.',
      '«Beta» fjernes fra komponent- og sidenavn i Figma før lanseringen.',
      'Flex, Grid og Footer går ut av beta.',
      'Margene inne i komponentene våre trenger en beslutning når de migreres.',
    ],
  },
  {
    role: 'produkt',
    points: [
      'To lanseringer: fase A uten brudd, så fase B med nye hovedversjoner.',
      'Teamene får varsel på Slack ved fase A og ved 4.0.',
      'Oppgraderingen er mekanisk, og migreringen kan tas i små biter.',
      'Vi følger bruken av /legacy i skanneren og fjerner den etter bruk eller dato.',
    ],
  },
];

export type OpenQuestion = { title: string; body: string };

export const openQuestions: OpenQuestion[] = [
  {
    title: 'Kan variantene info og error i alert fjernes?',
    body: 'Skanneren registrerer verdiene, men tabellen er ikke koblet til analyseverktøyet ennå. Når den er det, ser vi hvor mye de brukes.',
  },
  {
    title: 'Hvordan slipper vi 1.0.0?',
    body: 'Verktøyet vårt gjør en hovedversjon på 0.x om til en mindre versjon. Vi tester tre løsninger før fase B.',
  },
];
