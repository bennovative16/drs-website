import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function IndustrialCTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(184,146,106,0.12) 0%, rgba(14,26,43,0) 60%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px copper-rule" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="section-label flex items-center justify-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Get Started
          <span className="w-8 h-px bg-primary" />
        </div>
        <h2 className="text-section-title font-bold text-foreground mb-4">
          Discuss Your <span className="text-accent">Industrial Application</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
          Tell us about your operating environment — temperature, process chemistry, component geometry — and we&apos;ll identify the right coating system for your application.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-copper">
            Start a Conversation
            <Icon name="ArrowRightIcon" size={14} />
          </Link>
          <Link href="/services" className="btn-outline-copper">
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
