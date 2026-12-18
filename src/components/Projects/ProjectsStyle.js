import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const MoreTitle = styled.h3`
  margin: 44px 0 10px;
  font-size: 22px;
  font-weight: 700;
`;

export const More = styled.ul`
  li {
    border-top: 1px solid var(--border);
  }
`;

export const Row = styled.button`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) 130px;
  gap: 4px 24px;
  align-items: baseline;
  width: 100%;
  padding: 15px 0;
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
    font-size: 16px;
    font-style: normal;
  }
  em {
    font-size: 15px;
    text-align: right;
  }
  &:hover strong {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
    em {
      text-align: left;
    }
  }
`;
