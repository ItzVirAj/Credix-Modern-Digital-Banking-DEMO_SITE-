import React, { createContext, useContext } from 'react';
import type { AccountTier } from '../types';

type OpenAccount = (tier?: AccountTier, email?: string) => void;

const AccountContext = createContext<OpenAccount>(() => {});

export const AppShell: React.FC<{ onOpenAccount: OpenAccount; children: React.ReactNode }> = ({
  onOpenAccount,
  children,
}) => (
  <AccountContext.Provider value={onOpenAccount}>{children}</AccountContext.Provider>
);

export const useOpenAccount = () => useContext(AccountContext);
