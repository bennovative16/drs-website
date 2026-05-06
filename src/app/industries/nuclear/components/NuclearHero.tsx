import React from 'react';

export default function NuclearHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/3 w-[600px] h-[500px] blob-primary pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] blob-secondary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Industries · Nuclear / MSR
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Coatings for Molten Salt{' '}
          <span className="text-accent">Reactor Environments</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Fluoride salt at 700°C creates one of the most aggressive corrosion environments on earth. DRS RHEA coatings are engineered to survive it.
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
          {[
            { value: '700°C', label: 'Operating Temperature' },
            { value: '<10 μm/yr', label: 'Corrosion Rate' },
            { value: '5,000 hrs', label: 'Validated Exposure' },
            { value: '99.5%', label: 'Tritium Retention' },
          ]?.map((stat) => (
            <div key={stat?.label} className="bg-card border border-border rounded-lg p-4">
              <div className="stat-number text-xl">{stat?.value}</div>
              <div className="text-xs text-muted-foreground mt-1 font-mono-spec uppercase tracking-wider">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
