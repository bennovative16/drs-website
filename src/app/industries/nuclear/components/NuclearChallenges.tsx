'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const challenges = [
  {
    icon: 'ExclamationTriangleIcon',
    title: 'Fluoride Salt Corrosion',
    description: 'Molten fluoride salts aggressively attack conventional nickel and stainless alloys at operating temperature, causing rapid dissolution and structural degradation.',
  },
  {
    icon: 'FireIcon',
    title: 'High-Temperature Lifetime Limits',
    description: '700°C operating temperature accelerates interdiffusion, oxidation, and phase instability in conventional coating systems, limiting service life to unacceptable durations.',
  },
  {
    icon: 'ShieldExclamationIcon',
    title: 'Tritium Containment',
    description: 'Tritium permeation through structural materials is a key safety and regulatory concern in MSR designs. Barrier coatings must maintain integrity under sustained neutron flux.',
  },
  {
    icon: 'ClipboardDocumentListIcon',
    title: 'Qualification Gap',
    description: 'No commercially available coating system has been qualified for long-duration MSR exposure. DRS is actively closing this gap through government-funded research programs.',
  },
];

export default function NuclearChallenges() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.challenge-card');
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
    <section ref={sectionRef} className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            The Challenge
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            The Nuclear MSR <span className="text-accent">Coating Challenge</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {challenges.map((c) => (
            <div
              key={c.title}
              className="challenge-card bg-card border border-border rounded-xl p-6 card-hover"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                <Icon name={c.icon as 'ExclamationTriangleIcon'} size={18} className="text-red-400" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
