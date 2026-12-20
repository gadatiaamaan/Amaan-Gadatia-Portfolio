import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import IntroductionBgAnimation from '../IntroductionBgAnimation';
import { Bio, credentials, metrics } from '../../data/constants';
import { ButtonLink, imageUrl, Logo } from '../common/ui';
import { Container, Hero, Copy, Status, Place, Name, Role, Cursor, Summary, Credentials, Actions, Portrait, Photo, Metrics } from './IntroductionStyle';

// Types and deletes each role in turn; shows only the first when motion is reduced
const useTypedRole = (roles) => {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let role = 0;
    let length = roles[0].length;
    let deleting = true;
    let timer;
    const step = () => {
      length += deleting ? -1 : 1;
      let delay = deleting ? 35 : 70;
      if (deleting && length === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
      } else if (!deleting && length === roles[role].length) {
        deleting = true;
        delay = 2200;
      }
      setText(roles[role].slice(0, length));
      timer = setTimeout(step, delay);
    };
    timer = setTimeout(step, 2800);
    return () => clearTimeout(timer);
  }, [roles]);
  return text;
};

const TypedRole = () => {
  const text = useTypedRole(Bio.roles);
  return (
    <Role>
      <span className="sr-only">{Bio.roles[0]}</span>
      <span aria-hidden="true">{text}<Cursor /></span>
    </Role>
  );
};

const Introduction = () => (
  <Container id="aboutme">
    <Hero>
      <Copy>
        <Status>
          <strong>{Bio.status}</strong>
          <p>
            <Place>
              <FaMapMarkerAlt size={14} aria-hidden="true" />
              <span className="sr-only">Location: </span>{Bio.location}
            </Place>{' '}
            {Bio.workAuthorization}. {Bio.openTo}. <a href="#contactme">Contact me</a>
          </p>
        </Status>
        <Name>
          {Bio.name}, {Bio.credential}
        </Name>
        <TypedRole />
        <Summary>{Bio.description}</Summary>
        <Credentials>
          {credentials.map(({ id, img, title, detail }) => (
            <li key={id}>
              <a href={`#education-${id}`}>
                <Logo src={imageUrl(img)} alt="" width="56" height="56" />
                <span>
                  <strong>{title}</strong>
                  {detail}
                </span>
              </a>
            </li>
          ))}
        </Credentials>
        <Actions>
          <ButtonLink $primary href={Bio.resume} target="_blank" rel="noreferrer">View my resume</ButtonLink>
          <ButtonLink href="#match">Check job match</ButtonLink>
          <ButtonLink href={Bio.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin size={18} aria-hidden="true" /> LinkedIn
          </ButtonLink>
          <ButtonLink href={Bio.github} target="_blank" rel="noreferrer">
            <FaGithub size={18} aria-hidden="true" /> GitHub
          </ButtonLink>
        </Actions>
      </Copy>
      <Portrait>
        <IntroductionBgAnimation />
        <Photo src={imageUrl('profile.webp')} alt="Amaan Gadatia" width="800" height="800" />
      </Portrait>
    </Hero>
    <Metrics>
      {metrics.map(({ value, label }) => (
        <div key={value}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </Metrics>
  </Container>
);

export default Introduction;
