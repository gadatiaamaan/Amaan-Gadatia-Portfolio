import React from 'react';
import SourceLinks from '../common/SourceLinks';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { strengths } from '../../data/constants';
import { Group, GroupTitle } from '../Skills/SkillsStyle';
import { Item, List } from './StrengthsStyle';

const Strengths = ({ onOpenProject }) => (
  <Section id="strengths">
    <SectionTitle>How I work</SectionTitle>
    <SectionIntro>
      Good software takes more than code. These are the strengths I bring to a team, each with the work that shows it.
    </SectionIntro>
    {strengths.map(({ title, items }) => (
      <Group key={title}>
        <GroupTitle>{title}</GroupTitle>
        <List>
          {items.map(({ name, proof, evidence }) => (
            <Item key={name}>
              <h4>{name}</h4>
              <p>{proof}</p>
              <SourceLinks evidence={evidence} onOpenProject={onOpenProject} />
            </Item>
          ))}
        </List>
      </Group>
    ))}
  </Section>
);

export default Strengths;
