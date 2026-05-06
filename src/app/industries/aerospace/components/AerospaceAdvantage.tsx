'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const applications = [
  { icon: 'CogIcon', title: 'Turbine Blade TBC Systems' },
  { icon: 'FireIcon', title: 'Combustion Liner Hot Sections' },
  { icon: 'BoltIcon', title: 'Hypersonic Leading Edges & Nose Caps' },
  { icon: 'ArrowRightCircleIcon', title: 'Exhaust Nozzle Erosion Protection' },
  { icon: 'WrenchScrewdriverIcon', title: 'Landing Gear Bore Restoration' },
  { icon: 'ShieldCheckIcon', title: 'Engine Nacelle Thermal Management' },
];

export default function AerospaceAdvantage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.app-tile');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'scale(1)';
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-label flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary" />
              DRS Advantage
            </div>
            <h2 className="text-section-title font-bold text-foreground mb-6">
              Why DRS for <span className="text-accent">Aerospace</span>
            </h2>
            <div className="space-y-4">
              {[
                { stat: '1400°C', desc: 'Oxidation resistance capability — enabling next-generation turbine operating temperatures.' },
                { stat: '500+', desc: 'Validated thermal cycles without spallation — proven in turbine platform environments.' },
                { stat: '100μm', desc: 'Typical coating thickness — minimal weight impact on flight-critical structures.' },
                { stat: 'Chrome-Free', desc: 'Fully compliant with REACH and environmental mandates — no hexavalent chromium.' },
              ].map((item) => (
                <div key={item.stat} className="flex items-start gap-4 bg-card border border-border rounded-lg p-4">
                  <div className="font-mono-spec text-accent font-bold text-lg shrink-0 w-28">{item.stat}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-label flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary" />
              Target Applications
            </div>
            <h2 className="text-section-title font-bold text-foreground mb-6">
              Aerospace <span className="text-accent">Applications</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {applications.map((app) => (
                <div
                  key={app.title}
                  className="app-tile bg-card border border-border rounded-xl p-5 card-hover flex items-center gap-3"
                  style={{ opacity: 0, transform: 'scale(0.95)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={app.icon as 'CogIcon'} size={16} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{app.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
