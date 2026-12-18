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
  @media (max-width: 760px) {
    /* The drawing is about half the size here, so its lines need to be thicker */
    path {
      stroke-width: 2;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;
