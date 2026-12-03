import React, { useState } from 'react';
import { CopyableText } from '@entur/alert';
import { ChoiceChip, ChoiceChipGroup } from '@entur/chip';
import { Tag, TagVariant } from '@entur/layout';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@entur/tab';
import {
  DataCell,
  HeaderCell,
  Table,
  TableBody,
  TableHead,
  TableRow,
} from '@entur/table';
import {
  Heading,
  Link,
  ListItem,
  Text,
  TextContainer,
  UnorderedList,
} from '@entur/typography/beta';

import {
  dataDate,
  decisions,
  facts,
  lastUpdated,
  openQuestions,
  phases,
  planUrl,
  Role,
  roleInfo,
  roleLabels,
  Status,
  statusLabels,
  upgradeStep1,
  upgradeStep2,
  versions,
} from './content';

import './BetaPromotion.scss';

const statusVariant: Record<Status, TagVariant> = {
  'ikke-startet': 'neutral',
  pagar: 'blue',
  ferdig: 'spring',
  blokkert: 'coral',
};

const StatusTag = ({ status }: { status: Status }) => (
  <Tag variant={statusVariant[status]} size="small">
    {statusLabels[status]}
  </Tag>
);

const allSteps = phases.flatMap(phase => phase.steps);

export const BetaPromotion = () => {
  const [role, setRole] = useState<Role | 'alle'>('alle');

  return (
    <main className="beta-promotion">
      <TextContainer as="header">
        <Text variant="overline">Plan for designsystemet</Text>
        <Heading as="h1" variant="title-1">
          Ny typografi og komponenter ut av beta
        </Heading>
        <Text variant="leading">
          Den nye typografien blir standard i @entur/typography 4.0. Flex, Grid
          og Footer går ut av beta, og ingen pakker blir værende på 0.x. Gammel
          typografi flytter til en egen inngang, så team kan oppgradere først og
          migrere i sitt eget tempo.
        </Text>
        <Text variant="caption">
          Sist oppdatert {lastUpdated}.{' '}
          {allSteps.filter(step => step.status === 'ferdig').length} av{' '}
          {allSteps.length} steg er ferdige. Den tekniske planen ligger i{' '}
          <Link href={planUrl}>repoet på GitHub</Link>.
        </Text>
      </TextContainer>

      <section aria-labelledby="hva-betyr-det">
        <Heading as="h2" id="hva-betyr-det">
          Hva betyr det for deg?
        </Heading>
        <Tabs>
          <TabList aria-label="Velg rolle">
            {roleInfo.map(info => (
              <Tab key={info.role}>{roleLabels[info.role]}</Tab>
            ))}
          </TabList>
          <TabPanels>
            {roleInfo.map(info => (
              <TabPanel key={info.role}>
                <UnorderedList>
                  {info.points.map(point => (
                    <ListItem key={point}>{point}</ListItem>
                  ))}
                </UnorderedList>
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </section>

      <section aria-labelledby="fremdrift">
        <Heading as="h2" id="fremdrift">
          Fremdrift
        </Heading>
        <ChoiceChipGroup
          name="rolle"
          label="Vis steg for"
          value={role}
          onChange={event => setRole(event.target.value as Role | 'alle')}
        >
          <ChoiceChip value="alle">Alle</ChoiceChip>
          <ChoiceChip value="utvikling">Utvikling</ChoiceChip>
          <ChoiceChip value="design">Design</ChoiceChip>
          <ChoiceChip value="produkt">Produkt</ChoiceChip>
        </ChoiceChipGroup>

        {phases.map(phase => {
          const steps = phase.steps.filter(
            step => role === 'alle' || step.roles.includes(role),
          );
          if (steps.length === 0) return null;
          const done = phase.steps.filter(
            step => step.status === 'ferdig',
          ).length;

          return (
            <section
              key={phase.id}
              aria-labelledby={phase.id}
              className="beta-promotion__phase"
            >
              <Heading as="h3" id={phase.id} variant="subtitle-1">
                {phase.title}
              </Heading>
              <Text>{phase.summary}</Text>
              <Text variant="caption">
                {done} av {phase.steps.length} ferdige
              </Text>
              <div className="beta-promotion__scroll">
                <Table spacing="middle">
                  <TableHead>
                    <TableRow>
                      <HeaderCell>Steg</HeaderCell>
                      <HeaderCell>Hvem</HeaderCell>
                      <HeaderCell>Status</HeaderCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {steps.map(step => (
                      <TableRow key={step.id}>
                        <DataCell>
                          <Text variant="label" as="span">
                            {step.title}
                          </Text>
                          <Text variant="subparagraph">
                            {step.description}
                            {step.jira && ` (${step.jira})`}
                          </Text>
                        </DataCell>
                        <DataCell>
                          {step.roles.map(r => roleLabels[r]).join(', ')}
                        </DataCell>
                        <DataCell>
                          <StatusTag status={step.status} />
                        </DataCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </section>
          );
        })}
      </section>

      <TextContainer as="section" aria-labelledby="oppgradering">
        <Heading as="h2" id="oppgradering">
          Slik oppgraderer team
        </Heading>
        <Text>
          Steg 1 kan gjøres så snart fase A er sluppet. Det er et søk-og-erstatt
          som ikke endrer noe visuelt:
        </Text>
        <CopyableText>{upgradeStep1}</CopyableText>
        <Text>
          Steg 2 er å ta i bruk ny typografi, én mappe eller skjerm om gangen.
          Migreringsskillen gjør det meste:
        </Text>
        <CopyableText>{upgradeStep2}</CopyableText>
        <Heading as="h3" variant="subtitle-1">
          Versjoner
        </Heading>
        <div className="beta-promotion__scroll">
          <Table spacing="middle">
            <TableHead>
              <TableRow>
                <HeaderCell>Fase</HeaderCell>
                <HeaderCell>Pakker</HeaderCell>
                <HeaderCell>Versjon</HeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {versions.map(row => (
                <TableRow key={`${row.phase}-${row.packages}`}>
                  <DataCell>{row.phase}</DataCell>
                  <DataCell>{row.packages}</DataCell>
                  <DataCell>{row.version}</DataCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </TextContainer>

      <section aria-labelledby="beslutninger">
        <Heading as="h2" id="beslutninger">
          Beslutninger
        </Heading>
        <div className="beta-promotion__scroll">
          <Table spacing="middle">
            <TableHead>
              <TableRow>
                <HeaderCell>Beslutning</HeaderCell>
                <HeaderCell>Hvorfor</HeaderCell>
                <HeaderCell>Kilde</HeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {decisions.map(decision => (
                <TableRow key={decision.title}>
                  <DataCell>{decision.title}</DataCell>
                  <DataCell>{decision.why}</DataCell>
                  <DataCell>
                    {decision.source ? (
                      <Link href={decision.source.href}>
                        {decision.source.label}
                      </Link>
                    ) : (
                      '–'
                    )}
                  </DataCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <TextContainer as="section" aria-labelledby="tall">
        <Heading as="h2" id="tall">
          Tall fra skanneren
        </Heading>
        <Text variant="caption">{dataDate}</Text>
        <dl className="beta-promotion__facts">
          {facts.map(fact => (
            <div key={fact.label}>
              <Heading as="dt" variant="title-2">
                {fact.value}
              </Heading>
              <Text as="dd">{fact.label}</Text>
            </div>
          ))}
        </dl>
      </TextContainer>

      <TextContainer as="section" aria-labelledby="apne-sporsmal">
        <Heading as="h2" id="apne-sporsmal">
          Åpne spørsmål
        </Heading>
        {openQuestions.map(question => (
          <React.Fragment key={question.title}>
            <Heading as="h3" variant="subtitle-2">
              {question.title}
            </Heading>
            <Text>{question.body}</Text>
          </React.Fragment>
        ))}
      </TextContainer>
    </main>
  );
};
