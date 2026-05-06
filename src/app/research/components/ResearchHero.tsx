import React from 'react';

export default function ResearchHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] blob-secondary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Applied Research
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-4xl">
          Applied Research in Advanced Thermal Spray{' '}
          <span className="text-accent">and HEA Systems</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Six government-funded research programs spanning DOE, MDA, and USAF have built a systematic body of knowledge in RHEA alloy design, thermal spray process science, and application-specific coating development.
        </p>
      </div>
    </section>
  );
}