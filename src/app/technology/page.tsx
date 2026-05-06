import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TechnologyHero from '@/app/technology/components/TechnologyHero';
import RheaOverview from '@/app/technology/components/RheaOverview';
import OptimizationProcess from '@/app/technology/components/OptimizationProcess';
import TechAdvantages from '@/app/technology/components/TechAdvantages';
import TechCTA from '@/app/technology/components/TechCTA';

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <TechnologyHero />
      <RheaOverview />
      <OptimizationProcess />
      <TechAdvantages />
      <TechCTA />
      <Footer />
    </main>
  );
}