import styled from 'styled-components';

export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 40px;
  padding: 12px 0;
  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding: 4px 0;
  }
`;

export const Item = styled.li`
  h4 {
    font-size: 17px;
    font-weight: 600;
  }
  p {
    color: var(--muted);
  }
  /* The links continue the sentence, which keeps the list short */
  p,
  ul,
  li {
    display: inline;
    font-size: 16px;
    line-height: 1.5;
  }
  p::after {
    content: ' ';
  }
  li {
    margin-right: 10px;
  }
  li a,
  li button {
    padding: 0;
  }
`;
