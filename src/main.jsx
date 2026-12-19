import React from 'react';
import { createRoot } from 'react-dom/client';
import { mount } from './mount.jsx';

const container = document.createElement('div');
document.getElementById('root').append(container);

mount(container, {
  contractVersion: 1,
  remoteKey: 'consultingOpportunities',
  applicationId: 'consulting-opportunities',
  contributionId: 'consulting-opportunities-main',
  slotId: 'application.main',
});
