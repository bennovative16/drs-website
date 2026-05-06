'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const capabilities = [
  {
    icon: 'CubeTransparentIcon',
    title: 'RHEA Coatings',
    subtitle: 'Refractory High Entropy Alloys',
    description:
      'Multi-principal-element alloys combining Mo, W, Ta, Nb, and Re in optimized ratios. Single-phase or dual-phase microstructures engineered for target combinations of hardness, oxidation resistance, and thermal stability at temperatures exceeding 1800°C.',
    stats: [
      { value: '700–1200 HV', label: 'Hardness Range' },
      { value: '1800°C+', label: 'Max Service Temp' },
    ],
    href: '/technology',
    accentColor: 'primary',
  },
  {
    icon: 'FireIcon',
    title: 'Precision Thermal Spray',
    subtitle: 'HVOF & Plasma Spray',
    description:
      'High-velocity oxy-fuel and plasma spray processes optimized for thick alloy layers (>5mm), multilayer architectures, and internal diameter geometries down to 12mm bore diameter. Porosity consistently below 2%.',
    stats: [
      { value: '<2%', label: 'Porosity' },
      { value: '12mm', label: 'Min Bore Diameter' },
    ],
    href: '/process-innovation',
    accentColor: 'secondary',
  },
  {
    icon: 'MagnifyingGlassIcon',
    title: 'Application-Driven R&D',
    subtitle: 'Government-Funded Research',
    description:
      'DOE, MDA, and USAF funded research programs translate fundamental HEA science into deployable coating systems. Six government grant awards spanning 2012–2023 validate our technical approach.',
    stats: [
      { value: '6 Awards', label: 'Gov. Grants' },
      { value: 'DOE/MDA/USAF', label: 'Agencies' },
    ],
    href: '/research',
    accentColor: 'primary',
  },
];

export default function CoreCapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.cap-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
              }, i * 150);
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
    <section ref={sectionRef} className="py-24 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="section-label flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              Core Differentiators
            </div>
            <h2 className="text-section-title font-bold text-foreground">
              What Makes <span className="text-accent">DRS Different</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            Three interlocking capabilities that no conventional coating vendor can match.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="cap-card bg-card border border-border rounded-xl p-8 flex flex-col card-hover group"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                <Icon name={cap.icon as 'CubeTransparentIcon'} size={24} className="text-primary" />
              </div>

              <div className="section-label text-[10px] mb-2 text-muted-foreground">{cap.subtitle}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{cap.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{cap.description}</p>

              <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-background/50 rounded-lg border border-border/50">
                {cap.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono-spec text-accent font-bold text-sm">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Link
                href={cap.href}
                className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent transition-colors"
              >
                Learn More
                <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}