import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Usado solo por scripts/prerender.mjs durante el build.
export function render(page) {
  return renderToString(<App page={page} />);
}
