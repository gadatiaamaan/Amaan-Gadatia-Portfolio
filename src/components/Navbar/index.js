import React, { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { HiMoon, HiSun } from 'react-icons/hi';
import { Bio } from '../../data/constants';
import { sections } from '../../data/sections';
import { Header, Bar, Brand, Links, NavLink, IconButton, Actions, ResumeLink, MenuButton } from './NavbarStyled';

// Highlights the nav link for the section currently on screen
const useActiveSection = () => {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ['aboutme', ...sections.map(({ id }) => id)].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return active;
};

function Navbar() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark');
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  const changeTheme = () => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (error) {
      // Storage can be blocked; the theme still changes for this visit
    }
    setTheme(nextTheme);
  };

  return (
    <Header onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}>
      <Bar>
        <Brand href="#aboutme" onClick={() => setIsOpen(false)}>Amaan Gadatia</Brand>
        <Links id="site-nav" aria-label="Main" $open={isOpen}>
          {sections.map(({ id, label }) => (
            <NavLink
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </Links>
        <Actions>
          <IconButton type="button" onClick={changeTheme} aria-label={`Switch to ${nextTheme} theme`}>
            {theme === 'dark' ? <HiSun size={20} /> : <HiMoon size={20} />}
          </IconButton>
          <ResumeLink href={Bio.resume} target="_blank" rel="noreferrer">Resume</ResumeLink>
          <MenuButton
            type="button"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-controls="site-nav"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </MenuButton>
        </Actions>
      </Bar>
    </Header>
  );
}

export default Navbar;
