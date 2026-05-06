import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function HomeCTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Copper gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(184,146,106,0.15) 0%, rgba(212,165,116,0.08) 50%, rgba(74,144,226,0.06) 100%)',
        }}
      />
      <div className="absolute inset-0 border-y border-primary/20" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="section-label flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-primary" />
          Get Started
          <span className="w-8 h-px bg-primary" />
        </div>
        <h2 className="text-section-title font-bold text-foreground mb-4">
          Ready to Solve Your{' '}
          <span className="text-accent">Coating Challenge?</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
          Our engineers are ready to evaluate your application requirements and propose a targeted coating development program.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn-copper text-base px-8 py-3.5">
            Start a Conversation
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
          <Link href="/services" className="btn-outline-copper text-base px-8 py-3.5">
            View Engagement Programs
          </Link>
        </div>
      </div>
    </section>
  );
}