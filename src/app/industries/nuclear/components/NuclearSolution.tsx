'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const solutions = [
  {
    icon: 'ShieldCheckIcon',
    title: 'Stable Oxide Barrier',
    description: 'RHEA composition forms a self-healing, adherent oxide scale resistant to fluoride attack. The multi-principal-element chemistry prevents preferential dissolution of any single alloying element.',
  },
  {
    icon: 'BeakerIcon',
    title: 'Tellurium Compatibility',
    description: 'Coating chemistry selected for resistance to tellurium embrittlement, a known MSR degradation mode. Grain boundary engineering prevents telluride phase formation at operating temperature.',
  },
  {
    icon: 'CubeTransparentIcon',
    title: 'Grain Boundary Stability',
    description: 'Microstructure engineered to resist grain boundary attack and interdiffusion at 700°C operating temperature. Validated through 5,000-hour fluoride salt immersion testing.',
  },
];

export default function NuclearSolution() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.sol-card');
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
            The DRS Solution
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            The DRS <span className="text-accent">RHEA Solution</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {solutions.map((sol) => (
            <div
              key={sol.title}
              className="sol-card bg-card border border-primary/20 rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                <Icon name={sol.icon as 'ShieldCheckIcon'} size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">{sol.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{sol.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-8">
          <div className="text-center mb-8">
            <h3 className="font-bold text-foreground text-xl">Validated Performance Metrics</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '700°C', label: 'Operating Temperature Capability' },
              { value: '<10 μm/yr', label: 'Corrosion Rate in Fluoride Salt' },
              { value: '5,000 hrs', label: 'Validated Exposure Duration' },
              { value: '99.5%', label: 'Tritium Retention Efficiency' },
            ].map((m) => (
              <div key={m.label} className="text-center">
                <div className="stat-number">{m.value}</div>
                <div className="text-xs text-muted-foreground mt-2 leading-relaxed">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
