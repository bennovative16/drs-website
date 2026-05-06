import React from 'react';

export default function MissionVision() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="section-label mb-4">Mission</div>
            <h2 className="text-xl font-bold text-foreground mb-4">
              Enabling <span className="text-accent">Extreme Performance</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To develop and deploy advanced RHEA thermal spray coating systems that enable next-generation hardware to operate reliably in environments — temperatures, corrosion, wear, and radiation — that exceed the capability of any existing commercial coating technology.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="section-label mb-4">Vision</div>
            <h2 className="text-xl font-bold text-foreground mb-4">
              The <span className="text-accent">Standard</span> for Extreme Coatings
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To become the recognized technical authority and preferred development partner for protective coating systems in aerospace, defense, nuclear, and industrial applications — where the cost of coating failure is measured in mission outcomes, not dollars.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}