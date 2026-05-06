import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/app/about/components/AboutHero';
import MissionVision from '@/app/about/components/MissionVision';
import CompanyStory from '@/app/about/components/CompanyStory';
import CoreValues from '@/app/about/components/CoreValues';
import CertificationsPartnerships from '@/app/about/components/CertificationsPartnerships';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <AboutHero />
      <MissionVision />
      <CompanyStory />
      <CoreValues />
      <CertificationsPartnerships />
      <Footer />
    </main>
  );
}