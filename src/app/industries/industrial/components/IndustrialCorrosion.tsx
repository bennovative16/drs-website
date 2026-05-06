'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const corrosionTypes = [
  { icon: 'FireIcon', title: 'Oxidation', desc: 'Air, steam, and combustion environments up to 900°C' },
  { icon: 'BeakerIcon', title: 'Sulfidation', desc: 'H₂S and sulfur-bearing process streams' },
  { icon: 'SparklesIcon', title: 'Hot Corrosion', desc: 'Salt-induced and combustion deposit attack' },
  { icon: 'CloudIcon', title: 'Aqueous Corrosion', desc: 'Condensate, acid dew point environments' },
  { icon: 'BoltIcon', title: 'Erosion-Corrosion', desc: 'Combined particle and chemical attack' },
];

const sectors = [
  { icon: 'BeakerIcon', title: 'Oil & Gas Processing' },
  { icon: 'CogIcon', title: 'Petrochemical / Chemical Plants' },
  { icon: 'FireIcon', title: 'Waste-to-Energy / Incinerators' },
  { icon: 'CubeTransparentIcon', title: 'Steel and Metals Processing' },
  { icon: 'BoltIcon', title: 'Power Generation' },
  { icon: 'DocumentTextIcon', title: 'Pulp & Paper' },
];

export default function IndustrialCorrosion() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.ind-item');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'translateY(0)';
              }, i * 80);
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="section-label flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary" />
              Multi-Mode Protection
            </div>
            <h2 className="text-section-title font-bold text-foreground mb-6">
              Multi-Mode <span className="text-accent">Corrosion Resistance</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              DRS RHEA coatings are engineered to resist the full spectrum of industrial corrosion modes — not just one. A single coating system protects against:
            </p>
            <div className="space-y-3">
              {corrosionTypes.map((type) => (
                <div
                  key={type.title}
                  className="ind-item flex items-center gap-4 bg-card border border-border rounded-lg p-4 card-hover"
                  style={{ opacity: 0, transform: 'translateY(12px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={type.icon as 'FireIcon'} size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{type.title}</div>
                    <div className="text-xs text-muted-foreground">{type.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-label flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary" />
              Industry Sectors
            </div>
            <h2 className="text-section-title font-bold text-foreground mb-6">
              6 Industry <span className="text-accent">Sectors Served</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {sectors.map((sector) => (
                <div
                  key={sector.title}
                  className="ind-item bg-card border border-border rounded-xl p-5 card-hover flex items-center gap-3"
                  style={{ opacity: 0, transform: 'translateY(12px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={sector.icon as 'BeakerIcon'} size={16} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{sector.title}</span>
                </div>
              ))}
            </div>

            <div className="bg-card border border-primary/20 rounded-xl p-6">
              <div className="section-label mb-4">Performance Metrics</div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '900°C', label: 'High-Temp Resistance' },
                  { value: '<20 μm/yr', label: 'Corrosion Rate' },
                  { value: '15,000 hrs', label: 'Field Validated' },
                  { value: '4.2×', label: 'Service Life Gain' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="stat-number text-xl">{m.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
