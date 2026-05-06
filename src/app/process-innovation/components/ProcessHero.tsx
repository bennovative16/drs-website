import React from 'react';

export default function ProcessHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-60" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[400px] blob-primary pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] blob-secondary pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-label flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Process Innovation
        </div>
        <h1 className="text-hero-xl font-extrabold text-foreground mb-5 max-w-3xl">
          Advanced Thermal Spray{' '}
          <span className="text-accent">Process Engineering</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          DRS has developed proprietary process capabilities that go beyond conventional thermal spray — enabling coatings on geometries, thicknesses, and substrates that others cannot reach.
        </p>
        <div className="mt-10 flex flex-wrap gap-6">
          {[
            { label: '>5mm', desc: 'Thick Layer Capability' },
            { label: '12mm', desc: 'Min. Bore Diameter' },
            { label: '>70 MPa', desc: 'Adhesion Strength' },
            { label: '<2%', desc: 'Porosity Achieved' },
          ]?.map((stat) => (
            <div key={stat?.label} className="flex flex-col">
              <span className="stat-number">{stat?.label}</span>
              <span className="text-xs text-muted-foreground font-mono-spec uppercase tracking-widest mt-1">{stat?.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
