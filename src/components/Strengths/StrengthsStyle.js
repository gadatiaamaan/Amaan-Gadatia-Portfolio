import styled from 'styled-components';

export const Groups = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px 32px;
  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 20px;
  }
`;

// Holds one example at a time, so the section stays short
export const Example = styled.div`
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--raised);
  h4 {
    font-size: 16px;
    font-weight: 600;
  }
  p {
    font-size: 16px;
  }
`;
