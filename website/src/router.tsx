// A small client-side router: path -> page, with real <a href> links that work without JavaScript
// (every route is also pre-rendered to its own index.html at build time).
import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

const PathContext = createContext<{ path: string; navigate: (to: string) => void }>({ path: '/', navigate: () => {} });

export const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';

type ViewTransitionDoc = Document & { startViewTransition?: (cb: () => void) => unknown };

/**
 * Change page inside a View Transition when the browser supports it (Edge, Chrome, Safari 18+),
 * so the old page slides out and the new one slides in. Elsewhere the change is instant.
 * `dir` ("forward" | "back") is put on <html data-nav> for the CSS to pick the slide direction.
 */
function transition(apply: () => void, dir: 'forward' | 'back') {
  const doc = document as ViewTransitionDoc;
  document.documentElement.dataset.nav = dir;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (doc.startViewTransition && !reduced) doc.startViewTransition(apply);
  else apply();
}

export function RouterProvider({
  initialPath,
  rank = () => 0,
  children,
}: {
  initialPath: string;
  /** Position of a page in reading order, used to decide whether a transition slides forward or back. */
  rank?: (path: string) => number;
  children: ReactNode;
}) {
  const [path, setPath] = useState(normalise(initialPath));

  useEffect(() => {
    const onPop = () => {
      const next = normalise(window.location.pathname);
      setPath((cur) => {
        if (cur !== next) transition(() => flushSync(() => setPath(next)), rank(next) >= rank(cur) ? 'forward' : 'back');
        return cur;
      });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (to: string) => {
    const [pathname, hash] = to.split('#');
    const next = normalise(pathname || path);
    if (next === path) {
      if (hash) document.getElementById(hash)?.scrollIntoView();
      else window.scrollTo({ top: 0 });
      return;
    }
    window.history.pushState({}, '', to);
    transition(
      () => {
        flushSync(() => setPath(next));
        const target = hash && document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
      rank(next) >= rank(path) ? 'forward' : 'back',
    );
  };

  return <PathContext.Provider value={{ path, navigate }}>{children}</PathContext.Provider>;
}

export const usePath = () => useContext(PathContext).path;
export const useNavigate = () => useContext(PathContext).navigate;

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
