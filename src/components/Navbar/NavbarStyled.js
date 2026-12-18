import styled from 'styled-components';

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
`;

export const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  max-width: 1160px;
  height: 68px;
  margin: 0 auto;
  padding: 0 24px;
  @media (max-width: 700px) {
    padding: 0 18px;
  }
  @media (max-width: 400px) {
    gap: 4px;
    padding-right: 4px;
  }
`;

export const Brand = styled.a`
  font-family: var(--heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-decoration: none;
  @media (max-width: 400px) {
    font-size: 17px;
  }
`;

export const Links = styled.nav`
  display: flex;
  gap: 4px;
  @media (max-width: 1080px) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 10px 18px 18px;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
  }
`;

export const NavLink = styled.a`
  padding: 8px 12px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  &:hover {
    color: var(--text);
  }
  &[aria-current] {
    color: var(--text);
    background: var(--raised);
  }
  @media (max-width: 1080px) {
    padding: 12px;
    font-size: 18px;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  @media (max-width: 400px) {
    gap: 0;
  }
`;

export const IconButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: var(--text);
  &:hover {
    background: var(--raised);
  }
`;

export const MenuButton = styled(IconButton)`
  display: none;
  @media (max-width: 1080px) {
    display: grid;
  }
`;

export const ResumeLink = styled.a`
  padding: 8px 16px;
  border-radius: 10px;
  background: var(--primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    background: var(--primary-hover);
  }
  @media (max-width: 400px) {
    padding: 8px 12px;
  }
`;
