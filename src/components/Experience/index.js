import React from 'react';
import ExperienceCard from '../Cards/ExperienceCard';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { experiences } from '../../data/constants';

// Roles after these start shorter on phones
const RECENT_ROLES = 2;

const Experience = () => (
  <Section id="experience">
    <SectionTitle>Experience</SectionTitle>
    <SectionIntro>
      I build scalable, mission-critical systems, and I take on more ownership with every role. I'm actively looking for my next software role.
    </SectionIntro>
    {experiences.map((experience, i) => (
      <ExperienceCard key={experience.id} experience={experience} earlier={i >= RECENT_ROLES} />
    ))}
  </Section>
);

export default Experience;
