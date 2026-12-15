import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { jumpToTop, scrollTo } from './smoothScroll';

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} });

export const normalizePath = (path: string) => {
  const p = path.split('?')[0].split('#')[0];
  if (!p) return '/';
  const withSlash = p.startsWith('/') ? p : `/${p}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : withSlash;
};

/** Minimal history-API router: real URLs, back/forward support, no dependency. */
export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const pathRef = useRef(path);
  pathRef.current = path;

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = normalizePath(to);
    if (next === pathRef.current) return;
    window.history.pushState({}, '', next);
    pathRef.current = next;
    setPath(next);
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

export const useRouter = () => useContext(RouterContext);

/**
 * Returns a click handler that understands both same-page anchors ("#faq")
 * and cross-page links ("/pricing#faq").
 */
export function useNav() {
  const { path, navigate } = useRouter();

  return useCallback(
    (href: string) => {
      if (href.startsWith('#')) {
        scrollTo(href, -90);
        return;
      }

      const [rawPath, hash] = href.split('#');
      const target = normalizePath(rawPath || '/');

      if (target === path) {
        if (hash) scrollTo(`#${hash}`, -90);
        else jumpToTop();
        return;
      }

      navigate(target);
      if (hash) {
        // let the new page mount before chasing the anchor
        window.setTimeout(() => scrollTo(`#${hash}`, -90), 260);
      }
    },
    [path, navigate],
  );
}
