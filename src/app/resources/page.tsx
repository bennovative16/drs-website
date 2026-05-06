import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ResourcesHero from './components/ResourcesHero';
import Whitepapers from './components/Whitepapers';
import ApplicationNotes from './components/ApplicationNotes';
import CaseStudies from './components/CaseStudies';
import TechnicalInsights from './components/TechnicalInsights';
import ResourcesSubscribe from './components/ResourcesSubscribe';

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ResourcesHero />
      <Whitepapers />
      <ApplicationNotes />
      <CaseStudies />
      <TechnicalInsights />
      <ResourcesSubscribe />
      <Footer />
    </main>
  );
}
