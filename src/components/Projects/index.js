import React from 'react';
import ProjectCard from '../Cards/ProjectCard';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { projects } from '../../data/constants';
import { Grid, More, MoreTitle, Row } from './ProjectsStyle';

const withImages = projects.filter(({ featured, highlighted }) => featured || highlighted);
const others = projects.filter(({ featured, highlighted }) => !featured && !highlighted);

const Projects = ({ onOpen }) => (
  <Section id="projects">
    <SectionTitle>Projects</SectionTitle>
    <SectionIntro>
      AI products and agents, full-stack web apps, and mobile development. Select a project for the full story.
    </SectionIntro>
    <Grid>
      {withImages.map((project) => (
        <ProjectCard key={project.id} project={project} featured={project.featured} onOpen={onOpen} />
      ))}
    </Grid>
    <MoreTitle>More projects</MoreTitle>
    <More>
      {others.map((project) => (
        <li key={project.id}>
          <Row type="button" onClick={() => onOpen(project)}>
            <strong>{project.title}</strong>
            <span>{project.summary}</span>
            <em>{project.tags[0]}, {project.date}</em>
          </Row>
        </li>
      ))}
    </More>
  </Section>
);

export default Projects;
