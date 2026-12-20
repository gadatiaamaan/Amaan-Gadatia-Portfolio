import fs from 'fs';
import path from 'path';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import App from './App';
import { community, concepts, education, experiences, experienceYears, projects, skills, strengths } from './data/constants';
import { getSource } from './data/evidence';
import { matchByKeyword } from './data/jobMatch';
import { glyphs } from './components/Skills/glyphs';

jest.mock('@emailjs/browser', () => ({ __esModule: true, default: { sendForm: jest.fn() } }));

const fillAndSend = () => {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Test' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
  fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Hi' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
  fireEvent.click(screen.getByText('Send message'));
};

test('every tool has a logo file or a line icon', () => {
  skills.flatMap((group) => group.skills).forEach(({ name, icon, glyph }) => {
    const found = icon
      ? fs.existsSync(path.join(process.cwd(), 'public/icons', icon))
      : Boolean(glyphs[glyph]);
    expect([name, found]).toEqual([name, true]);
  });
});

test('no skill is listed twice', () => {
  const names = [...skills, ...concepts].flatMap((group) => group.skills.map(({ name }) => name));
  expect(names).toEqual([...new Set(names)]);
});

test('every image is stored in this project', () => {
  const images = [...experiences, ...education].map(({ img }) => img);
  projects.forEach(({ image, gallery = [] }) => images.push(image, ...gallery.map((item) => item.image)));
  images.filter(Boolean).forEach((image) => {
    expect([image, fs.existsSync(path.join(process.cwd(), 'public/images', image))]).toEqual([image, true]);
  });
});

test('selecting a skill shows where it was used and opens the project', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Flyway'));
  const panel = screen.getByText("Where I've used Flyway:").parentElement;
  fireEvent.click(within(panel).getByText('MyCareerTrack'));
  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByRole('link', { name: /View code/ })).toHaveAttribute('href', projects[0].github);
  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('lists a few more projects at first, and the rest when asked', () => {
  render(<App />);
  const section = within(document.getElementById('projects'));
  expect(section.getByText('Bank ATM')).toBeInTheDocument();
  expect(section.queryByText('N-Queens')).not.toBeInTheDocument();
  fireEvent.click(section.getByRole('button', { name: /^Show \d+ more$/ }));
  expect(section.getByText('N-Queens')).toBeInTheDocument();
  expect(section.queryByText('Horse Race')).not.toBeInTheDocument();
  fireEvent.click(section.getByText('Show fewer'));
  expect(section.queryByText('N-Queens')).not.toBeInTheDocument();
});

test('experience starts shorter on phones, and one button shows the rest', () => {
  const original = window.matchMedia;
  window.matchMedia = (query) => ({ matches: query.includes('max-width'), addEventListener() {}, removeEventListener() {} });
  render(<App />);
  window.matchMedia = original;
  const { highlights, skills: used, id } = experiences[0];
  const card = within(document.getElementById(`experience-${id}`));
  expect(card.getByText(highlights[1])).toBeInTheDocument();
  expect(card.queryByText(highlights[2])).not.toBeInTheDocument();
  expect(card.queryByText(used[6])).not.toBeInTheDocument();
  fireEvent.click(card.getByRole('button', { name: /^Show more/ }));
  [...highlights, ...used].forEach((text) => expect(card.getByText(text)).toBeInTheDocument());
});

test('a project left out of the list still opens from its skill', () => {
  render(<App />);
  fireEvent.click(within(document.getElementById('skills')).getByText('C'));
  fireEvent.click(within(screen.getByText("Where I've used C:").parentElement).getByText('Bubble Sort with Pointers'));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

const checkMatch = (job) => {
  fireEvent.change(screen.getByLabelText('Job description'), { target: { value: job } });
  fireEvent.click(screen.getByText('Check the match'));
};

test('falls back to keywords when the AI match is unavailable', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 503 });
  render(<App />);
  checkMatch('We need a backend engineer with Java, Kafka, and Kubernetes experience for our team.');
  expect(await screen.findByText('2 of 3 requirements found are a direct match')).toBeInTheDocument();
  expect(screen.getByText(/quick keyword match/)).toBeInTheDocument();
  expect(screen.getByText('Kubernetes')).toBeInTheDocument();
});

