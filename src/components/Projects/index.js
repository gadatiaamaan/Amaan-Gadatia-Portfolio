import React, { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import ProjectCard from '../Cards/ProjectCard';
import { Button, ButtonLink, Section, SectionIntro, SectionTitle } from '../common/ui';
import { Bio, projects } from '../../data/constants';
import { Grid, More, MoreActions, MoreTitle, Row } from './ProjectsStyle';

const SHOWN_AT_FIRST = 4;

const withImages = projects.filter(({ featured, highlighted }) => featured || highlighted);
// Newest first; projects from the same year keep the order they're listed in.
const others = projects
  .filter(({ featured, highlighted, unlisted }) => !featured && !highlighted && !unlisted)
  .sort((a, b) => Number(b.date) - Number(a.date));

const Projects = ({ onOpen }) => {
  const [showAll, setShowAll] = useState(false);
  return (
    <Section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <SectionIntro>Select a project for the full story.</SectionIntro>
      <Grid>
        {withImages.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={project.featured}
            flipped={project.featured && withImages.filter((p) => p.featured).indexOf(project) % 2 === 1}
            onOpen={onOpen}
          />
        ))}
      </Grid>
      <MoreTitle>More projects</MoreTitle>
      <More id="more-projects">
        {others.slice(0, showAll ? others.length : SHOWN_AT_FIRST).map((project) => (
          <li key={project.id}>
            <Row type="button" onClick={() => onOpen(project)}>
              <strong>{project.title}</strong>
              <em>{project.tags[0]}, {project.date}</em>
              <span>{project.summary}</span>
            </Row>
          </li>
        ))}
      </More>
      <MoreActions>
        <Button type="button" aria-expanded={showAll} aria-controls="more-projects" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show fewer' : `Show ${others.length - SHOWN_AT_FIRST} more`}
        </Button>
        <ButtonLink href={`${Bio.github}?tab=repositories`} target="_blank" rel="noreferrer">
          <FaGithub size={18} aria-hidden="true" /> All my code on GitHub
        </ButtonLink>
      </MoreActions>
    </Section>
  );
};

export default Projects;
