'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const phases = [
  {
    number: '01',
    icon: 'BeakerIcon',
    title: 'Material Design',
    description:
      'HEA composition optimization using phase prediction models, thermodynamic calculations, and targeted property selection for specific operating environments.',
    tags: ['Phase Prediction', 'Alloy Design', 'Thermodynamics'],
  },
  {
    number: '02',
    icon: 'CogIcon',
    title: 'Process Development',
    description:
      'HVOF and plasma spray parameter optimization to achieve target porosity (<2%), adhesion (>70 MPa), and microstructural uniformity across complex geometries.',
    tags: ['HVOF', 'Plasma Spray', 'Parameter Optimization'],
  },
  {
    number: '03',
    icon: 'ClipboardDocumentCheckIcon',
    title: 'Component Qualification',
    description:
      'Full mechanical, thermal, and corrosion testing against application-specific standards. Documentation packages for aerospace and nuclear qualification pathways.',
    tags: ['Mechanical Testing', 'Corrosion Testing', 'Qualification'],
  },
  {
    number: '04',
    icon: 'RocketLaunchIcon',
    title: 'Field Deployment',
    description:
      'Transition from lab-scale to production coating with process control documentation, operator training, and ongoing technical support through service life.',
    tags: ['Production Scale', 'Process Control', 'Field Support'],
  },
];

export default function EngineeringProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.process-card');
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
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Engineering Methodology
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground mb-4">
            From Lab to Field —{' '}
            <span className="text-accent">A Four-Phase</span> Engineering Approach
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every DRS coating system follows a rigorous development pathway from composition design through field validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase) => (
            <div
              key={phase.number}
              className="process-card bg-card border border-border rounded-xl p-6 card-hover relative overflow-hidden"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              {/* Ghost number */}
              <span
                className="absolute -top-4 -right-2 font-mono-spec font-black text-foreground pointer-events-none select-none"
                style={{ fontSize: '6rem', lineHeight: 1, opacity: 0.04 }}
              >
                {phase.number}
              </span>

              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
                  <Icon name={phase.icon as 'BeakerIcon'} size={20} className="text-primary" />
                </div>
                <div className="section-label text-[10px] mb-2">{phase.number}</div>
                <h3 className="text-lg font-bold text-foreground mb-3">{phase.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{phase.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {phase.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}