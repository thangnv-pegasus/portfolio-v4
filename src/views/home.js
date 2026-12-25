'use client';

import React from 'react';
import styled from 'styled-components';
import { Hero, About, Jobs, Featured, Projects, Contact } from '@components';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const IndexPage = ({ jobs, featured, projects }) => (
  <StyledMainContainer className="fillHeight">
    <Hero />
    <About />
    <Jobs jobs={jobs} />
    <Featured projects={featured} />
    <Projects projects={projects} />
    <Contact />
  </StyledMainContainer>
);

export default IndexPage;
