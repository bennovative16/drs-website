'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    icon: 'ComputerDesktopIcon',
    title: 'Computational Alloy Design',
    description: 'CALPHAD thermodynamic modeling and DFT calculations predict phase stability, elastic constants, and high-temperature behavior before any powder is synthesized.',
  },
  {
    icon: 'BeakerIcon',
    title: 'Powder Synthesis & Characterization',
    description: 'Gas-atomized or mechanically alloyed RHEA powders characterized by XRD, SEM/EDS, and particle size analysis to verify composition and morphology.',
  },
  {
    icon: 'CogIcon',
    title: 'Spray Parameter Development',
    description: 'Systematic DOE-based optimization of standoff distance, feed rate, carrier gas flow, and flame temperature to achieve target porosity and adhesion.',
  },
  {
    icon: 'ChartBarIcon',
    title: 'Performance Validation',
    description: 'Hardness mapping, cross-section SEM, pull-off adhesion, thermal cycling, and corrosion immersion testing against application-specific acceptance criteria.',
  },
];

export default function OptimizationProcess() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            DRS Approach
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground mb-4">
            The DRS <span className="text-accent">Optimization</span> Approach
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(100%-1.5rem)] w-12 h-px bg-gradient-to-r from-primary/40 to-transparent z-10" />
              )}
              <div className="bg-card border border-border rounded-xl p-6 card-hover h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name={step.icon as 'ComputerDesktopIcon'} size={18} className="text-primary" />
                  </div>
                  <span className="font-mono-spec text-accent text-xs font-bold">STEP {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-bold text-foreground mb-2 text-base">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}