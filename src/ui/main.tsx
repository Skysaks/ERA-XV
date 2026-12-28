import React from 'react';
import { createRoot } from 'react-dom/client';
import { captureInstallPrompt } from '../shell/install';
import { isSite, registerSite } from '../shell/pwa';
import { App } from './App';

if (isSite()) captureInstallPrompt();
registerSite();

const el = document.getElementById('root');
if (el) createRoot(el).render(<App />);
