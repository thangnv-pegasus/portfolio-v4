'use client';

import React from 'react';
import Link from 'next/link';
import kebabCase from 'lodash.kebabcase';
import styled from 'styled-components';

const StyledTagsContainer = styled.main`
  max-width: 1000px;

  a {
    ${({ theme }) => theme.mixins.inlineLink};
  }

  h1 {
    ${({ theme }) => theme.mixins.flexBetween};
    margin-bottom: 50px;

    a {
      font-size: var(--fz-lg);
      font-weight: 400;
    }
  }

  ul {
    li {
      font-size: 24px;
      h2 {
        font-size: inherit;
        margin: 0;
        a {
          color: var(--light-slate);
        }
      }
      .subtitle {
        color: var(--slate);
        font-size: var(--fz-sm);

        .tag {
          margin-right: 10px;
        }
      }
    }
  }
`;

const TagTemplate = ({ tag, posts }) => {
  return (
    <StyledTagsContainer>
      <span className="breadcrumb">
        <span className="arrow">&larr;</span>
        <Link href="/pensieve">All memories</Link>
      </span>

      <h1>
        <span>#{tag}</span>
        <span>
          <Link href="/pensieve/tags">View all tags</Link>
        </span>
      </h1>

      <ul className="fancy-list">
        {posts.map(({ frontmatter }) => {
          const { title, slug, date, tags } = frontmatter;
          return (
            <li key={slug}>
              <h2>
                <Link href={slug}>{title}</Link>
              </h2>
              <p className="subtitle">
                <time>
                  {new Date(date).toLocaleDateString('en-US', {
                    timeZone: 'UTC',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                <span>&nbsp;&mdash;&nbsp;</span>
                {tags &&
                  tags.length > 0 &&
                  tags.map((tag, i) => (
                    <Link key={i} href={`/pensieve/tags/${kebabCase(tag)}/`} className="tag">
                      #{tag}
                    </Link>
                  ))}
              </p>
            </li>
          );
        })}
      </ul>
    </StyledTagsContainer>
  );
};

export default TagTemplate;
