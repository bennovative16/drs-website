import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IndustrialHero from './components/IndustrialHero';
import IndustrialChallenges from './components/IndustrialChallenges';
import IndustrialCorrosion from './components/IndustrialCorrosion';
import IndustrialCTA from './components/IndustrialCTA';

export default function IndustrialPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <IndustrialHero />
      <IndustrialChallenges />
      <IndustrialCorrosion />
      <IndustrialCTA />
      <Footer />
    </main>
  );
}
