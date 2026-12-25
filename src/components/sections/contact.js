import React, { useRef } from 'react';
import styled from 'styled-components';
import { revealOptions, profile } from '@config';
import useScrollReveal from '@utils/useScrollReveal';

const StyledContactSection = styled.section`
  max-width: 600px;
  margin: 0 auto 100px;
  text-align: center;

  @media (max-width: 768px) {
    margin: 0 auto 50px;
  }

  .overline {
    display: block;
    margin-bottom: 20px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;

    &:before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &:after {
      display: none;
    }
  }

  .title {
    font-size: clamp(40px, 5vw, 60px);
  }

  .phone-link {
    ${({ theme }) => theme.mixins.inlineLink};
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }
`;

const Contact = () => {
  const revealContainer = useRef(null);

  useScrollReveal(reveal => {
    reveal(revealContainer.current, revealOptions());
  });

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="numbered-heading overline">What’s Next?</h2>

      <h2 className="title">Get In Touch</h2>

      <p>
        You can reach me by email or by phone at{' '}
        <a className="phone-link" href={profile.phoneHref}>
          {profile.phone}
        </a>
        .
      </p>

      <a className="email-link" href={`mailto:${profile.email}`}>
        Email me
      </a>
    </StyledContactSection>
  );
};

export default Contact;
