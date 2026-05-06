'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const systems = [
  {
    icon: 'ShieldCheckIcon',
    title: 'Corrosion-Resistant Systems',
    color: 'from-primary/20 to-transparent',
    architectures: ['RHEA monolithic coatings', 'Thick bimetallic overlays', 'Compositionally graded layers'],
    performance: ['Stable oxide formation', 'Halide attack resistance', 'Multi-mode corrosion protection'],
    applications: ['Nuclear MSR components', 'Chemical processing', 'Waste heat recovery'],
    tags: ['Nuclear', 'Industrial', 'Chemical'],
  },
  {
    icon: 'FireIcon',
    title: 'Thermal Barrier Systems',
    color: 'from-orange-500/10 to-transparent',
    architectures: ['Yttria-Stabilized Zirconia (YSZ)', 'Rare-earth zirconate top coats', 'Ultra-High-Temperature Ceramic (UHTC)'],
    performance: ['Up to 1800°C+ surface capability', 'Low thermal conductivity', 'Oxidation-stable bond coats'],
    applications: ['Turbine blades', 'Combustion liners', 'Hypersonic leading edges'],
    tags: ['Aerospace', 'Defense', '1800°C+'],
  },
  {
    icon: 'CogIcon',
    title: 'Wear & Tribology Systems',
    color: 'from-secondary/10 to-transparent',
    architectures: ['Carbide-reinforced cermets', 'Lubricious oxide coatings', 'Internal diameter wear coatings'],
    performance: ['700–1200 HV hardness range', 'Low friction coefficient', 'Dimensional restoration capability'],
    applications: ['Landing gear components', 'Pump/valve internals', 'Industrial wear surfaces'],
    tags: ['Aerospace', 'Industrial', '700–1200 HV'],
  },
  {
    icon: 'BoltIcon',
    title: 'High-Temperature Dielectric Systems',
    color: 'from-purple-500/10 to-transparent',
    architectures: ['High-temperature MLCC coatings', 'Thermal spray dielectric layers', 'Hermetic packaging interfaces'],
    performance: ['-55°C to +350°C operating range', '±5% ΔC/C stability', '>10 MV/m dielectric strength'],
    applications: ['Power electronics', 'Capacitors', 'Sensor packaging'],
    tags: ['Electronics', 'Defense', '350°C'],
  },
];

export default function MaterialsSystems() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.mat-card');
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
            Coating Architectures
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Four Materials <span className="text-accent">System Families</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systems.map((sys) => (
            <div
              key={sys.title}
              className="mat-card bg-card border border-border rounded-xl overflow-hidden card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className={`h-1 w-full bg-gradient-to-r ${sys.color}`} style={{ background: 'linear-gradient(90deg, var(--primary), transparent)' }} />
              <div className="p-7">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={sys.icon as 'ShieldCheckIcon'} size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">{sys.title}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {sys.tags.map((tag) => (
                        <span key={tag} className="tag-chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs font-mono-spec text-primary uppercase tracking-widest mb-2">Architectures</div>
                    <ul className="space-y-1.5">
                      {sys.architectures.map((a) => (
                        <li key={a} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">·</span>{a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-mono-spec text-primary uppercase tracking-widest mb-2">Performance</div>
                    <ul className="space-y-1.5">
                      {sys.performance.map((p) => (
                        <li key={p} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">·</span>{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-mono-spec text-primary uppercase tracking-widest mb-2">Applications</div>
                    <ul className="space-y-1.5">
                      {sys.applications.map((app) => (
                        <li key={app} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">·</span>{app}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
