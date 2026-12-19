import React from 'react';
import { createRoot } from 'react-dom/client';

export function mount(container, context) {
  if (!(container instanceof HTMLElement)) {
    throw new Error('Consulting Opportunities mount requires a Host-owned container');
  }
  if (context?.contractVersion !== 1) {
    throw new Error('Consulting Opportunities requires Remote Mount Contract V1');
  }

  const root = createRoot(container);
  let unmounted = false;

  root.render(
    <main style={{ fontFamily: 'system-ui' }}>
      <h1>Consulting Opportunities</h1>
      <p>{`${context.applicationId}:${context.contributionId}`}</p>
      <button
        type="button"
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent('consulting-opportunities:mounted'),
          )
        }
      >
        Consulting Opportunities
      </button>
    </main>,
  );

  return {
    unmount() {
      if (unmounted) return;
      unmounted = true;
      root.unmount();
    },
  };
}
