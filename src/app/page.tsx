import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import EngineeringProcessSection from '@/app/components/EngineeringProcessSection';
import CoreCapabilitiesSection from '@/app/components/CoreCapabilitiesSection';
import IndustriesSection from '@/app/components/IndustriesSection';
import HomeCTASection from '@/app/components/HomeCTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <EngineeringProcessSection />
      <CoreCapabilitiesSection />
      <IndustriesSection />
      <HomeCTASection />
      <Footer />
    </main>
  );
}