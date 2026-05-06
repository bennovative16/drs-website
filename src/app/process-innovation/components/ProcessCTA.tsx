import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function ProcessCTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(184,146,106,0.12) 0%, rgba(14,26,43,0) 60%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px copper-rule" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="section-label flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              Next Step
            </div>
            <h2 className="text-section-title font-bold text-foreground mb-3">
              See Our <span className="text-accent">Materials Systems</span>
            </h2>
            <p className="text-muted-foreground max-w-xl leading-relaxed">
              Explore the coating architectures DRS has engineered for corrosion protection, thermal barriers, wear resistance, and high-temperature dielectrics.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link href="/materials-systems" className="btn-copper">
              Materials Systems
              <Icon name="ArrowRightIcon" size={14} />
            </Link>
            <Link href="/contact" className="btn-outline-copper">
              Start a Program
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
