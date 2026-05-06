import React from 'react';
import Icon from '@/components/ui/AppIcon';

const models = [
  {
    icon: 'BuildingOfficeIcon',
    title: 'Sponsored Research',
    description:
      'Industry-sponsored programs where DRS leads technical development with full data rights transferred to the sponsor. Suitable for proprietary application development where the customer owns the resulting IP.',
    details: ['Full IP transfer to sponsor', 'Milestone-based deliverables', 'Joint publication rights negotiable', 'NDA-protected throughout'],
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'Government & Defense Programs',
    description:
      'SBIR and STTR programs where DRS serves as the small business prime or subcontractor. Active relationships with DOE, MDA, and USAF program offices across TRL 3–7 development stages.',
    details: ['SBIR Phase I/II experience', 'STTR university partnerships', 'DOE / MDA / USAF agencies', 'TRL 3–7 development'],
  },
  {
    icon: 'AcademicCapIcon',
    title: 'Academic Partnerships',
    description:
      'Collaborative research with university materials science and mechanical engineering departments. DRS provides industrial application context and process expertise; academic partners provide characterization capabilities and graduate student effort.',
    details: ['Joint publication authorship', 'Graduate student projects', 'Shared characterization access', 'Co-PI arrangements'],
  },
];

export default function CollaborationModels() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Collaboration
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Three <span className="text-accent">Collaboration</span> Models
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <div key={model.title} className="bg-card border border-border rounded-xl p-7 card-hover flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <Icon name={model.icon as 'BuildingOfficeIcon'} size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">{model.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{model.description}</p>
              <ul className="space-y-2">
                {model.details.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name="CheckIcon" size={12} className="text-primary shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}