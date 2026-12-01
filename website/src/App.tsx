import { useEffect } from 'react';
import { RouterProvider, usePath } from './router';
import { resolve } from './routes';
import Layout from './components/Layout';
import { SERVICES } from './content';
import { trackPage } from './lib/connect';

/** Reading order: home, then the six services in order, then contact. */
const rank = (path: string) => {
  if (path === '/') return -1;
  const i = SERVICES.findIndex((s) => `/${s.slug}` === path);
  return i >= 0 ? i : 99;
};

function Current() {
  const path = usePath();
  const { page, meta } = resolve(path);
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [meta.title, meta.description]);
  useEffect(() => trackPage(path), [path]); // anonymous page-view count for the admin
  return <Layout>{page}</Layout>;
}

export default function App({ path }: { path: string }) {
  return (
    <RouterProvider initialPath={path} rank={rank}>
      <Current />
    </RouterProvider>
  );
}
