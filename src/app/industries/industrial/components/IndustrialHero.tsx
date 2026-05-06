import React from 'react';

export default function IndustrialHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Industries · Industrial
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Coating Solutions for Industrial{' '}
          <span className="text-accent">Process Environments</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Heat exchangers, furnace components, and process vessels face combined corrosion, erosion, and thermal fatigue. DRS coatings deliver measurable service life improvement.
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
          {[
            { value: '900°C', label: 'Corrosion Resistance' },
            { value: '<20 μm/yr', label: 'Corrosion Rate' },
            { value: '15,000 hrs', label: 'Field Validated' },
            { value: '4.2×', label: 'Service Life Improvement' },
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
