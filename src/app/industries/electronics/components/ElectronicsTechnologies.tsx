'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const technologies = [
  {
    icon: 'CpuChipIcon',
    title: 'High-Temperature MLCC Coatings',
    specs: [
      { label: 'Operating Range', value: '-55°C to +350°C' },
      { label: 'Capacitance Stability', value: '±5% ΔC/C' },
    ],
    description: 'Replacement for conventional ceramic capacitors in extreme environment power electronics. Thermally sprayed dielectric layers maintain stable capacitance across the full operating range — enabling reliable power conversion in downhole, aerospace, and defense applications.',
    applications: ['Downhole power electronics', 'Aerospace avionics', 'Defense systems'],
  },
  {
    icon: 'BoltIcon',
    title: 'Thermal Spray Dielectric Layers',
    specs: [
      { label: 'Dielectric Strength', value: '>10 MV/m' },
      { label: 'Process', value: 'Plasma Spray' },
    ],
    description: 'Insulation layers, hermetic interfaces, and sensor packaging in downhole and aerospace environments. Applied via controlled plasma spray process with precise thickness and composition control for consistent electrical performance.',
    applications: ['Hermetic packaging', 'Sensor insulation', 'Interface layers'],
  },
];

const devSteps = [
  { number: '01', title: 'Specification Review', desc: 'Electrical, thermal, and mechanical requirements capture. Define dielectric constant, loss factor, breakdown voltage, and temperature range targets.' },
  { number: '02', title: 'Material Selection', desc: 'Dielectric composition chosen for temperature range and loss factor targets. Screen candidate materials using high-temperature impedance spectroscopy.' },
  { number: '03', title: 'Deposition Development', desc: 'Spray process optimized for dielectric integrity and interface adhesion. Control particle temperature and velocity for dense, low-defect microstructure.' },
  { number: '04', title: 'Device-Level Testing', desc: 'Electrical characterization across full temperature range. Capacitance, dissipation factor, and breakdown voltage measured at temperature extremes.' },
];

export default function ElectronicsTechnologies() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.elec-item');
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
        <div className="text-center mb-12">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Core Technologies
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            DRS <span className="text-accent">Dielectric Technologies</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {technologies.map((tech) => (
            <div
              key={tech.title}
              className="elec-item bg-card border border-primary/20 rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                <Icon name={tech.icon as 'CpuChipIcon'} size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-4">{tech.title}</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {tech.specs.map((spec) => (
                  <div key={spec.label} className="bg-background/60 rounded-lg p-3 border border-border/60">
                    <div className="font-mono-spec text-accent font-bold text-sm">{spec.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{spec.label}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{tech.description}</p>
              <ul className="space-y-1">
                {tech.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name="CheckIcon" size={11} className="text-primary shrink-0" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <div className="text-center mb-10">
            <div className="section-label flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              Development Process
              <span className="w-8 h-px bg-primary" />
            </div>
            <h3 className="text-section-title font-bold text-foreground">
              4-Step <span className="text-accent">Development Process</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {devSteps.map((step) => (
              <div
                key={step.number}
                className="elec-item bg-card border border-border rounded-xl p-6 card-hover"
                style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
              >
                <div className="font-mono-spec text-3xl font-bold text-primary/30 mb-3">{step.number}</div>
                <h4 className="font-bold text-foreground mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
