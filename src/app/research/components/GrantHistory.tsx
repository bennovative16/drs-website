import React from 'react';

const grants = [
  {
    year: '2023',
    agency: 'DOE',
    program: 'STTR Phase I',
    title: 'RHEA Thermal Spray Coatings for Molten Salt Reactor Structural Components',
    amount: '$200K',
  },
  {
    year: '2014',
    agency: 'DOE',
    program: 'STTR Phase II',
    title: 'Advanced Bimetallic Coating Systems for Nuclear Fuel Cladding Applications',
    amount: '$1.1M',
  },
  {
    year: '2013',
    agency: 'DOE',
    program: 'STTR Phase I',
    title: 'High-Temperature Dielectric Coatings for Extreme Environment Power Electronics',
    amount: '$150K',
  },
  {
    year: '2013',
    agency: 'DOE',
    program: 'STTR Phase I',
    title: 'Multilayer Thermal Barrier Coating Architectures for Advanced Nuclear Reactors',
    amount: '$150K',
  },
  {
    year: '2013',
    agency: 'MDA',
    program: 'SBIR Phase I',
    title: 'Refractory HEA Coatings for Hypersonic Vehicle Thermal Protection Systems',
    amount: '$150K',
  },
  {
    year: '2012',
    agency: 'USAF',
    program: 'SBIR Phase I',
    title: 'Erosion-Resistant HVOF Coatings for Gun Barrel Internal Diameter Applications',
    amount: '$150K',
  },
];

const agencyColors: Record<string, string> = {
  DOE: 'text-accent border-primary/40 bg-primary/10',
  MDA: 'text-secondary border-secondary/40 bg-secondary/10',
  USAF: 'text-foreground border-border bg-muted/40',
};

export default function GrantHistory() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="section-label flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              Government Funding History
            </div>
            <h2 className="text-section-title font-bold text-foreground">
              Six <span className="text-accent">Grant Awards</span>
            </h2>
          </div>
          <div className="flex gap-4">
            {['DOE', 'MDA', 'USAF'].map((agency) => (
              <div key={agency} className={`tag-chip px-3 py-1 rounded-full border font-mono-spec text-xs ${agencyColors[agency]}`}>
                {agency}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {grants.map((grant, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 card-hover group"
            >
              {/* Year */}
              <div className="font-mono-spec text-2xl font-bold text-muted-foreground/40 w-16 shrink-0 group-hover:text-primary/40 transition-colors">
                {grant.year}
              </div>

              {/* Agency + Program */}
              <div className="flex items-center gap-2 w-40 shrink-0">
                <span className={`tag-chip text-[10px] px-2.5 py-0.5 border rounded-full ${agencyColors[grant.agency]}`}>
                  {grant.agency}
                </span>
                <span className="font-mono-spec text-xs text-muted-foreground">{grant.program}</span>
              </div>

              {/* Title */}
              <div className="flex-1 text-sm text-foreground leading-snug">{grant.title}</div>

              {/* Amount */}
              <div className="font-mono-spec text-accent font-bold text-sm shrink-0">{grant.amount}</div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '6', label: 'Total Awards' },
            { value: '$1.9M+', label: 'Total Funding' },
            { value: '3', label: 'Federal Agencies' },
            { value: '2012–2023', label: 'Active Period' },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="font-mono-spec text-accent font-bold text-xl mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}