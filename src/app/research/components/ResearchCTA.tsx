import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function ResearchCTA() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(184,146,106,0.12) 0%, rgba(74,144,226,0.06) 100%)' }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-2xl font-bold text-foreground mb-3">
          Interested in a research collaboration?
        </h2>
        <p className="text-muted-foreground mb-8">
          We welcome discussions with program managers, principal investigators, and industry partners on new research directions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn-copper px-7 py-3">
            Discuss a Collaboration
            <Icon name="ArrowRightIcon" size={15} />
          </Link>
          <Link href="/resources" className="btn-outline-copper px-7 py-3">
            View Technical Resources
          </Link>
        </div>
      </div>
    </section>
  );
}