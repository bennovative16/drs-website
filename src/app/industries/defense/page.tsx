import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DefenseHero from './components/DefenseHero';
import DefenseChallenges from './components/DefenseChallenges';
import DefenseSolutions from './components/DefenseSolutions';
import DefenseCTA from './components/DefenseCTA';

export default function DefensePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <DefenseHero />
      <DefenseChallenges />
      <DefenseSolutions />
      <DefenseCTA />
      <Footer />
    </main>
  );
}
