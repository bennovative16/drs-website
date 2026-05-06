'use client';

import React from 'react';

const elements = [
  { symbol: 'Mo', name: 'Molybdenum', number: 42, role: 'Strength' },
  { symbol: 'W', name: 'Tungsten', number: 74, role: 'High-Temp' },
  { symbol: 'Ta', name: 'Tantalum', number: 73, role: 'Oxidation' },
  { symbol: 'Nb', name: 'Niobium', number: 41, role: 'Ductility' },
  { symbol: 'Re', name: 'Rhenium', number: 75, role: 'Creep Res.' },
];

const properties = [
  { label: 'Hardness', value: '700–1200 HV', detail: 'Vickers, room temperature' },
  { label: 'Max Service Temperature', value: '1800°C+', detail: 'RHEA TBC systems' },
  { label: 'Adhesion Strength', value: '>70 MPa', detail: 'ASTM C633 pull-off' },
  { label: 'Porosity', value: '<2%', detail: 'Image analysis, HVOF process' },
  { label: 'Coating Thickness', value: '50–500μm', detail: 'Optimized for application' },
  { label: 'Corrosion Rate', value: '<10 μm/yr', detail: 'Fluoride salt immersion, 700°C' },
];

export default function RheaOverview() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Description + Periodic Elements */}
          <div>
            <div className="section-label mb-4">RHEA Composition</div>
            <h2 className="text-section-title font-bold text-foreground mb-5">
              Five-Element <span className="text-accent">Refractory</span> System
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              DRS RHEA coatings are based on quinary refractory alloy systems combining Mo, W, Ta, Nb, and Re in compositions optimized for target performance profiles. The high configurational entropy of these alloys promotes single-phase BCC or dual-phase BCC+HCP microstructures with exceptional thermal stability.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Unlike conventional binary or ternary alloys, RHEA systems resist phase decomposition at elevated temperatures — maintaining hardness and oxidation resistance where conventional coatings degrade within hours.
            </p>

            {/* Stylized periodic table elements */}
            <div className="flex flex-wrap gap-3">
              {elements?.map((el) => (
                <div
                  key={el?.symbol}
                  className="bg-card border border-primary/30 rounded-lg p-3 w-24 text-center hover:border-primary hover:bg-primary/5 transition-all duration-200 cursor-default"
                >
                  <div className="font-mono-spec text-[10px] text-muted-foreground mb-0.5">{el?.number}</div>
                  <div className="text-2xl font-bold text-accent font-mono-spec">{el?.symbol}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{el?.name}</div>
                  <div className="text-[9px] text-primary font-semibold mt-1 uppercase tracking-wide">{el?.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Key Properties */}
          <div>
            <div className="section-label mb-4">Key Properties</div>
            <h2 className="text-section-title font-bold text-foreground mb-5">
              Performance <span className="text-accent">Specifications</span>
            </h2>
            <div className="space-y-0">
              {properties?.map((prop, i) => (
                <div
                  key={prop?.label}
                  className={`flex items-center justify-between py-4 ${i < properties?.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div>
                    <div className="text-sm font-medium text-foreground">{prop?.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{prop?.detail}</div>
                  </div>
                  <div className="font-mono-spec text-accent font-bold text-sm text-right">{prop?.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}