'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const values = [
  {
    icon: 'BeakerIcon',
    title: 'Engineering Rigor',
    description: 'Every claim we make is backed by data. We design experiments to be conclusive, report failures as transparently as successes, and never overstate performance.',
  },
  {
    icon: 'CursorArrowRaysIcon',
    title: 'Application Focus',
    description: 'We start with your operating environment and work backward to the coating. Coating science in service of engineering problems — not the other way around.',
  },
  {
    icon: 'EyeIcon',
    title: 'Transparency',
    description: 'Our customers see our data, our process parameters, and our failure modes. We believe informed customers make better decisions and build better programs.',
  },
  {
    icon: 'HandshakeIcon',
    title: 'Long-Term Partnership',
    description: 'The most valuable relationships we have are with customers who have worked with us across multiple development cycles. We invest in those relationships deliberately.',
  },
];

export default function CoreValues() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.value-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Core Values
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            How We <span className="text-accent">Work</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val) => (
            <div
              key={val.title}
              className="value-card bg-card border border-border rounded-xl p-6 card-hover"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                <Icon name={val.icon as 'BeakerIcon'} size={18} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{val.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}