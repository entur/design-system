/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Template } from '@entur/layout/beta';

import '@entur/tokens/styles';
import layoutBetaStyles from '@entur/layout/beta/styles?inline';

const readSidebar = () =>
  document.documentElement.getAttribute('data-uniformen-sidebar') ?? undefined;

// Uniformen's toggle flips the attribute on <html> and sends uniformen:sidebar
document
  .querySelector('[data-uniformen-sidebar-toggle]')
  ?.addEventListener('click', () => {
    document.documentElement.setAttribute(
      'data-uniformen-sidebar',
      readSidebar() === 'collapsed' ? 'expanded' : 'collapsed',
    );
    window.dispatchEvent(new Event('uniformen:sidebar'));
  });

function Fixture() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // CSS in a shadow root cannot see <html>, so the app repeats the state on the template
  const [sidebar, setSidebar] = useState(readSidebar);
  useEffect(() => {
    const update = () => setSidebar(readSidebar());
    window.addEventListener('uniformen:sidebar', update);
    return () => window.removeEventListener('uniformen:sidebar', update);
  }, []);
  return (
    <>
      <style>{layoutBetaStyles}</style>
      <Template.B2BApp data-uniformen-sidebar={sidebar}>
        <Template.B2BApp.Sidebar data-testid="sidebar">
          <a href="#oversikt">Oversikt</a>
          <button type="button" onClick={() => dialogRef.current?.showModal()}>
            Open dialog
          </button>
        </Template.B2BApp.Sidebar>
        <Template.B2BApp.Main>
          <h1>Shadow root</h1>
        </Template.B2BApp.Main>
      </Template.B2BApp>
      <dialog ref={dialogRef} aria-label="Dialog">
        <button type="button" onClick={() => dialogRef.current?.close()}>
          Close dialog
        </button>
      </dialog>
    </>
  );
}

// The shell renders in a shadow root, so the page's styles stay out of it
const shadowRoot = document
  .getElementById('shell')!
  .attachShadow({ mode: 'open' });
createRoot(shadowRoot).render(<Fixture />);
