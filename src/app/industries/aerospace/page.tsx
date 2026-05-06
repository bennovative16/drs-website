import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AerospaceHero from './components/AerospaceHero';
import AerospaceChallenges from './components/AerospaceChallenges';
import AerospaceAdvantage from './components/AerospaceAdvantage';
import AerospaceCTA from './components/AerospaceCTA';

export default function AerospacePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <AerospaceHero />
      <AerospaceChallenges />
      <AerospaceAdvantage />
      <AerospaceCTA />
      <Footer />
    </main>
  );
}
