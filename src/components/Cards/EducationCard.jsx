import React from 'react';
import styled from 'styled-components';
import { imageUrl, Logo } from '../common/ui';

const Card = styled.article`
  padding: 26px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  @media (max-width: 480px) {
    padding: 20px;
  }
`;

const Top = styled.div`
  display: flex;
  gap: 16px;
`;

const School = styled.h3`
  font-size: 20px;
  font-weight: 700;
`;

const Degree = styled.p`
  margin-top: 5px;
  line-height: 1.4;
`;

const Meta = styled.p`
  margin-top: 16px;
  font-weight: 600;
  span {
    color: var(--muted);
    font-weight: 400;
  }
`;

const Credential = styled.a`
  display: inline-block;
  margin-top: 10px;
  font-weight: 600;
`;

const Desc = styled.p`
  margin-top: 4px;
`;

const Topics = styled.p`
  margin-top: 10px;
  color: var(--muted);
  font-size: 15px;
`;

const EducationCard = ({ education }) => {
  const { id, img, school, degree, date, grade, desc, topics, credentialUrl } = education;
  return (
    <Card id={`education-${id}`}>
      <Top>
        <Logo src={imageUrl(img)} alt="" width="56" height="56" loading="lazy" />
        <div>
          <School>{school}</School>
          <Degree>{degree}</Degree>
        </div>
      </Top>
      <Meta>
        {grade}
        {date && <span>, {date}</span>}
      </Meta>
      <Desc>{desc}</Desc>
      <Topics>{topics.join(', ')}</Topics>
      {credentialUrl && (
        <Credential href={credentialUrl} target="_blank" rel="noreferrer">
          View the certificate
        </Credential>
      )}
    </Card>
  );
};

export default EducationCard;
