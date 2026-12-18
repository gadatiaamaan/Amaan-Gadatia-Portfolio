import React, { useState } from 'react';
import { Section, SectionIntro, SectionTitle } from '../common/ui';
import { concepts, skills } from '../../data/constants';
import { getEvidence, sortByEvidence } from '../../data/evidence';
import { glyphs } from './glyphs';
import { Group, GroupTitle, Tiles, Tile, Icon, Glyph, Count, Evidence, Concepts, Concept, ConceptList } from './SkillsStyle';

const sorted = (groups) =>
  groups.map((group) => ({ ...group, skills: sortByEvidence(group.skills) }));
const toolGroups = sorted(skills);
const conceptGroups = sorted(concepts);

const SkillIcon = ({ skill }) => {
  if (skill.icon) {
    return (
      <Icon
        src={`${process.env.PUBLIC_URL}/icons/${skill.icon}`}
        alt=""
        width="28"
        height="28"
        loading="lazy"
        className={skill.mono ? 'mono-logo' : undefined}
      />
    );
  }
  const Shape = glyphs[skill.glyph];
  return Shape ? <Glyph as={Shape} aria-hidden="true" /> : null;
};

// Lists the roles and projects that used the selected skill
const EvidencePanel = ({ name, onOpenProject }) => (
  <Evidence id="skill-evidence">
    <p>Where I've used {name}:</p>
    <ul>
      {getEvidence(name).map(({ type, id, label, project }) => (
        <li key={`${type}-${id}`}>
          {type === 'experience' ? (
            <a href={`#experience-${id}`}>{label}</a>
          ) : (
            <button type="button" onClick={() => onOpenProject(project)}>{label}</button>
          )}
        </li>
      ))}
    </ul>
  </Evidence>
);

const Skills = ({ onOpenProject }) => {
  const [selected, setSelected] = useState(null);

  const renderSkill = (skill) => {
    const uses = getEvidence(skill.name).length;
    const open = selected === skill.name;
    const interactive = uses
      ? {
          as: 'button',
          type: 'button',
          'aria-expanded': open,
          'aria-controls': open ? 'skill-evidence' : undefined,
          onClick: () => setSelected(open ? null : skill.name),
        }
      : {};
    return (
      <li key={skill.name}>
        <Tile $plain={!skill.icon && !skill.glyph} {...interactive}>
          <SkillIcon skill={skill} />
          <span>{skill.name}</span>
          {uses > 0 && (
            <Count>
              {uses}
              <span className="sr-only"> {uses === 1 ? 'use' : 'uses'}</span>
            </Count>
          )}
        </Tile>
      </li>
    );
  };

  const renderEvidence = (group) =>
    group.skills.some(({ name }) => name === selected) && (
      <EvidencePanel name={selected} onOpenProject={onOpenProject} />
    );

  return (
    <Section id="skills">
      <SectionTitle>Skills</SectionTitle>
      <SectionIntro>
        The number beside a skill is how many of my roles and projects used it. Select one to see where.
      </SectionIntro>
      {toolGroups.map((group) => (
        <Group key={group.title}>
          <GroupTitle>{group.title}</GroupTitle>
          <div>
            <Tiles>{group.skills.map(renderSkill)}</Tiles>
            {renderEvidence(group)}
          </div>
        </Group>
      ))}
      <Concepts>
        {conceptGroups.map((group) => (
          <Concept key={group.title}>
            <GroupTitle>{group.title}</GroupTitle>
            <ConceptList>{group.skills.map(renderSkill)}</ConceptList>
            {renderEvidence(group)}
          </Concept>
        ))}
      </Concepts>
    </Section>
  );
};

export default Skills;
