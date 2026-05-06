'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const whitepapers = [
  {
    title: 'RHEA Coatings for Molten Salt Reactors',
    abstract: 'Corrosion mechanism analysis, coating system design, and 5,000-hour test results for MSR fluoride environments. Covers alloy selection rationale and microstructural characterization.',
    tags: ['Nuclear', 'MSR', 'Corrosion'],
  },
  {
    title: 'High-Entropy Alloy Fundamentals for Thermal Spray',
    abstract: 'Phase selection, CALPHAD methodology, and microstructure outcomes for HEA spray feedstocks. Includes phase diagram analysis and spray parameter sensitivity study.',
    tags: ['HEA', 'CALPHAD', 'Thermal Spray'],
  },
  {
    title: 'Chrome-Free Aerospace Coatings',
    abstract: 'Comparative performance of RHEA coatings vs. hard chrome in aerospace qualification testing. Salt fog, adhesion, and wear data across multiple substrate materials.',
    tags: ['Aerospace', 'Chrome-Free', 'REACH'],
  },
  {
    title: 'Thermal Spray Processing of Refractory Alloys',
    abstract: 'HVOF and plasma spray parameter development for high-melting-point HEA compositions. Particle temperature, velocity, and deposition efficiency optimization.',
    tags: ['HVOF', 'Plasma Spray', 'Refractory'],
  },
];

export default function Whitepapers() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.wp-card');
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
            Whitepapers
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Technical <span className="text-accent">Whitepapers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {whitepapers.map((wp) => (
            <div
              key={wp.title}
              className="wp-card bg-card border border-border rounded-xl p-6 card-hover flex flex-col"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon name="DocumentTextIcon" size={18} className="text-primary" />
                </div>
                <h3 className="font-bold text-foreground leading-snug">{wp.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{wp.abstract}</p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {wp.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
                <button className="flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-primary transition-colors shrink-0 ml-4">
                  <Icon name="ArrowDownTrayIcon" size={14} />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
