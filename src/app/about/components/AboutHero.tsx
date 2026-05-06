import React from 'react';

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[600px] h-[400px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          About DRS Research
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Built to Solve Coating Problems{' '}
          <span className="text-accent">Others Can&apos;t</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          DRS Research is an advanced materials company founded on the principle that the most demanding operating environments deserve purpose-engineered coating solutions — not catalogue products.
        </p>
      </div>
    </section>
  );
}