import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ResearchHero from '@/app/research/components/ResearchHero';
import ResearchAreas from '@/app/research/components/ResearchAreas';
import CollaborationModels from '@/app/research/components/CollaborationModels';
import GrantHistory from '@/app/research/components/GrantHistory';
import ResearchCTA from '@/app/research/components/ResearchCTA';

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ResearchHero />
      <ResearchAreas />
      <CollaborationModels />
      <GrantHistory />
      <ResearchCTA />
      <Footer />
    </main>
  );
}