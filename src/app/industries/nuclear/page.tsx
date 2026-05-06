import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NuclearHero from './components/NuclearHero';
import NuclearChallenges from './components/NuclearChallenges';
import NuclearSolution from './components/NuclearSolution';
import NuclearCTA from './components/NuclearCTA';

export default function NuclearPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <NuclearHero />
      <NuclearChallenges />
      <NuclearSolution />
      <NuclearCTA />
      <Footer />
    </main>
  );
}
