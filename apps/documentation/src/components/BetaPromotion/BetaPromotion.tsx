import React, { useState } from 'react';
import { ChoiceChip, ChoiceChipGroup } from '@entur/chip';
import { Tag, TagVariant } from '@entur/layout';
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
  consumerExperience,
  legacyImport,
  newImport,
  versions,
} from './content';

import './BetaPromotion.scss';

const statusVariant: Record<Status, TagVariant> = {
  'ikke-startet': 'neutral',
  pagar: 'blue',
  merget: 'jungle',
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
        <Text variant="overline">Internt for designsystemteamet</Text>
        <Heading as="h1" variant="title-1">
          Ny typografi ut av beta, og ingen 0.x-pakker
        </Heading>
        <Text variant="leading">
          Oversikt over hva vi skal gjøre, i hvilken rekkefølge, og hvor vi
          står. Den nye typografien blir standard i @entur/typography 4.0, og
          ingen pakker blir værende på 0.x.
        </Text>
        <Text variant="caption">
          Sist oppdatert {lastUpdated}.{' '}
          {allSteps.filter(step => step.status === 'ferdig').length} av{' '}
          {allSteps.length} steg er ferdige. Den tekniske planen ligger i{' '}
          <Link href={planUrl}>repoet på GitHub</Link>.
        </Text>
      </TextContainer>

      <div className="beta-promotion__filter">
        <ChoiceChipGroup
          name="rolle"
          label="Vis for"
          value={role}
          onChange={event => setRole(event.target.value as Role | 'alle')}
        >
          <ChoiceChip value="alle">Alle</ChoiceChip>
          <ChoiceChip value="utvikling">Utvikling</ChoiceChip>
          <ChoiceChip value="design">Design</ChoiceChip>
          <ChoiceChip value="produkt">Produkt</ChoiceChip>
        </ChoiceChipGroup>
      </div>

      <section aria-labelledby="hva-gjor-vi">
        <Heading as="h2" id="hva-gjor-vi">
          Hva gjør vi?
        </Heading>
        {roleInfo
          .filter(info => role === 'alle' || info.role === role)
          .map(info => (
            <TextContainer key={info.role}>
              {role === 'alle' && (
                <Heading as="h3" variant="subtitle-1">
                  {roleLabels[info.role]}
                </Heading>
              )}
              <Text>
                <strong>Neste steg:</strong> {info.next}
              </Text>
              <UnorderedList>
                {info.points.map(point => (
                  <ListItem key={point}>{point}</ListItem>
                ))}
              </UnorderedList>
            </TextContainer>
          ))}
      </section>

      <section aria-labelledby="fremdrift">
        <Heading as="h2" id="fremdrift">
          Fremdrift
        </Heading>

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
                          {step.nonBlocking && (
                            <>
                              {' '}
                              <Tag variant="lilac" size="small">
                                Blokkerer ikke
                              </Tag>
                            </>
                          )}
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

      <TextContainer as="section" aria-labelledby="konsumentene">
        <Heading as="h2" id="konsumentene">
          Hva konsumentene opplever
        </Heading>
        <Text>
          Slik skal det føles for team som bruker designsystemet. Hvis et steg
          gjør det vanskeligere enn dette, må vi justere planen.
        </Text>
        <UnorderedList>
          {consumerExperience.map(point => (
            <ListItem key={point}>{point}</ListItem>
          ))}
        </UnorderedList>
        <Text>
          Gammel typografi etter fase A:{' '}
          <Text variant="code" as="code">
            {legacyImport}
          </Text>
        </Text>
        <Text>
          Ny typografi etter 4.0:{' '}
          <Text variant="code" as="code">
            {newImport}
          </Text>
        </Text>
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
