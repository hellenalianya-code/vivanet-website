import type { ReactNode } from 'react';
import { SERVICES, serviceBySlug } from './content';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export type Meta = { title: string; description: string };

const SITE = 'Vivanet Solutions';

/** Every route that is pre-rendered to static HTML at build time. */
export const ROUTES = ['/', ...SERVICES.map((s) => `/${s.slug}`), '/contact'];

export function resolve(path: string): { page: ReactNode; meta: Meta } {
  if (path === '/') {
    return {
      page: <Home />,
      meta: {
        title: `${SITE} | AV, Video Conferencing, CCTV and Event AV in Nairobi`,
        description:
          'Vivanet Solutions designs, installs and supports video conferencing, unified communications, CCTV and event AV for organisations across Kenya. Westlands, Nairobi, since 2013.',
      },
    };
  }
  if (path === '/contact') {
    return {
      page: <Contact />,
      meta: { title: `Contact | ${SITE}, Nairobi`, description: 'Book a free site survey with Vivanet Solutions, Westlands, Nairobi.' },
    };
  }
  const service = serviceBySlug(path.slice(1));
  if (service) {
    return { page: <ServicePage service={service} />, meta: { title: `${service.name} | ${SITE}, Nairobi`, description: service.intro } };
  }
  return { page: <NotFound />, meta: { title: `Page not found | ${SITE}`, description: 'This page does not exist.' } };
}
