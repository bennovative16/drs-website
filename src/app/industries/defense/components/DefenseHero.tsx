import React from 'react';

export default function DefenseHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Industries · Defense
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Coating Solutions for Defense&apos;s{' '}
          <span className="text-accent">Most Demanding Applications</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Hypersonic vehicles, missile systems, and defense structures push materials to their absolute limits. DRS delivers protection where conventional coatings fail.
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
          {[
            { value: '>1800°C', label: 'Surface Temperature' },
            { value: '700–1200 HV', label: 'Hardness Range' },
            { value: '12mm', label: 'Min. Bore Diameter' },
            { value: 'UHTC', label: 'Top Coat System' },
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
