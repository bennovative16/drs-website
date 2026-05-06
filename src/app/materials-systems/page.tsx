import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MaterialsHero from './components/MaterialsHero';
import MaterialsSystems from './components/MaterialsSystems';
import MaterialsSelectionGuide from './components/MaterialsSelectionGuide';
import MaterialsCTA from './components/MaterialsCTA';

export default function MaterialsSystemsPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <MaterialsHero />
      <MaterialsSystems />
      <MaterialsSelectionGuide />
      <MaterialsCTA />
      <Footer />
    </main>
  );
}
