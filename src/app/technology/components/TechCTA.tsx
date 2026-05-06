import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function TechCTA() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(184,146,106,0.12) 0%, rgba(74,144,226,0.06) 100%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-2xl font-bold text-foreground mb-3">
          Ready to see process capabilities?
        </h2>
        <p className="text-muted-foreground mb-7">
          Learn how DRS translates RHEA alloy design into production-ready thermal spray processes.
        </p>
        <Link href="/process-innovation" className="btn-copper px-7 py-3">
          Explore Process Innovation
          <Icon name="ArrowRightIcon" size={15} />
        </Link>
      </div>
    </section>
  );
}