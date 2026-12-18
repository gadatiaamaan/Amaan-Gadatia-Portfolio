import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FaGithub, FaTimes } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { ButtonLink, imageUrl, Tag, TagList } from '../common/ui';

// A native dialog handles focus, the Escape key, and the page behind it
const Dialog = styled.dialog`
  width: min(780px, calc(100vw - 24px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  color: var(--text);
  &::backdrop {
    background: rgba(8, 7, 14, 0.75);
  }
`;

const Media = styled.div`
  aspect-ratio: 2 / 1;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
`;

const Close = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  &:hover {
    border-color: var(--accent);
  }
`;

const Body = styled.div`
  padding: 28px;
  /* Leaves room for the close button when there is no image above */
  &:nth-child(2) {
    padding-right: 72px;
  }
  @media (max-width: 600px) {
    padding: 20px;
  }
`;

const Title = styled.h2`
  font-size: clamp(24px, 4vw, 32px);
  font-weight: 700;
`;

const Meta = styled.p`
  margin: 6px 0 16px;
  color: var(--muted);
`;

const Desc = styled.p`
  margin: 18px 0 24px;
`;

const Gallery = styled.div`
  display: grid;
  gap: 20px;
  margin-bottom: 24px;
  img {
    width: 100%;
    height: auto;
    border: 1px solid var(--border);
    border-radius: 10px;
  }
  figcaption {
    margin-top: 6px;
    color: var(--muted);
    font-size: 15px;
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

const Note = styled.p`
  color: var(--muted);
  font-size: 15px;
  ${Links} + & {
    margin-top: 14px;
  }
`;

const ProjectDetails = ({ project, onClose }) => {
  const dialog = useRef();

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  return (
    <Dialog
      ref={dialog}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      {project.image && (
        <Media>
          <img src={imageUrl(project.image)} alt="" />
        </Media>
      )}
      <Close type="button" aria-label="Close" onClick={() => dialog.current.close()}>
        <FaTimes size={18} />
      </Close>
      <Body>
        <Title id="project-title">{project.title}</Title>
        <Meta>{project.category}, {project.date}</Meta>
        <TagList>
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </TagList>
        <Desc>{project.description}</Desc>
        {project.gallery && (
          <Gallery>
            {project.gallery.map(({ image, caption }) => (
              <figure key={image}>
                <img src={imageUrl(image)} alt="" loading="lazy" width="1400" height="787" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </Gallery>
        )}
        <Links>
          {project.webapp && (
            <ButtonLink $primary href={project.webapp} target="_blank" rel="noreferrer">
              <FiExternalLink size={18} aria-hidden="true" /> View live application
            </ButtonLink>
          )}
          {project.github ? (
            <ButtonLink href={project.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} aria-hidden="true" /> View code
            </ButtonLink>
          ) : (
            <Note>Source code is private due to company or school policy.</Note>
          )}
        </Links>
        {project.illustration && <Note>The image is an illustration, not a screenshot.</Note>}
      </Body>
    </Dialog>
  );
};

export default ProjectDetails;
