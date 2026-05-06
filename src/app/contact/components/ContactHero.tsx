import React from 'react';

export default function ContactHero() {
  return (
    <section className="relative pt-32 pb-12 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[300px] blob-primary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Contact DRS Research
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Let&apos;s Talk About Your{' '}
          <span className="text-accent">Coating Challenge</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Our engineering team responds within one business day. Share your application requirements and we&apos;ll propose a structured path forward.
        </p>
      </div>
    </section>
  );
}