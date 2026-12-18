import React from 'react';
import styled from 'styled-components';
import { getSource } from '../../data/evidence';

const Sources = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  a,
  button {
    display: inline-block;
    padding: 4px 0;
    border: 0;
    background: none;
    color: var(--accent);
    font-size: 16px;
    text-align: left;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
  }
`;

// Links to the roles, projects, and schools behind a claim
const SourceLinks = ({ evidence, onOpenProject }) => {
  const sources = evidence.map((id) => ({ id, ...getSource(id) })).filter(({ label }) => label);
  if (!sources.length) return null;
  return (
    <Sources>
      {sources.map(({ id, label, href, project }) => (
        <li key={id}>
          {project ? (
            <button type="button" onClick={() => onOpenProject(project)}>{label}</button>
          ) : (
            <a href={href}>{label}</a>
          )}
        </li>
      ))}
    </Sources>
  );
};

export default SourceLinks;
