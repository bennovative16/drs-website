import React from 'react';

export default function TechnologyHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blob-primary pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Core Technology
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          RHEA <span className="text-accent">Coating</span> Technology
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Refractory High Entropy Alloys represent the next generation of protective coatings — multi-principal-element systems engineered at the atomic level for performance in environments where conventional alloys fail.
        </p>
      </div>
    </section>
  );
}