import styled, { keyframes } from 'styled-components';

export const Container = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 40px 24px 0;
  @media (max-width: 700px) {
    padding: 32px 18px 0;
  }
`;

export const Hero = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  align-items: center;
  gap: 64px;
  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr) 260px;
    gap: 32px;
  }
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`;

export const Copy = styled.div`
  min-width: 0;
`;

const pulse = keyframes`
  70%, 100% { box-shadow: 0 0 0 9px transparent; }
`;

// The job search banner, the first thing on the page
export const Status = styled.div`
  position: relative;
  max-width: 620px;
  padding: 16px 20px 16px 44px;
  border: 1px solid var(--good);
  border-radius: 12px;
  background: color-mix(in srgb, var(--good) 9%, var(--bg));
  font-size: 16px;
  line-height: 1.5;
  &::before {
    content: '';
    position: absolute;
    top: 24px;
    left: 20px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: var(--good);
    box-shadow: 0 0 0 0 var(--good);
    animation: ${pulse} 2s ease-out infinite;
  }
  strong {
    display: block;
    font-family: var(--heading);
    font-size: clamp(19px, 2vw, 21px);
    font-weight: 700;
    line-height: 1.3;
  }
  p {
    margin-top: 4px;
  }
  a {
    display: inline-block;
    margin-top: 6px;
    font-weight: 600;
    text-underline-offset: 4px;
  }
  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none;
    }
  }
`;

export const Name = styled.h1`
  margin-top: 22px;
  font-size: clamp(40px, 6.2vw, 68px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.02;
`;

export const Role = styled.p`
  min-height: 1.4em;
  margin-top: 12px;
  color: var(--accent);
  font-family: var(--heading);
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 600;
  line-height: 1.4;
`;

const blink = keyframes`
  50% { opacity: 0; }
`;

export const Cursor = styled.span`
  display: inline-block;
  width: 2px;
  height: 0.95em;
  margin-left: 4px;
  vertical-align: -0.12em;
  background: currentColor;
  animation: ${blink} 1.1s steps(1) infinite;
`;

export const Summary = styled.p`
  max-width: 56ch;
  margin-top: 14px;
  color: var(--muted);
  font-size: 18px;
`;

export const Credentials = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 14px 32px;
  margin-top: 24px;
  a {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.35;
    text-decoration: none;
  }
  strong {
    display: block;
    color: var(--text);
    font-size: 16px;
    font-weight: 600;
  }
  a:hover strong {
    color: var(--accent);
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    a {
      padding-inline: 10px;
    }
  }
`;

export const Portrait = styled.div`
  position: relative;
  @media (max-width: 760px) {
    order: -1;
    justify-self: center;
    width: 190px;
    margin: 26px 0 22px;
  }
`;

export const Photo = styled.img`
  position: relative;
  width: 100%;
  height: auto;
  border-radius: 50%;
  border: 3px solid var(--primary);
`;

export const Metrics = styled.dl`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 28px;
  margin-top: 36px;
  padding: 24px 0;
  border-block: 1px solid var(--border);
  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
  }
  dd {
    font-family: var(--heading);
    font-size: clamp(30px, 3.2vw, 38px);
    white-space: nowrap;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }
  dt {
    max-width: 30ch;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.45;
  }
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 18px;
    margin-top: 40px;
    div:first-child {
      grid-column: 1 / -1;
    }
  }
`;
