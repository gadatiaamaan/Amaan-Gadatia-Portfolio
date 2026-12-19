import React, { useState } from 'react';
import styled from 'styled-components';
import { imageUrl, Logo, Tag, TagList, TextButton } from '../common/ui';

const ALWAYS_SHOWN = 3;

const Card = styled.article`
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 32px;
  padding: 32px 0;
  border-top: 1px solid var(--border);
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
    padding: 26px 0;
  }
`;

const When = styled.p`
  padding-top: 4px;
  color: var(--muted);
  font-size: 15px;
  span {
    display: block;
  }
  @media (max-width: 820px) {
    span {
      display: inline;
    }
    span::before {
      content: ', ';
    }
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Role = styled.h3`
  font-size: 22px;
  font-weight: 700;
`;

const Company = styled.p`
  margin-top: 3px;
  color: var(--accent);
  font-weight: 500;
  line-height: 1.35;
`;

const Highlights = styled.ul`
  max-width: 74ch;
  margin-top: 16px;
  li {
    position: relative;
    padding-left: 20px;
  }
  li + li {
    margin-top: 8px;
  }
  li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 0.7em;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--primary);
  }
`;

const ExperienceCard = ({ experience }) => {
  const [expanded, setExpanded] = useState(false);
  const { id, img, role, company, date, type, setting, highlights, skills } = experience;
  const hidden = highlights.length - ALWAYS_SHOWN;
  const shown = expanded ? highlights : highlights.slice(0, ALWAYS_SHOWN);

  return (
    <Card id={`experience-${id}`}>
      <When>{date}<span>{type}</span><span>{setting}</span></When>
      <div>
        <Top>
          <Logo src={imageUrl(img)} alt="" width="56" height="56" loading="lazy" $padded={id === 'lilly'} />
          <div>
            <Role>{role}</Role>
            <Company>{company}</Company>
          </div>
        </Top>
        <Highlights>
          {shown.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </Highlights>
        {hidden > 0 && (
          <TextButton type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : `Show ${hidden} more`}
            <span className="sr-only"> about {company}</span>
          </TextButton>
        )}
        <TagList style={{ marginTop: hidden > 0 ? 12 : 18 }} aria-label={`Skills used at ${company}`}>
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </TagList>
      </div>
    </Card>
  );
};

export default ExperienceCard;
