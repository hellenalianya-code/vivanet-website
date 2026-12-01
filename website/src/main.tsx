import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { watchClicks } from './lib/connect';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Pre-rendered pages arrive with HTML already in #root: hydrate them. In `npm run dev` the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// count Call / WhatsApp / Directions / survey-button taps for the admin (no-op until connected)
watchClicks();
