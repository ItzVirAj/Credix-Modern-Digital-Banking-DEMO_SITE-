import React from 'react';
import { AppShell } from './components/AppShell';
import { Routes } from './Routes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AccountModal } from './components/AccountModal';
import { RouterProvider } from './lib/router';
import type { AccountTier } from './types';

export default function App() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [tier, setTier] = React.useState<AccountTier | undefined>();
  const [email, setEmail] = React.useState('');

  const openAccount = React.useCallback((t?: AccountTier, e?: string) => {
    setTier(t);
    setEmail(e ?? '');
    setModalOpen(true);
  }, []);

  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-ink text-paper antialiased selection:bg-[#3b6dff] selection:text-white">
        <Navbar onOpenAccount={(t) => openAccount(t)} />
        <main className="flex-1">
          <AppShell onOpenAccount={openAccount}>
            <Routes />
          </AppShell>
        </main>
        <Footer />
        <AccountModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          initialEmail={email}
          initialTier={tier}
        />
      </div>
    </RouterProvider>
  );
}
