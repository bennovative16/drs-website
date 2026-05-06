'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const notes = [
  { title: 'Thick Corrosion Barriers for Heat Exchanger Tubing', summary: 'Process development and performance data for >5mm RHEA overlays on heat exchanger tube materials.' },
  { title: 'Internal Diameter Coating for Landing Gear Bores', summary: 'ID HVOF process setup, fixturing approach, and wear performance data for 12–25mm bore diameters.' },
  { title: 'Multilayer TBC for Turbine Blade Platforms', summary: 'Bond coat selection, YSZ top coat deposition, and 500-cycle thermal fatigue test results.' },
  { title: 'RHEA Coating for Waste Heat Recovery Components', summary: 'Coating system selection and 15,000-hour field trial data for combined oxidation-sulfidation environments.' },
  { title: 'High-Temperature Dielectric Layers for Power Electronics', summary: 'Plasma spray dielectric deposition process and electrical characterization from -55°C to +350°C.' },
  { title: 'Process Parameter Optimization for Low-Porosity HVOF Deposits', summary: 'DOE-based parameter study achieving <2% porosity in refractory HEA coatings via HVOF.' },
];

export default function ApplicationNotes() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.an-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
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
        <div className="mb-10">
          <div className="section-label flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Application Notes
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Application <span className="text-accent">Notes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.title}
              className="an-card bg-card border border-border rounded-xl p-5 card-hover flex flex-col"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="DocumentChartBarIcon" size={14} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm leading-snug">{note.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{note.summary}</p>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-primary transition-colors mt-auto">
                Read Note
                <Icon name="ArrowRightIcon" size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
