import React from 'react';
import styled from 'styled-components';
import { Section, SectionTitle } from '../common/ui';
import { community } from '../../data/constants';

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 48px;
  margin-top: 28px;
  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
  h3 {
    font-size: 19px;
    font-weight: 700;
  }
  p {
    margin-top: 4px;
  }
`;

const Meta = styled.p`
  color: var(--muted);
  font-size: 15px;
`;

const Community = () => (
  <Section id="community">
    <SectionTitle>Community</SectionTitle>
    <List>
      {community.map(({ id, role, organization, date, desc }) => (
        <li key={id} id={`community-${id}`}>
          <h3>{role}, {organization}</h3>
          <Meta>{date}</Meta>
          <p>{desc}</p>
        </li>
      ))}
    </List>
  </Section>
);

export default Community;
