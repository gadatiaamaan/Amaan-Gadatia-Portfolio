import styled from 'styled-components';

export const Form = styled.form`
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  @media (max-width: 560px) {
    padding: 18px;
  }
`;

export const Field = styled.label`
  display: block;
  font-size: 15px;
  font-weight: 600;
  textarea {
    display: block;
    width: 100%;
    min-height: 190px;
    margin-top: 8px;
    padding: 13px 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--bg);
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
    resize: vertical;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  margin-top: 16px;
`;

export const Note = styled.p`
  color: var(--muted);
  font-size: 15px;
  &:not(:empty) {
    margin-top: 10px;
  }
  ${Actions} > & {
    margin-top: 0;
  }
`;

export const Results = styled.div`
  margin-top: 36px;
`;

export const ResultTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  scroll-margin-top: 96px;
  &:focus {
    outline: none;
  }
  h4& {
    margin-top: 28px;
    font-size: 19px;
  }
`;

export const Summary = styled.p`
  max-width: 68ch;
  margin-top: 10px;
  font-size: 18px;
`;

export const List = styled.ul`
  margin-top: 10px;
`;

export const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr);
  gap: 2px 24px;
  padding: 12px 0;
  border-top: 1px solid var(--border);
  line-height: 1.45;
  p {
    color: var(--muted);
  }
  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Sources = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  a,
  button {
    display: inline-block;
    padding: 4px 0;
    border: 0;
    background: none;
    color: var(--accent);
    font-size: 16px;
    text-align: left;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
  }
`;

export const Gaps = styled.p`
  margin: 24px 0 8px;
`;
