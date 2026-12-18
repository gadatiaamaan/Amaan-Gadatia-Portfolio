import React from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { sections } from '../../data/sections';

const Wrapper = styled.footer`
  max-width: 1160px;
  margin: 88px auto 0;
  padding: 28px 24px 40px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px 32px;
  color: var(--muted);
  font-size: 15px;
`;

const Links = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 22px;
  a {
    padding: 4px 0;
    text-decoration: none;
  }
  a:hover {
    color: var(--text);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const Footer = () => (
  <Wrapper>
    <p>&copy; {new Date().getFullYear()} {Bio.name}</p>
    <Links aria-label="Footer">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`}>{label}</a>
      ))}
      <a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={Bio.github} target="_blank" rel="noreferrer">GitHub</a>
    </Links>
  </Wrapper>
);

export default Footer;
