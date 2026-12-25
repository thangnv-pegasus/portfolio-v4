import React, { useRef } from 'react';
import Image from 'next/image';
import portrait from '@/images/me.jpg';
import styled from 'styled-components';
import { revealOptions } from '@config';
import useScrollReveal from '@utils/useScrollReveal';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--green);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      display: block;
      height: auto;
      position: relative;
      border-radius: var(--border-radius);
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--green);
      top: 14px;
      left: 14px;
      z-index: -1;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);

  useScrollReveal(reveal => {
    reveal(revealContainer.current, revealOptions());
  });

  const skills = [
    'JavaScript',
    'TypeScript',
    'React / Next.js',
    'Vue.js',
    'Node.js',
    'PHP / Laravel',
    'MySQL / PostgreSQL',
    'Docker',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              I’m a full-stack developer with over two years of experience building enterprise web
              applications. I specialize in React, Next.js, and TypeScript and also build back-end
              features with Node.js, Laravel, and SQL.
            </p>
            <p>
              I’m interested in how systems integrate, how data moves securely between them, and how
              reusable components help teams build consistently. I aim to become a solution architect
              and design secure, scalable systems that meet business needs.
            </p>
            <p>
              I studied Information Technology at Ha Noi National University of Education from
              October 2020 to April 2026 and earned a GPA of 3.04/4.0.
            </p>
            <p>Some technologies I’ve worked with:</p>
          </div>

          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <Image src={portrait} alt="Sample portrait" className="img" placeholder="blur" />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
