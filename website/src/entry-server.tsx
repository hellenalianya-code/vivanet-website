import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { resolve, ROUTES } from './routes';

export { ROUTES };

/** Renders one route to HTML for the build-time pre-render step. */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
  return { html, meta: resolve(path).meta };
}
export { COMPANY, SERVICES, serviceBySlug } from './content';
