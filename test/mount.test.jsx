// @vitest-environment jsdom

import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '../src/mount.jsx';

describe('Consulting Opportunities Remote mount contract', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it('mounts into the supplied Host container and unmounts idempotently', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const handle = mount(container, {
      contractVersion: 1,
      remoteKey: 'consultingOpportunities',
      applicationId: 'consulting-opportunities',
      contributionId: 'consulting-opportunities-main',
      slotId: 'application.main',
    });
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(container.textContent).toContain('Consulting Opportunities');
    expect(container.textContent).toContain(
      'consulting-opportunities:consulting-opportunities-main',
    );

    handle.unmount();
    handle.unmount();
    expect(container.childNodes).toHaveLength(0);
  });

  it('rejects an invalid contract context', () => {
    const container = document.createElement('div');
    expect(() => mount(container, { contractVersion: 2 })).toThrow(
      'Remote Mount Contract V1',
    );
  });
});
