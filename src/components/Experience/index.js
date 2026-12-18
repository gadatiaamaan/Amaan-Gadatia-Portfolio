import React from 'react';
import ExperienceCard from '../Cards/ExperienceCard';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { experiences } from '../../data/constants';

const Experience = () => (
  <Section id="experience">
    <SectionTitle>Experience</SectionTitle>
    <SectionIntro>
      I build scalable, mission-critical systems, and I take on more ownership with every role. I'm actively seeking my next Software Engineering opportunity.
    </SectionIntro>
    {experiences.map((experience) => (
      <ExperienceCard key={experience.id} experience={experience} />
    ))}
  </Section>
);

export default Experience;
