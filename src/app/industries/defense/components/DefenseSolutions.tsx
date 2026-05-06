'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const solutions = [
  {
    icon: 'FireIcon',
    title: 'Hypersonic TBC Systems',
    description: '>1800°C surface capability with UHTC top coats and oxidation-stable bond coats. Validated on leading edge and nozzle geometries in simulated hypersonic environments.',
    specs: ['>1800°C Surface Capability', 'UHTC Top Coats', 'Oxidation-Stable Bond Coats'],
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'Erosion-Resistant RHEA Coatings',
    description: 'Hardness range 700–1200 HV with tunable composition. Applied to nose cones, fins, and structural surfaces requiring resistance to high-velocity particle and gas-phase erosion.',
    specs: ['700–1200 HV Hardness', 'Tunable Composition', 'Nose Cones & Fins'],
  },
  {
    icon: 'CircleStackIcon',
    title: 'Internal Diameter Geometry Coatings',
    description: '12mm minimum bore capability enables wear protection inside actuators, gun barrels, and structural tubes. Proprietary ID HVOF process reaches geometries inaccessible to standard equipment.',
    specs: ['12mm Min. Bore', 'Gun Barrels', 'Actuator Bores'],
  },
];

const components = [
  'Hypersonic vehicle leading edges and nose caps',
  'Missile nozzle throats and expansion sections',
  'Gun barrel and projectile guidance system bores',
  'Structural component erosion protection',
];

export default function DefenseSolutions() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.def-sol');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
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
    <section ref={sectionRef} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            DRS Solutions
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Defense <span className="text-accent">Coating Solutions</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {solutions.map((sol) => (
            <div
              key={sol.title}
              className="def-sol bg-card border border-primary/20 rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                <Icon name={sol.icon as 'FireIcon'} size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">{sol.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{sol.description}</p>
              <ul className="space-y-1.5">
                {sol.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name="CheckIcon" size={11} className="text-primary shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-8">
          <div className="section-label flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-primary" />
            Component Applications
          </div>
          <h3 className="font-bold text-foreground text-xl mb-6">Target Defense Components</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {components.map((comp) => (
              <div key={comp} className="flex items-center gap-3 bg-background/60 rounded-lg p-4 border border-border/60">
                <Icon name="CheckBadgeIcon" size={16} className="text-primary shrink-0" />
                <span className="text-sm text-foreground">{comp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
