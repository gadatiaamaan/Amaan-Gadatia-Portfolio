import styled, { css } from 'styled-components';

// Address of a file in public/images
export const imageUrl = (path) => `${process.env.PUBLIC_URL}/images/${path}`;

// Shared building blocks, so every section has the same width, rhythm, and controls
export const Section = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 88px 24px 0;
  @media (max-width: 700px) {
    padding: 64px 18px 0;
  }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(32px, 5vw, 44px);
  font-weight: 700;
  letter-spacing: -0.02em;
`;

export const SectionIntro = styled.p`
  max-width: 62ch;
  margin: 12px 0 36px;
  color: var(--muted);
`;

const button = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 10px 20px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  font-size: 16px;
  line-height: 1.2;
  text-decoration: none;
  transition: background 0.15s, border-color 0.15s;
  &:hover {
    border-color: var(--accent);
  }
  &:disabled {
    opacity: 0.65;
    cursor: progress;
  }
  ${({ $primary }) =>
    $primary &&
    css`
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
      &:hover {
        background: var(--primary-hover);
        border-color: var(--primary-hover);
      }
    `}
`;

export const Button = styled.button`
  ${button}
`;

export const ButtonLink = styled.a`
  ${button}
`;

export const TextButton = styled.button`
  padding: 8px 0;
  border: 0;
  background: none;
  color: var(--accent);
  font-weight: 600;
  font-size: 15px;
  text-align: left;
  &:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Tag = styled.li`
  padding: 3px 10px;
  border-radius: 6px;
  background: var(--raised);
  color: var(--text);
  font-size: 14px;
`;

export const Logo = styled.img`
  width: 56px;
  height: 56px;
  flex: none;
  padding: ${({ $padded }) => ($padded ? '5px' : 0)};
  border-radius: 12px;
  border: 1px solid var(--border);
  background: #fff;
  object-fit: contain;
`;
