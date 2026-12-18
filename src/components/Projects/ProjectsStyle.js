import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`;

export const MoreTitle = styled.h3`
  margin: 36px 0 10px;
  font-size: 22px;
  font-weight: 700;
`;

export const More = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 40px;
  li {
    border-top: 1px solid var(--border);
  }
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Row = styled.button`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2px 16px;
  align-content: start;
  align-items: baseline;
  width: 100%;
  height: 100%;
  padding: 13px 0;
  border: 0;
  background: none;
  text-align: left;
  line-height: 1.4;
  strong {
    font-weight: 600;
  }
  span,
  em {
    color: var(--muted);
    font-size: 15px;
    font-style: normal;
  }
  span {
    grid-column: 1 / -1;
  }
  &:hover strong {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

export const MoreActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
`;
