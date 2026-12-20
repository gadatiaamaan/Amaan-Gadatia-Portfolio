import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { imageUrl, Logo, Tag, TagList, TextButton } from '../common/ui';

const ALWAYS_SHOWN = 3;
// Phones start shorter, so the projects are closer. One button shows the rest.
const PHONE = '(max-width: 700px)';
const PHONE_LIMITS = { recent: { highlights: 2, skills: 6 }, earlier: { highlights: 1, skills: 4 } };

const usePhone = () => {
  const [phone, setPhone] = useState(() => Boolean(window.matchMedia?.(PHONE).matches));
  useEffect(() => {
    const query = window.matchMedia?.(PHONE);
    if (!query?.addEventListener) return undefined;
    const update = () => setPhone(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return phone;
};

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

const ExperienceCard = ({ experience, earlier = false }) => {
  const [expanded, setExpanded] = useState(false);
  const { id, img, role, company, date, type, setting, highlights, skills } = experience;
  const phone = usePhone();
  const phoneLimits = earlier ? PHONE_LIMITS.earlier : PHONE_LIMITS.recent;
  const limit = phone ? phoneLimits.highlights : ALWAYS_SHOWN;
  const hidden = highlights.length - limit;
  const shown = expanded ? highlights : highlights.slice(0, limit);
  const shownSkills = phone && !expanded ? skills.slice(0, phoneLimits.skills) : skills;
  const moreLabel = phone ? 'Show more' : `Show ${hidden} more`;
  const toggle = (hidden > 0 || (phone && skills.length > phoneLimits.skills)) && (
    <TextButton type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? 'Show less' : moreLabel}
      <span className="sr-only"> about {company}</span>
    </TextButton>
  );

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
        {!phone && toggle}
        <TagList style={{ marginTop: toggle && !phone ? 12 : 18 }} aria-label={`Skills used at ${company}`}>
          {shownSkills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </TagList>
        {phone && toggle}
      </div>
    </Card>
  );
};

export default ExperienceCard;
