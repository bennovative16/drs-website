'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    number: '01',
    icon: 'DocumentMagnifyingGlassIcon',
    title: 'Requirements Definition',
    description: 'Identify operating environment, substrate material, component geometry, and performance targets. Define acceptance criteria for adhesion, porosity, thickness, and functional performance.',
  },
  {
    number: '02',
    icon: 'BeakerIcon',
    title: 'Process Trials',
    description: 'Systematic parameter variation using design-of-experiments methodology. Coupon-level coating development with controlled variation of spray distance, gas chemistry, and feed rate.',
  },
  {
    number: '03',
    icon: 'MagnifyingGlassIcon',
    title: 'Characterization',
    description: 'Porosity measurement, adhesion pull testing, microhardness mapping, and XRD phase analysis. SEM cross-section imaging to validate coating architecture and interface quality.',
  },
  {
    number: '04',
    icon: 'CogIcon',
    title: 'Component Demonstration',
    description: 'Scale process to actual part geometry. Validate coating performance in simulated or actual operating environment. Document process parameters and establish production controls.',
  },
];

export default function ProcessMethodology() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.method-step');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'translateX(0)';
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
    <section ref={sectionRef} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Development Methodology
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            How We Develop a <span className="text-accent">New Process</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="method-step relative"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/40 to-transparent z-0" style={{ width: 'calc(100% - 2rem)' }} />
              )}
              <div className="bg-card border border-border rounded-xl p-6 card-hover relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono-spec text-3xl font-bold text-primary/30">{step.number}</span>
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon name={step.icon as 'BeakerIcon'} size={16} className="text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
