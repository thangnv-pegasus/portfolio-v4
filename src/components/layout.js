'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { Loader, Nav, Social, Email, Footer } from '@components';
import { usePrefersReducedMotion } from '@hooks';

const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

function PageShell({ children, isHome, navLinks, resumeLabel }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [introFinished, setIntroFinished] = useState(false);
  const isLoading = isHome && !prefersReducedMotion && !introFinished;

  useEffect(() => {
    if (isLoading) return;
    const frame = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const element = document.getElementById(hash);
        element?.scrollIntoView();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [isLoading]);

  useEffect(() => {
    function openExternalLink(event) {
      const anchor = event.target.closest?.('a[href]');
      if (
        anchor &&
        ['http:', 'https:'].includes(anchor.protocol) &&
        anchor.origin !== window.location.origin
      ) {
        anchor.target = '_blank';
        anchor.relList.add('noopener', 'noreferrer');
      }
    }

    document.addEventListener('click', openExternalLink, true);
    document.addEventListener('auxclick', openExternalLink, true);
    return () => {
      document.removeEventListener('click', openExternalLink, true);
      document.removeEventListener('auxclick', openExternalLink, true);
    };
  }, []);

  return (
    <div id="root">
      {isLoading && <Loader finishLoading={() => setIntroFinished(true)} />}
      <StyledContent inert={isLoading}>
        <a className="skip-to-content" href="#content">
          Skip to Content
        </a>
        <Nav isHome={isHome} navLinks={navLinks} resumeLabel={resumeLabel} />
        <Social isHome={isHome} />
        <Email isHome={isHome} />
        <div id="content" tabIndex={-1}>
          {children}
          <Footer />
        </div>
      </StyledContent>
    </div>
  );
}

export default function Layout({ children, navLinks, resumeLabel }) {
  const pathname = usePathname();
  return (
    <PageShell key={pathname} isHome={pathname === '/'} navLinks={navLinks} resumeLabel={resumeLabel}>
      {children}
    </PageShell>
  );
}
