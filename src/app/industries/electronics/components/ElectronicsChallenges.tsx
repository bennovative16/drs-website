'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const challenges = [
  {
    icon: 'BoltIcon',
    title: 'Dielectric Breakdown',
    description: 'Standard capacitor dielectrics lose integrity above 150°C, limiting use in high-temperature electronics. Downhole and aerospace applications routinely exceed this threshold.',
  },
  {
    icon: 'RectangleStackIcon',
    title: 'Multilayer Integrity',
    description: 'Thermal cycling causes delamination at ceramic-metal interfaces in conventional MLCC designs. CTE mismatch between layers drives progressive interface failure.',
  },
  {
    icon: 'ExclamationTriangleIcon',
    title: 'Metallization Oxidation',
    description: 'Electrode materials oxidize at high temperature, degrading contact resistance and device reliability. Standard base metal electrodes are unsuitable above 200°C.',
  },
  {
    icon: 'MagnifyingGlassMinusIcon',
    title: 'Miniaturization Demands',
    description: 'Packaging constraints require ultra-thin dielectric layers with consistent properties. Conventional thick-film processes cannot achieve the required dimensional control.',
  },
];

export default function ElectronicsChallenges() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.elec-challenge');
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
            Electronics Coating <span className="text-accent">Challenges</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {challenges.map((c) => (
            <div
              key={c.title}
              className="elec-challenge bg-card border border-border rounded-xl p-6 card-hover"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                <Icon name={c.icon as 'BoltIcon'} size={18} className="text-red-400" />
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
