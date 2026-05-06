import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ElectronicsHero from './components/ElectronicsHero';
import ElectronicsChallenges from './components/ElectronicsChallenges';
import ElectronicsTechnologies from './components/ElectronicsTechnologies';
import ElectronicsCTA from './components/ElectronicsCTA';

export default function ElectronicsPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ElectronicsHero />
      <ElectronicsChallenges />
      <ElectronicsTechnologies />
      <ElectronicsCTA />
      <Footer />
    </main>
  );
}
