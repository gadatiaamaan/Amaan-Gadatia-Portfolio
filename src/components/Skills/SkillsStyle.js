import styled, { css } from 'styled-components';

export const Group = styled.div`
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 32px;
  padding: 22px 0;
  border-top: 1px solid var(--border);
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const GroupTitle = styled.h3`
  padding-top: 12px;
  font-size: 19px;
  font-weight: 700;
  @media (max-width: 820px) {
    padding-top: 0;
  }
`;

export const Tiles = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 8px;
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 359px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Tile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 100%;
  min-height: 52px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.25;
  text-align: left;
  ${({ $plain }) =>
    $plain &&
    css`
      min-height: 44px;
      padding: 6px 0;
      border-color: transparent;
      border-radius: 6px;
      background: none;
    `}
  &:is(button) {
    transition: border-color 0.15s, background 0.15s;
  }
  &:is(button):hover {
    border-color: ${({ $plain }) => ($plain ? 'transparent' : 'var(--accent)')};
    color: ${({ $plain }) => ($plain ? 'var(--accent)' : 'inherit')};
  }
  &[aria-expanded='true'] {
    ${({ $plain }) => ($plain ? 'color: var(--accent);' : 'background: var(--raised); border-color: var(--accent);')}
  }
  > span:first-of-type {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  @media (max-width: 480px) {
    gap: 8px;
    padding: 8px ${({ $plain }) => ($plain ? 0 : '9px')};
    font-size: ${({ $plain }) => ($plain ? '16px' : '14px')};
  }
`;

export const Icon = styled.img`
  flex: none;
  width: 28px;
  height: 28px;
  object-fit: contain;
  @media (max-width: 480px) {
    width: 24px;
    height: 24px;
  }
`;

export const Glyph = styled.svg`
  flex: none;
  width: 28px;
  height: 28px;
  padding: 2px;
  color: var(--accent);
  @media (max-width: 480px) {
    width: 24px;
    height: 24px;
  }
`;

export const Count = styled.span`
  margin-left: auto;
  color: var(--muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
`;

export const Evidence = styled.div`
  margin-top: 10px;
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--raised);
  p {
    font-size: 15px;
    font-weight: 600;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 20px;
  }
  a,
  button {
    padding: 6px 0;
    border: 0;
    background: none;
    color: var(--accent);
    font-size: 16px;
    text-align: left;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
  }
  a {
    display: inline-block;
  }
`;

export const Concepts = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 20px 48px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Concept = styled.div`
  min-width: 0;
`;

export const ConceptList = styled.ul`
  margin-top: 8px;
  li + li {
    border-top: 1px solid var(--border);
  }
`;
