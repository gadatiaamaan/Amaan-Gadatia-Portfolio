import { community, education, experiences, projects } from "./constants";

// Labels used on roles and projects that mean the same thing as a listed skill
const ALIASES = {
  "React.js": "React",
  JWT: "JSON Web Token (JWT)",
  API: "RESTful APIs",
  OpenAI: "OpenAI API",
  LLMs: "Large Language Models",
  Agile: "Agile / Scrum",
  Documentation: "Technical Documentation",
  "JUnit 4": "JUnit",
  "Android 14": "Android",
  "Object-Oriented Design": "Object-Oriented Programming",
  "Object-Oriented Programming (OOP)": "Object-Oriented Programming",
};

const evidence = new Map();

const record = (labels, entry) => {
  const names = new Set(labels.map((label) => ALIASES[label] || label));
  names.forEach((name) => {
    if (!evidence.has(name)) evidence.set(name, []);
    evidence.get(name).push(entry);
  });
};

experiences.forEach(({ id, company, skills, alsoUses = [] }) =>
  record([...skills, ...alsoUses], { type: "experience", id, label: company })
);
projects.forEach((project) =>
  record([...project.tags, ...(project.alsoUses || [])], {
    type: "project",
    id: project.id,
    label: project.title.split(":")[0],
    project,
  })
);

// Roles and projects that used a skill
export const getEvidence = (name) => evidence.get(name) || [];

// Most-used first; ties keep the order written in constants.js
export const sortByEvidence = (list) =>
  [...list].sort((a, b) => getEvidence(b.name).length - getEvidence(a.name).length);

// One role, project, or school by id, for showing the evidence behind a job match
const sources = new Map([
  ...experiences.map(({ id, company, shortName }) => [id, { type: "experience", label: shortName || company, href: `#experience-${id}` }]),
  ...education.map(({ id, school, shortName }) => [id, { type: "education", label: shortName || school, href: `#education-${id}` }]),
  ...community.map(({ id, organization }) => [id, { type: "community", label: organization, href: `#community-${id}` }]),
  ...projects.map((project) => [
    project.id,
    { type: "project", label: project.title.split(":")[0], project },
  ]),
]);
export const getSource = (id) => sources.get(id);
