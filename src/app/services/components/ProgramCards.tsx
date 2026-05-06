'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const programs = [
  {
    icon: 'BeakerIcon',
    title: 'Custom Coating Development',
    duration: '6–12 months',
    phase: 'Phase I',
    description:
      'Full development cycle from alloy selection through process optimization and performance validation. Deliverables include optimized coating spec, test data package, and process control document.',
    deliverables: [
      'Alloy composition selection',
      'Process parameter development',
      'Performance test data package',
      'Process control documentation',
    ],
    cta: '/contact',
    featured: false,
  },
  {
    icon: 'CogIcon',
    title: 'Pilot Component Production',
    duration: '3–6 months',
    phase: 'Phase II',
    description:
      'Low-rate production of coated components for qualification testing or field trials. Includes first-article inspection, process traveler, and certificate of conformance.',
    deliverables: [
      'First-article inspection',
      'Process traveler documents',
      'Certificate of conformance',
      'Statistical process data',
    ],
    cta: '/contact',
    featured: true,
  },
  {
    icon: 'AdjustmentsHorizontalIcon',
    title: 'Process Optimization',
    duration: '4–8 months',
    phase: 'Phase III',
    description:
      'Targeted improvement of an existing thermal spray process to achieve higher adhesion, lower porosity, or improved consistency. DOE-based methodology with full statistical reporting.',
    deliverables: [
      'Baseline performance assessment',
      'DOE experimental design',
      'Optimized parameter set',
      'Capability study (Cpk)',
    ],
    cta: '/contact',
    featured: false,
  },
  {
    icon: 'HandshakeIcon',
    title: 'Long-Term Partnership',
    duration: '1–3 years',
    phase: 'Phase IV',
    description:
      'Ongoing technical partnership covering production support, continuous improvement, and collaborative R&D for next-generation coating systems aligned with your product roadmap.',
    deliverables: [
      'Dedicated engineering support',
      'Quarterly technical reviews',
      'Continuous improvement program',
      'Joint IP development options',
    ],
    cta: '/contact',
    featured: false,
  },
];

export default function ProgramCards() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.prog-card');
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
    <section ref={sectionRef} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Program Types
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Four Engagement <span className="text-accent">Programs</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className={`prog-card flex flex-col rounded-xl p-6 border transition-all duration-300 relative overflow-hidden ${
                prog.featured
                  ? 'bg-primary/10 border-primary shadow-lg copper-glow-sm'
                  : 'bg-card border-border card-hover'
              }`}
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            >
              {prog.featured && (
                <div className="absolute top-3 right-3 tag-chip text-[9px]">Most Common</div>
              )}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 border ${prog.featured ? 'bg-primary/20 border-primary/40' : 'bg-primary/10 border-primary/20'}`}>
                <Icon name={prog.icon as 'BeakerIcon'} size={18} className="text-primary" />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono-spec text-[10px] text-muted-foreground uppercase tracking-widest">{prog.phase}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="font-mono-spec text-[10px] text-accent font-bold">{prog.duration}</span>
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">{prog.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{prog.description}</p>
              <ul className="space-y-2 mb-6">
                {prog.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Icon name="CheckIcon" size={12} className="text-primary mt-0.5 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link href={prog.cta} className={`text-sm font-semibold flex items-center gap-1.5 group mt-auto ${prog.featured ? 'text-accent' : 'text-primary'}`}>
                Get Started
                <Icon name="ArrowRightIcon" size={13} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}