import React from 'react';
import { useRouter } from './lib/router';
import { Home } from './components/pages/Home';
import { Product } from './components/pages/Product';
import { Pricing } from './components/pages/Pricing';
import { Company } from './components/pages/Company';
import { Journal } from './components/pages/Journal';
import { Article } from './components/pages/Article';
import { Contact } from './components/pages/Contact';
import { Legal } from './components/pages/Legal';
import { NotFound } from './components/pages/NotFound';
import { PageTransition } from './components/PageTransition';

const routes: Record<string, React.FC> = {
  '/': Home,
  '/product': Product,
  '/pricing': Pricing,
  '/company': Company,
  '/journal': Journal,
  '/contact': Contact,
  '/legal': Legal,
};

/** Resolves the current path to a page component. */
export const Routes: React.FC = () => {
  const { path } = useRouter();

  const Page =
    routes[path] ??
    (path.startsWith('/journal/')
      ? () => <Article slug={path.replace('/journal/', '')} />
      : NotFound);

  return (
    <PageTransition path={path}>
      <Page />
    </PageTransition>
  );
};
