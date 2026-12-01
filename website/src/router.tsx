// A small client-side router: path -> page, with real <a href> links that work without JavaScript
// (every route is also pre-rendered to its own index.html at build time).
import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

const PathContext = createContext<{ path: string; navigate: (to: string) => void }>({ path: '/', navigate: () => {} });

export const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';

export function RouterProvider({ initialPath, children }: { initialPath: string; children: ReactNode }) {
  const [path, setPath] = useState(normalise(initialPath));

  useEffect(() => {
    const onPop = () => setPath(normalise(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to: string) => {
    const [pathname, hash] = to.split('#');
    if (normalise(pathname || path) === path && hash) {
      document.getElementById(hash)?.scrollIntoView();
      return;
    }
    window.history.pushState({}, '', to);
    setPath(normalise(pathname));
    window.scrollTo(0, 0);
  };

  return <PathContext.Provider value={{ path, navigate }}>{children}</PathContext.Provider>;
}

export const usePath = () => useContext(PathContext).path;

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { path, navigate } = useContext(PathContext);
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  const current = normalise(to.split('#')[0] || path) === path && !to.includes('#');
  return (
    <a href={to} onClick={handle} aria-current={current ? 'page' : undefined} {...rest}>
      {children}
    </a>
  );
}