test('shows the AI match with links to its evidence', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      summary: 'Amaan is a strong fit.',
      requirements: [{ requirement: 'Payments experience', status: 'match', evidence: ['usaa'], note: 'Two years at USAA.' }],
    }),
  });
  render(<App />);
  checkMatch('We need a backend engineer with payments experience for our growing platform team.');
  expect(await screen.findByText('Amaan is a strong fit.')).toBeInTheDocument();
  expect(screen.queryByText(/keyword match/)).not.toBeInTheDocument();
  const item = screen.getByText('Payments experience').closest('li');
  expect(within(item).getByText('USAA')).toHaveAttribute('href', '#experience-usaa');
});

test('keyword match ignores everyday words that look like skills', () => {
  const names = (text) => matchByKeyword(text).requirements.map(({ requirement }) => requirement);
  expect(names('Scrum master to render swift decisions. Health insurance and rest days.')).toEqual(['Agile / Scrum']);
  expect(names('JavaScript')).toEqual(['JavaScript']);
  expect(names('C++ and C#')).toEqual(['C++', 'C#']);
  expect(names("Master's degree in Computer Science")).toEqual(['Computer science degree']);
});

test('every strength points to real entries', () => {
  strengths.flatMap((group) => group.items).forEach(({ name, proof, evidence }) => {
    expect([name, Boolean(proof), evidence.length > 0 && evidence.every(getSource)]).toEqual([name, true, true]);
  });
});

