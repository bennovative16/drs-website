'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const capabilities = [
  {
    icon: 'SquaresPlusIcon',
    title: 'Thick Alloy Layer Engineering',
    badge: '>5mm Thickness',
    specs: [
      { label: 'Thickness Capability', value: '>5mm' },
      { label: 'Porosity', value: '<2%' },
    ],
    description:
      'Stress management between layers enables thick deposits without delamination. Serves as a corrosion barrier replacement for bulk alloy cladding in nuclear and industrial environments.',
    tags: ['Corrosion Barrier', 'Nuclear', 'Industrial'],
  },
  {
    icon: 'RectangleStackIcon',
    title: 'Multilayer Deposition Architectures',
    badge: '2–10 Functional Layers',
    specs: [
      { label: 'Layer Count', value: '2–10' },
      { label: 'Interface Control', value: 'Graded' },
    ],
    description:
      'Each layer independently optimized; composition transitions manage interface stress. Enables graded property profiles — hardness, thermal conductivity, CTE matching — in a single component.',
    tags: ['Graded Profiles', 'CTE Matching', 'Aerospace'],
  },
  {
    icon: 'CircleStackIcon',
    title: 'Internal Diameter HVOF',
    badge: '12mm Min. Bore',
    specs: [
      { label: 'Minimum Bore Diameter', value: '12mm' },
      { label: 'Process', value: 'ID HVOF' },
    ],
    description:
      'Custom gun geometry enables line-of-sight spray inside confined geometries. Targets valve seats, pump internals, landing gear bores, and cylindrical components inaccessible to standard equipment.',
    tags: ['Landing Gear', 'Valve Seats', 'Pump Internals'],
  },
  {
    icon: 'AdjustmentsHorizontalIcon',
    title: 'Process Parameter Optimization',
    badge: '>70 MPa Adhesion',
    specs: [
      { label: 'Adhesion Strength', value: '>70 MPa' },
      { label: 'Methodology', value: 'DOE-Based' },
    ],
    description:
      'Substrate preparation, spray angle, standoff distance, and gas chemistry all optimized per application. Targets high-stress, high-vibration structural components requiring maximum bond integrity.',
    tags: ['High Adhesion', 'Structural', 'DOE'],
  },
];

export default function ProcessCapabilities() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.proc-card');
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
    <section ref={sectionRef} className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Process Capabilities
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Four Proprietary <span className="text-accent">Process Capabilities</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            Each capability addresses a specific limitation of conventional thermal spray — enabling applications that were previously impossible or impractical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="proc-card bg-card border border-border rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon name={cap.icon as 'SquaresPlusIcon'} size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <span className="tag-chip mb-2 inline-block">{cap.badge}</span>
                  <h3 className="font-bold text-foreground text-lg">{cap.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {cap.specs.map((spec) => (
                  <div key={spec.label} className="bg-background/60 rounded-lg p-3 border border-border/60">
                    <div className="font-mono-spec text-accent font-bold text-sm">{spec.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{spec.label}</div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cap.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <span key={tag} className="tag-chip">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
