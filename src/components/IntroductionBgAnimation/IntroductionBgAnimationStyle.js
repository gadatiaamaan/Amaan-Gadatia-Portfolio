import styled from 'styled-components';

// Centers the animated lines behind the portrait
export const Div = styled.div`
  position: absolute;
  inset: -22%;
  pointer-events: none;
  svg {
    width: 100%;
    height: 100%;
  }
  @media (max-width: 760px), (prefers-reduced-motion: reduce) {
    display: none;
  }
`;
