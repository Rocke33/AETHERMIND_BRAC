import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/app.css';
import { App } from './App';

// Progressive enhancement polyfill for Popover API in older browsers
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  const s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
  document.head.appendChild(s);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
