import React from 'react';

export default function ElectronicsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] blob-secondary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Industries · Electronics
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          High-Temperature Dielectric Coatings for{' '}
          <span className="text-accent">Extreme Electronics</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Power electronics in downhole, aerospace, and defense applications require capacitors and dielectric systems that perform reliably from -55°C to +350°C.
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
          {[
            { value: '-55°C to +350°C', label: 'Operating Range' },
            { value: '±5% ΔC/C', label: 'Capacitance Stability' },
            { value: '>10 MV/m', label: 'Dielectric Strength' },
            { value: 'MLCC', label: 'Primary Application' },
          ]?.map((stat) => (
            <div key={stat?.label} className="bg-card border border-border rounded-lg p-4">
              <div className="stat-number text-lg leading-tight">{stat?.value}</div>
              <div className="text-xs text-muted-foreground mt-1 font-mono-spec uppercase tracking-wider">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
