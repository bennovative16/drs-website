import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactHero from '@/app/contact/components/ContactHero';
import ContactLayout from '@/app/contact/components/ContactLayout';
import ContactFAQ from '@/app/contact/components/ContactFAQ';
import ContactReassurance from '@/app/contact/components/ContactReassurance';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <ContactHero />
      <ContactLayout />
      <ContactFAQ />
      <ContactReassurance />
      <Footer />
    </main>
  );
}