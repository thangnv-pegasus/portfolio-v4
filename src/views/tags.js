'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

const StyledTagsContainer = styled.main`
  max-width: 1000px;

  h1 {
    margin-bottom: 50px;
  }
  ul {
    color: var(--light-slate);

    li {
      font-size: var(--fz-xxl);

      a {
        color: var(--light-slate);

        .count {
          color: var(--slate);
          font-family: var(--font-mono);
          font-size: var(--fz-md);
        }
      }
    }
  }
`;

const TagsPage = ({ tags }) => (
  <StyledTagsContainer>
    <span className="breadcrumb">
      <span className="arrow">&larr;</span>
      <Link href="/pensieve">All memories</Link>
    </span>

    <h1>Tags</h1>
    <ul className="fancy-list">
      {tags.map(tag => (
        <li key={tag.name}>
          <Link href={`/pensieve/tags/${tag.slug}/`} className="inline-link">
            {tag.name} <span className="count">({tag.count})</span>
          </Link>
        </li>
      ))}
    </ul>
  </StyledTagsContainer>
);

export default TagsPage;
