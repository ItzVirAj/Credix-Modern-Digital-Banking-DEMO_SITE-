import React from 'react';
import { Hero } from '../Hero';
import { LogoMarquee } from '../LogoMarquee';
import { FeatureGrid } from '../FeatureGrid';
import { ScrollStatement } from '../ScrollStatement';
import { ShowcasePinned } from '../ShowcasePinned';
import { StatsStrip } from '../StatsStrip';
import { HowItWorks } from '../HowItWorks';
import { Testimonials } from '../Testimonials';
import { CtaBanner } from '../CtaBanner';
import { useOpenAccount } from '../AppShell';

export const Home: React.FC = () => {
  const openAccount = useOpenAccount();

  return (
    <>
      <Hero onOpenAccount={openAccount} />
      <LogoMarquee />
      <ScrollStatement
        id="manifesto"
        text="Banking shouldn’t feel like paperwork with a login screen. It should feel like infrastructure that disappears, and a balance sheet you can actually read."
      />
      <FeatureGrid />
      <ShowcasePinned />
      <StatsStrip />
      <HowItWorks />
      <Testimonials />
      <CtaBanner onGetStarted={() => openAccount()} />
    </>
  );
};
