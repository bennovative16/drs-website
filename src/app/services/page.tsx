import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesHero from '@/app/services/components/ServicesHero';
import ProgramCards from '@/app/services/components/ProgramCards';
import CommercializationTimeline from '@/app/services/components/CommercializationTimeline';
import ServicesCTA from '@/app/services/components/ServicesCTA';

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ServicesHero />
      <ProgramCards />
      <CommercializationTimeline />
      <ServicesCTA />
      <Footer />
    </main>
  );
}