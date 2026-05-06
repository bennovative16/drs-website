'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  { number: '01', icon: 'DocumentTextIcon', title: 'Component Review', description: 'Engineering drawing analysis, material and geometry assessment. Identify coating access constraints, substrate compatibility, and dimensional tolerances.' },
  { number: '02', icon: 'MapIcon', title: 'Environment Mapping', description: 'Temperature, pressure, chemical exposure, and mechanical loading characterization. Define the full operating envelope the coating must survive.' },
  { number: '03', icon: 'SwatchIcon', title: 'Coating System Selection', description: 'Materials architecture chosen to match the environment profile. Select from corrosion-resistant, thermal barrier, wear, or dielectric system families.' },
  { number: '04', icon: 'CogIcon', title: 'Process Development', description: 'Spray process optimized for component geometry and substrate. Address fixturing, masking, spray angle, and standoff for complex geometries.' },
  { number: '05', icon: 'CheckBadgeIcon', title: 'Qualification Testing', description: 'Component-level performance testing in simulated or actual environment. Generate test data package for customer qualification and supply chain approval.' },
];

export default function ComponentProcess() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.comp-step');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'translateY(0)';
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
    <section ref={sectionRef} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Development Process
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Our Component <span className="text-accent">Development Process</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="comp-step flex items-start gap-6 lg:pl-20 relative"
                style={{ opacity: 0, transform: 'translateY(16px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
              >
                <div className="hidden lg:flex absolute left-0 w-16 h-16 rounded-full bg-card border border-primary/30 items-center justify-center shrink-0">
                  <span className="font-mono-spec text-primary font-bold text-sm">{step.number}</span>
                </div>
                <div className="bg-card border border-border rounded-xl p-6 card-hover flex-1 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={step.icon as 'DocumentTextIcon'} size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
