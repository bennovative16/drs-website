'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const categories = [
  {
    icon: 'BeakerIcon',
    title: 'MSR Structural Components',
    stats: [
      { label: 'Thickness Range', value: '5–15mm' },
      { label: 'Service Life Improvement', value: '3–5×' },
    ],
    description: 'Corrosion barrier coatings for fluoride-salt molten salt reactor environments. Engineered for heat exchanger tubing, pump housings, and containment vessels operating at 700°C.',
    applications: ['Heat exchanger tubing', 'Pump housings', 'Containment vessels'],
    tags: ['Nuclear', 'MSR', '700°C'],
  },
  {
    icon: 'RocketLaunchIcon',
    title: 'Rocket Nozzle Components',
    stats: [
      { label: 'Temperature Capability', value: '>1800°C' },
      { label: 'Erosion Reduction', value: '60–80%' },
    ],
    description: 'Ultra-high-temperature thermal barrier and erosion-resistant coatings for liquid and solid rocket nozzle throats, expansion sections, and re-entry vehicle leading edges.',
    applications: ['Nozzle throats', 'Expansion sections', 'Re-entry leading edges'],
    tags: ['Defense', 'Aerospace', '1800°C+'],
  },
  {
    icon: 'WrenchScrewdriverIcon',
    title: 'Landing Gear ID Components',
    stats: [
      { label: 'Min. Bore Diameter', value: '12mm' },
      { label: 'Wear Life Improvement', value: '5–10×' },
    ],
    description: 'Proprietary internal diameter HVOF process enables wear protection inside actuator bores, trunnion pins, and structural tube internals in aerospace landing systems.',
    applications: ['Actuator bores', 'Trunnion pins', 'Structural tube internals'],
    tags: ['Aerospace', 'ID HVOF', 'Chrome-Free'],
  },
  {
    icon: 'BoltIcon',
    title: 'High-Temperature Capacitors',
    stats: [
      { label: 'Operating Range', value: '-55°C to +350°C' },
      { label: 'Capacitance Stability', value: '±5% ΔC/C' },
    ],
    description: 'Thermally sprayed dielectric systems for power electronics in downhole, aerospace, and defense environments requiring stable electrical performance across extreme temperature ranges.',
    applications: ['Power electronics', 'Downhole instruments', 'Defense electronics'],
    tags: ['Electronics', 'Dielectric', '350°C'],
  },
];

export default function ComponentCategories() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.comp-card');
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
            Component Categories
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Four Critical <span className="text-accent">Component Families</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="comp-card bg-card border border-border rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon name={cat.icon as 'BeakerIcon'} size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.tags.map((tag) => (
                      <span key={tag} className="tag-chip">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {cat.stats.map((stat) => (
                  <div key={stat.label} className="bg-background/60 rounded-lg p-3 border border-border/60">
                    <div className="font-mono-spec text-accent font-bold text-sm">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cat.description}</p>

              <div>
                <div className="text-xs font-mono-spec text-primary uppercase tracking-widest mb-2">Target Applications</div>
                <ul className="space-y-1">
                  {cat.applications.map((app) => (
                    <li key={app} className="text-xs text-muted-foreground flex items-center gap-2">
                      <Icon name="CheckIcon" size={11} className="text-primary shrink-0" />
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
