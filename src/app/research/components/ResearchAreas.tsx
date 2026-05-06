'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const areas = [
  {
    icon: 'CubeTransparentIcon',
    title: 'HEA Phase Prediction',
    description:
      'CALPHAD-based and machine-learning-assisted prediction of phase stability in multi-principal-element refractory alloy systems. Focus on BCC/HCP phase boundaries and high-temperature phase retention.',
    keywords: ['CALPHAD', 'Phase Diagrams', 'Machine Learning', 'BCC Stability'],
  },
  {
    icon: 'FireIcon',
    title: 'Advanced Thermal Spray Process Science',
    description:
      'Fundamental investigation of in-flight particle dynamics, splat formation, and residual stress development in HVOF and plasma spray of refractory alloy powders. Correlating spray parameters to microstructural outcomes.',
    keywords: ['HVOF', 'Plasma Spray', 'Splat Formation', 'Residual Stress'],
  },
  {
    icon: 'BoltIcon',
    title: 'Multilayer Dielectric Systems',
    description:
      'Development of thermally sprayed multilayer capacitor structures for high-temperature power electronics. Targeting stable dielectric constant (±5% ΔC/C) from -55°C to +350°C with breakdown strength >10 MV/m.',
    keywords: ['Dielectric Coatings', 'MLCC', 'Power Electronics', 'High-Temp'],
  },
  {
    icon: 'ChartBarIcon',
    title: 'Thick Bimetallic Coatings',
    description:
      'Engineering thick (>5mm) graded bimetallic coating architectures for nuclear structural components. Addressing residual stress management,porosity control, and adhesion across dissimilar material interfaces.',
    keywords: ['Thick Coatings', 'Bimetallic', 'Nuclear', 'Residual Stress'],
  },
];

export default function ResearchAreas() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.research-area-card');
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
            Research Focus Areas
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Four <span className="text-accent">Research</span> Programs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((area) => (
            <div
              key={area.title}
              className="research-area-card bg-card border border-border rounded-xl p-7 card-hover"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon name={area.icon as 'CubeTransparentIcon'} size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg mb-2">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{area.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {area.keywords.map((kw) => (
                      <span key={kw} className="tag-chip">{kw}</span>
                    ))}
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