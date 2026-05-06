import React from 'react';
import Icon from '@/components/ui/AppIcon';

const phases = [
  {
    phase: 'Phase 1',
    title: 'Feasibility & Scoping',
    duration: '4–8 weeks',
    icon: 'MagnifyingGlassIcon',
    activities: ['Requirements analysis', 'Literature review', 'Preliminary alloy selection', 'Program proposal'],
  },
  {
    phase: 'Phase 2',
    title: 'Development & Optimization',
    duration: '3–9 months',
    icon: 'CogIcon',
    activities: ['Composition optimization', 'Process development', 'Specimen fabrication', 'Initial testing'],
  },
  {
    phase: 'Phase 3',
    title: 'Qualification Testing',
    duration: '2–6 months',
    icon: 'ClipboardDocumentCheckIcon',
    activities: ['Full property characterization', 'Environmental testing', 'Component-level validation', 'Data package'],
  },
  {
    phase: 'Phase 4',
    title: 'Production Transition',
    duration: '3–12 months',
    icon: 'RocketLaunchIcon',
    activities: ['Process scale-up', 'Operator qualification', 'Quality plan', 'Production readiness review'],
  },
];

export default function CommercializationTimeline() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Timeline
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            4-Phase <span className="text-accent">Commercialization</span> Timeline
          </h2>
        </div>

        <div className="relative">
          {/* Horizontal connector line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {phases.map((phase, i) => (
              <div key={phase.phase} className="relative">
                <div className="bg-card border border-border rounded-xl p-6 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center relative z-10">
                      <Icon name={phase.icon as 'MagnifyingGlassIcon'} size={18} className="text-primary" />
                    </div>
                    <span className="font-mono-spec text-[10px] text-accent font-bold">{phase.duration}</span>
                  </div>
                  <div className="font-mono-spec text-[10px] text-muted-foreground uppercase tracking-widest mb-1">{phase.phase}</div>
                  <h3 className="font-bold text-foreground mb-3">{phase.title}</h3>
                  <ul className="space-y-1.5">
                    {phase.activities.map((a) => (
                      <li key={a} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}