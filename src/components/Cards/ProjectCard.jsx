import React from 'react';
import styled, { css } from 'styled-components';
import { imageUrl, Tag, TagList } from '../common/ui';

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  transition: border-color 0.15s;
  &:hover {
    border-color: var(--accent);
  }
  ${({ $featured }) =>
    $featured &&
    css`
      grid-column: 1 / -1;
      @media (min-width: 900px) {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        align-items: center;
      }
    `}
  /* Every second large card puts its image on the right, so two in a row don't look repeated */
  ${({ $featured, $flipped }) =>
    $featured &&
    $flipped &&
    css`
      @media (min-width: 900px) {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
        & > :first-child {
          order: 2;
        }
      }
    `}
`;

const Media = styled.div`
  aspect-ratio: 16 / 9;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
  ${({ $featured }) =>
    !$featured &&
    css`
      @media (max-width: 800px) {
        display: none;
      }
    `}
  ${({ $featured }) =>
    $featured &&
    css`
      @media (min-width: 900px) {
        aspect-ratio: auto;
        height: 100%;
        min-height: 300px;
        img {
          object-position: left top;
        }
      }
    `}
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: ${({ $featured }) => ($featured ? '30px' : '20px')};
  @media (max-width: 600px) {
    padding: ${({ $featured }) => ($featured ? '20px' : '16px 20px')};
  }
`;

const Meta = styled.p`
  color: var(--muted);
  font-size: 15px;
`;

const Title = styled.h3`
  margin-top: 4px;
  font-size: ${({ $featured }) => ($featured ? 'clamp(22px, 3vw, 28px)' : '20px')};
  font-weight: 700;
  button {
    padding: 0;
    border: 0;
    background: none;
    text-align: left;
    font-weight: inherit;
    line-height: inherit;
  }
  /* Makes the whole card clickable while keeping one real button */
  button::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 16px;
  }
  button:focus-visible {
    outline: none;
  }
  button:focus-visible::after {
    outline: 2px solid var(--accent);
    outline-offset: -3px;
  }
`;

const Summary = styled.p`
  margin: 8px 0 16px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.5;
`;

const ProjectCard = ({ project, featured, flipped, onOpen }) => {
  const tags = project.tags.slice(0, featured ? 6 : 3);
  return (
    <Card $featured={featured} $flipped={flipped}>
      <Media $featured={featured}>
        <img src={imageUrl(project.image)} alt="" loading="lazy" width="1200" height="675" />
      </Media>
      <Body $featured={featured}>
        <Meta>{project.category}, {project.date}</Meta>
        <Title $featured={featured}>
          <button type="button" onClick={() => onOpen(project)}>{project.title}</button>
        </Title>
        <Summary>{project.summary}</Summary>
        <TagList style={{ marginTop: 'auto' }}>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </TagList>
      </Body>
    </Card>
  );
};

export default ProjectCard;
