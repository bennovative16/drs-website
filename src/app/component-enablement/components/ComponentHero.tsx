import React from 'react';

export default function ComponentHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[400px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Component Enablement
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Component-Level{' '}
          <span className="text-accent">Coating Solutions</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          DRS doesn&apos;t just coat surfaces — we engineer coating systems around the specific geometry, loading, and lifecycle requirements of your critical components.
        </p>
      </div>
    </section>
  );
}
