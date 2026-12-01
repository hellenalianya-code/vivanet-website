import { useEffect } from 'react';
import { RouterProvider, usePath } from './router';
import { resolve } from './routes';
import Layout from './components/Layout';

function Current() {
  const path = usePath();
  const { page, meta } = resolve(path);
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [meta.title, meta.description]);
  return <Layout>{page}</Layout>;
}

export default function App({ path }: { path: string }) {
  return (
    <RouterProvider initialPath={path}>
      <Current />
    </RouterProvider>
  );
}