test('selecting a strength shows an example with links', () => {
  render(<App />);
  const section = within(document.getElementById('strengths'));
  expect(section.queryByText('USAA')).not.toBeInTheDocument();
  fireEvent.click(section.getByText('Teamwork'));
  expect(section.getByText('USAA')).toHaveAttribute('href', '#experience-usaa');
  fireEvent.click(section.getByText('Ownership'));
  expect(section.queryByText('USAA')).not.toBeInTheDocument();
  fireEvent.click(section.getByText('MyCareerTrack'));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

test('keyword match finds strengths, but not everyday uses of the words', () => {
  const names = (text) => matchByKeyword(text).requirements.map(({ requirement }) => requirement);
  expect(names('Strong written and verbal communication, a quick learner, and a team player who takes ownership.'))
    .toEqual(['Willingness to learn', 'Communication', 'Written communication', 'Teamwork', 'Ownership']);
  expect(names('We build communication tools for home ownership. Meet our leadership team.')).toEqual([]);
  // Every strength can be found by its own name, or by a common phrase that includes it
  strengths.flatMap((group) => group.items).forEach(({ name }) => {
    const phrase = { Communication: 'communication skills', Leadership: 'leadership skills', Ownership: 'sense of ownership', Creativity: 'creative thinking', Dependability: 'dependable engineer', Initiative: 'takes initiative' }[name] || name;
    expect([name, names(phrase).includes(name)]).toEqual([name, true]);
  });
});

test('the years of experience agree with the dates of the roles', () => {
  const months = new Set();
  const toMonth = (text) => {
    const date = new Date(`1 ${text}`);
    return date.getFullYear() * 12 + date.getMonth();
  };
  experiences.filter(({ role }) => role.startsWith('Software Engineer') && !role.includes('Intern')).forEach(({ date }) => {
    const [start, end] = date.split(' - ').map(toMonth);
    for (let month = start; month < end; month += 1) months.add(month);
  });
  expect(Math.floor(months.size / 12)).toBe(experienceYears);
  const page = fs.readFileSync(path.join(process.cwd(), 'public/index.html'), 'utf8');
  expect(page.match(/\d+\+ years of experience/g)).toEqual(Array(3).fill(`${experienceYears}+ years of experience`));
});

test('every role says what type of job it was and where', () => {
  render(<App />);
  experiences.forEach(({ id, type, setting }) => {
    const card = within(document.getElementById(`experience-${id}`));
    expect(card.getByText(type)).toBeInTheDocument();
    expect(card.getByText(setting)).toBeInTheDocument();
  });
});

test.each([
  ['Must be authorized to work in the US without sponsorship', true],
  ['U.S. citizenship required', true],
  ['We do not provide sponsorship', true],
  ['A good corporate citizen that funds event sponsorship', false],
])('keyword match checks work authorization in "%s"', (text, expected) => {
  const found = matchByKeyword(text).requirements.some(({ requirement, status }) => requirement === 'US work authorization' && status === 'match');
  expect(found).toBe(expected);
});

test('shows where I can work, and links strengths to community work', () => {
  render(<App />);
  expect(screen.getByText(/US citizen\. Open to remote across the US/)).toBeInTheDocument();
  const section = within(document.getElementById('strengths'));
  fireEvent.click(section.getByText('Mentoring'));
  expect(section.getByText(community[0].organization)).toHaveAttribute('href', '#community-noor');
  expect(document.getElementById('community-noor')).toBeInTheDocument();
});

test('the link preview uses an image in this project, with the right years', () => {
  const read = (file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');
  const image = read('public/index.html').match(/og:image" content="https:\/\/[^/]+\/([^"]+)"/)[1];
  expect(fs.existsSync(path.join(process.cwd(), 'public', image))).toBe(true);
  expect(read('scripts/preview.html')).toContain(`${experienceYears}+ years of experience`);
});

test('the introduction shows the years of experience', () => {
  render(<App />);
  expect(within(document.getElementById('aboutme')).getByText('3+ years')).toBeInTheDocument();
  expect(within(document.getElementById('aboutme')).getByText(/^I have 3\+ years of experience/)).toBeInTheDocument();
});

test.each([
  ['2+ years building production services in Java', '2+ years of experience', 'match'],
  ['3-5 years of professional experience', '3+ years of experience', 'match'],
  ['Minimum 3 years’ experience', '3+ years of experience', 'match'],
  ['5+ years of software engineering experience, 2+ years of experience with Java', '5+ years of experience', 'partial'],
  ['For 50 years we have served our members.', undefined, undefined],
  ['Founded 10 years ago. Experience with Java.', undefined, undefined],
])('keyword match compares years in "%s"', (text, requirement, status) => {
  const found = matchByKeyword(text).requirements.find((item) => /years of experience/.test(item.requirement));
  expect([found?.requirement, found?.status]).toEqual([requirement, status]);
});

test.each([
  ['Strong analytical and problem solving abilities', ['Problem solving', 'Critical thinking']],
  ['Excellent verbal and written communication skills', ['Communication', 'Written communication']],
  ['Strong written and verbal communication skills', ['Communication', 'Written communication']],
  ['Ability to communicate complex technical concepts to non-technical stakeholders', ['Communication']],
  ['Ability to work independently and as part of a team', ['Teamwork', 'Initiative']],
  ['Works well in a team environment', ['Teamwork']],
  ['Collaborate with cross-functional teams', ['Teamwork']],
  ['Mentor junior engineers', ['Mentoring']],
  ['Lead projects from design to delivery', ['Leadership']],
  ['Demonstrated leadership', ['Leadership']],
  ['Own features from design to production', ['Ownership']],
  ['Highly motivated and proactive', ['Initiative']],
  ['Able to prioritize and manage multiple tasks', ['Time management']],
  ['Comfortable with ambiguity', ['Adaptability']],
  ['Adapt quickly to new technologies', ['Adaptability']],
  ['Passion for learning new technologies', ['Willingness to learn']],
  ['Growth mindset', ['Willingness to learn']],
  ['A curious mind', ['Curiosity']],
  ['Give and receive feedback', ['Openness to feedback']],
  ['Keen eye for detail', ['Attention to detail']],
  ['Reliable and dependable', ['Dependability']],
  ['Creative and innovative thinker', ['Creativity']],
  ['Write clear design documents', ['Written communication']],
  ['Think in systems', ['Systems thinking']],
  ['Ability to work under pressure', ['Composure under pressure']],
  ['Empathy for users', ['Customer focus']],
  // Ordinary uses of similar words
  ['We help customers communicate with their teams', []],
  ['Build reliable, scalable services for creative professionals', []],
  ['Own your career. Learning and development stipend', []],
  ['Health benefits and team events. Customer support platform', []],
  ['Lead generation product and mentor marketplace', []],
])('keyword match reads strengths in "%s"', (text, expected) => {
  const own = strengths.flatMap((group) => group.items.map(({ name }) => name));
  const found = matchByKeyword(text).requirements.map(({ requirement }) => requirement).filter((name) => own.includes(name));
  expect(found.sort()).toEqual([...expected].sort());
});

test('confirms a sent message and clears the form', async () => {
  emailjs.sendForm.mockResolvedValueOnce({});
  render(<App />);
  fillAndSend();
  expect(await screen.findByText('Message sent. Thank you!')).toBeInTheDocument();
  expect(screen.getByLabelText('Message')).toHaveValue('');
});

test('says so when a message fails, and keeps what was typed', async () => {
  emailjs.sendForm.mockRejectedValueOnce(new Error('offline'));
  render(<App />);
  fillAndSend();
  await waitFor(() => expect(screen.getByText(/wasn't sent/)).toBeInTheDocument());
  expect(screen.getByLabelText('Message')).toHaveValue('Hello');
});
