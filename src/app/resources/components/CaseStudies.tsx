'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const caseStudies = [
  {
    industry: 'Nuclear',
    title: 'MSR Corrosion Protection',
    challenge: '700°C fluoride salt environment with no commercially qualified coating solution available.',
    solution: 'RHEA monolithic coating with engineered oxide barrier chemistry and grain boundary stabilization.',
    result: '15,000 hr simulated exposure test, <10 μm/yr corrosion rate — 5× improvement over baseline alloy.',
    stats: [{ label: 'Corrosion Rate', value: '<10 μm/yr' }, { label: 'Test Duration', value: '15,000 hrs' }],
  },
  {
    industry: 'Industrial',
    title: 'Ethylene Cracker Service Life',
    challenge: 'High-temperature sulfidation in cracking environment causing premature tube failure every 18 months.',
    solution: 'Thick RHEA overlay coating applied to cracker tube OD via HVOF process with graded interface.',
    result: '4.2× service life vs. uncoated baseline — from 18 months to 6+ years between replacements.',
    stats: [{ label: 'Service Life Gain', value: '4.2×' }, { label: 'Temperature', value: '900°C' }],
  },
  {
    industry: 'Aerospace',
    title: 'Aerospace Thermal Cycling',
    challenge: '500-cycle thermal fatigue requirement in turbine platform environment — no chrome-free solution qualified.',
    solution: 'Multilayer TBC system with RHEA bond coat and YSZ top coat, optimized for CTE compatibility.',
    result: 'Zero spallation after 500 cycles — full qualification achieved for chrome-free aerospace supply chain.',
    stats: [{ label: 'Thermal Cycles', value: '500+' }, { label: 'Spallation', value: 'Zero' }],
  },
  {
    industry: 'Industrial',
    title: 'Waste Heat Recovery',
    challenge: 'Combined oxidation-sulfidation at 900°C in waste heat recovery boiler — 12-month component life.',
    solution: 'Graded RHEA coating system with compositionally optimized outer layer for sulfidation resistance.',
    result: '4.2× life improvement in field deployment — component now replaced on scheduled maintenance intervals.',
    stats: [{ label: 'Life Improvement', value: '4.2×' }, { label: 'Environment', value: '900°C' }],
  },
];

export default function CaseStudies() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.cs-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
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
    <section ref={sectionRef} className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="section-label flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Case Studies
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Case <span className="text-accent">Studies</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((cs) => (
            <div
              key={cs.title}
              className="cs-card bg-card border border-border rounded-xl overflow-hidden card-hover"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--primary), transparent)' }} />
              <div className="p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="tag-chip">{cs.industry}</span>
                  <h3 className="font-bold text-foreground">{cs.title}</h3>
                </div>

                <div className="space-y-4 mb-5">
                  {[
                    { label: 'Challenge', text: cs.challenge, icon: 'ExclamationTriangleIcon', color: 'text-red-400' },
                    { label: 'Solution', text: cs.solution, icon: 'BeakerIcon', color: 'text-primary' },
                    { label: 'Result', text: cs.result, icon: 'CheckBadgeIcon', color: 'text-green-400' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className={`w-5 h-5 mt-0.5 shrink-0 ${item.color}`}>
                        <Icon name={item.icon as 'BeakerIcon'} size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-mono-spec text-muted-foreground uppercase tracking-widest mb-1">{item.label}</div>
                        <p className="text-sm text-foreground leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {cs.stats.map((stat) => (
                    <div key={stat.label} className="bg-background/60 rounded-lg p-3 border border-border/60">
                      <div className="font-mono-spec text-accent font-bold">{stat.value}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                    </div>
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
