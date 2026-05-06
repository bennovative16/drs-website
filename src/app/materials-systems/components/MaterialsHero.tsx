import React from 'react';

export default function MaterialsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[400px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Materials Systems
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Engineered Materials{' '}
          <span className="text-accent">Architectures</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          DRS offers a portfolio of coating system architectures — each designed for a specific set of environmental challenges — from corrosion protection to thermal barriers to wear resistance.
        </p>
      </div>
    </section>
  );
}
