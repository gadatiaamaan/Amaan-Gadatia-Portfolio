import React, { useRef, useState } from 'react';
import { Button, ButtonLink, Section, SectionIntro, SectionTitle, TextButton } from '../common/ui';
import { getSource } from '../../data/evidence';
import { matchByKeyword } from '../../data/jobMatch';
import { Actions, Field, Form, Gaps, Item, List, Note, Results, ResultTitle, Sources, Summary } from './JobMatchStyle';

const MIN_LENGTH = 60;
const MAX_LENGTH = 15000;

const SAMPLE = `Software Engineer, Payments Platform

You'll design and build backend services that move money reliably at high volume.

What we're looking for:
- 2+ years building production services in Java and Spring Boot
- Experience with event-driven systems such as Kafka
- Strong SQL and REST API design
- Comfort working across the stack in React and TypeScript
- CI/CD, automated testing, and production monitoring
- Bachelor's degree in Computer Science

Nice to have: AWS, Kubernetes, and experience building with LLMs.`;

// Asks the AI match first, then falls back to keywords if it can't answer
const findMatch = async (job) => {
  try {
    const response = await fetch('/api/match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job }),
    });
    if (!response.ok) throw new Error(`Match failed: ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.requirements)) throw new Error('Unexpected match result');
    return { ...result, ai: true };
  } catch (error) {
    return { ...matchByKeyword(job), ai: false };
  }
};

const toText = ({ summary, requirements }) => {
  const lines = (status) =>
    requirements
      .filter((item) => item.status === status)
      .map(({ requirement, note, evidence }) => {
        const proof = note || evidence.map((id) => getSource(id)?.label).filter(Boolean).join(', ');
        return `- ${requirement}${proof ? `: ${proof}` : ''}`;
      });
  const block = (title, items) => (items.length ? `${title}\n${items.join('\n')}` : '');
  return [
    'Amaan Gadatia, Software Engineer',
    summary,
    block('Matches', lines('match')),
    block('Related experience', lines('partial')),
    block('Not listed', lines('gap')),
    window.location.origin,
  ].filter(Boolean).join('\n\n');
};

const SourceLinks = ({ evidence, onOpenProject }) => {
  const sources = evidence.map((id) => ({ id, ...getSource(id) })).filter(({ label }) => label);
  if (!sources.length) return null;
  return (
    <Sources>
      {sources.map(({ id, label, href, project }) => (
        <li key={id}>
          {project ? (
            <button type="button" onClick={() => onOpenProject(project)}>{label}</button>
          ) : (
            <a href={href}>{label}</a>
          )}
        </li>
      ))}
    </Sources>
  );
};

const JobMatch = ({ onOpenProject }) => {
  const [job, setJob] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState('');
  const [copied, setCopied] = useState('');
  const heading = useRef();

  const submit = async (event) => {
    event.preventDefault();
    if (loading) return;
    const text = job.trim();
    if (text.length < MIN_LENGTH) {
      setProblem('Paste a little more of the job description, including its requirements.');
      return;
    }
    setProblem('');
    setCopied('');
    setLoading(true);
    const found = await findMatch(text);
    setResult(found);
    setLoading(false);
    requestAnimationFrame(() => heading.current?.focus());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toText(result));
      setCopied('Copied');
    } catch (error) {
      setCopied("Your browser blocked copying");
    }
  };

  const withStatus = (status) => result.requirements.filter((item) => item.status === status);
  const renderList = (title, items) =>
    items.length > 0 && (
      <>
        <ResultTitle as="h4">{title}</ResultTitle>
        <List>
          {items.map(({ requirement, note, evidence }) => (
            <Item key={requirement}>
              <strong>{requirement}</strong>
              <div>
                {note && <p>{note}</p>}
                {!note && !evidence.length && <p>In my skill set, but not tied to a role or project here.</p>}
                <SourceLinks evidence={evidence} onOpenProject={onOpenProject} />
              </div>
            </Item>
          ))}
        </List>
      </>
    );

  return (
    <Section id="match">
      <SectionTitle>Match me to your job</SectionTitle>
      <SectionIntro>
        Hiring? Paste your job description to see which requirements I meet, with the role, project, or degree that backs up each one. It will tell you about the gaps too.
      </SectionIntro>
      <Form onSubmit={submit}>
        <Field>
          Job description
          <textarea
            value={job}
            maxLength={MAX_LENGTH}
            onChange={(event) => setJob(event.target.value)}
            aria-describedby="match-note"
          />
        </Field>
        <Actions>
          <Button $primary type="submit" disabled={loading}>{loading ? 'Checking…' : 'Check the match'}</Button>
          <TextButton type="button" onClick={() => setJob(SAMPLE)}>Use a sample job</TextButton>
        </Actions>
        <Note role="status">{loading ? 'This can take up to a minute.' : problem}</Note>
        <Note id="match-note">
          Your text goes to Anthropic's Claude for the comparison. This site doesn't save it.
        </Note>
      </Form>
      {result && !loading && (
        <Results>
          <ResultTitle as="h3" ref={heading} tabIndex={-1}>
            {result.requirements.length
              ? `${withStatus('match').length} of ${result.requirements.length} requirements found are a direct match`
              : 'No requirements found'}
          </ResultTitle>
          {result.summary && <Summary>{result.summary}</Summary>}
          {!result.ai && (
            <Note>This is a quick keyword match, so read the job description for context it may miss.</Note>
          )}
          {renderList('Matches', withStatus('match'))}
          {renderList('Related experience', withStatus('partial'))}
          {withStatus('gap').length > 0 && (
            <Gaps>
              <strong>Not in my background here:</strong>{' '}
              {withStatus('gap').map(({ requirement }) => requirement).join(', ')}
            </Gaps>
          )}
          {result.requirements.length > 0 && (
            <Actions>
              <ButtonLink $primary href="#contactme">Talk to me about this job</ButtonLink>
              <Button type="button" onClick={copy}>Copy to share</Button>
              <Note role="status">{copied}</Note>
            </Actions>
          )}
        </Results>
      )}
    </Section>
  );
};

export default JobMatch;
