import React from 'react';
import styled from 'styled-components';
import EducationCard from '../Cards/EducationCard';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { education } from '../../data/constants';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Education = () => (
  <Section id="education">
    <SectionTitle>Education</SectionTitle>
    <SectionIntro>
      I finished my AI Master's with straight A's while building payment systems full-time, then added Oxford's executive AI programme to connect the technology to business decisions.
    </SectionIntro>
    <Grid>
      {education.map((item) => (
        <EducationCard key={item.id} education={item} />
      ))}
    </Grid>
  </Section>
);

export default Education;
