import React, { useState } from 'react';
import SourceLinks from '../common/SourceLinks';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { strengths } from '../../data/constants';
import { ConceptList, GroupTitle, Tile } from '../Skills/SkillsStyle';
import { Example, Groups } from './StrengthsStyle';

const allStrengths = strengths.flatMap(({ items }) => items);

const Strengths = ({ onOpenProject }) => {
  const [selected, setSelected] = useState(null);
  const example = allStrengths.find(({ name }) => name === selected);
  return (
    <Section id="strengths">
      <SectionTitle>How I work</SectionTitle>
      <SectionIntro>
        Good software takes more than code. These are the strengths I bring to a team. Select one for an example.
      </SectionIntro>
      <Groups>
        {strengths.map(({ title, items }) => (
          <div key={title}>
            <GroupTitle>{title}</GroupTitle>
            <ConceptList>
              {items.map(({ name }) => (
                <li key={name}>
                  <Tile
                    as="button"
                    type="button"
                    $plain
                    aria-expanded={selected === name}
                    aria-controls={selected === name ? 'strength-example' : undefined}
                    onClick={() => setSelected(selected === name ? null : name)}
                  >
                    <span>{name}</span>
                  </Tile>
                </li>
              ))}
            </ConceptList>
          </div>
        ))}
      </Groups>
      <div role="status">
        {example && (
          <Example id="strength-example">
            <h4>{example.name}</h4>
            <p>{example.proof}</p>
            <SourceLinks evidence={example.evidence} onOpenProject={onOpenProject} />
          </Example>
        )}
      </div>
    </Section>
  );
};

export default Strengths;
