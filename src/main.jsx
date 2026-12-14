import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { pageFromPath } from './seo/pages.js';

const root = document.getElementById('root');
// El build ya dejo el HTML de la pagina: se "hidrata". En desarrollo (sin HTML previo) se monta normal.
const page = root.dataset.page || pageFromPath(window.location.pathname);
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
