import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProcessHero from './components/ProcessHero';
import ProcessCapabilities from './components/ProcessCapabilities';
import ProcessMethodology from './components/ProcessMethodology';
import ProcessCTA from './components/ProcessCTA';

export default function ProcessInnovationPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ProcessHero />
      <ProcessCapabilities />
      <ProcessMethodology />
      <ProcessCTA />
      <Footer />
    </main>
  );
}
