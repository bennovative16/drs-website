import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ComponentHero from './components/ComponentHero';
import ComponentCategories from './components/ComponentCategories';
import ComponentProcess from './components/ComponentProcess';
import ComponentCTA from './components/ComponentCTA';

export default function ComponentEnablementPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ComponentHero />
      <ComponentCategories />
      <ComponentProcess />
      <ComponentCTA />
      <Footer />
    </main>
  );
}
