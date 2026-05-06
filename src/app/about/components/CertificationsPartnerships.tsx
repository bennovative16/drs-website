import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const certifications = [
  { name: 'ISO 9001:2015', status: 'Certified', icon: 'CheckBadgeIcon' },
  { name: 'NADCAP', status: 'Pending', icon: 'ClockIcon' },
  { name: 'ASME', status: 'Planned', icon: 'CalendarDaysIcon' },
];

const partnershipTypes = [
  { title: 'Aerospace OEMs', description: 'Component-level coating development for turbine, propulsion, and structural applications.' },
  { title: 'Defense Programs', description: 'SBIR/STTR partnerships and direct program support for hypersonic, munitions, and propulsion.' },
  { title: 'National Laboratories', description: 'Joint R&D with DOE national labs on nuclear materials and advanced coating characterization.' },
  { title: 'Academic Institutions', description: 'Collaborative research programs with university materials science departments.' },
];

export default function CertificationsPartnerships() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <div className="section-label mb-5">Quality & Certifications</div>
            <h2 className="text-xl font-bold text-foreground mb-6">
              Quality <span className="text-accent">Standards</span>
            </h2>
            <div className="space-y-3 mb-8">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-center justify-between bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <Icon name={cert.icon as 'CheckBadgeIcon'} size={18} className="text-primary" />
                    <span className="font-medium text-foreground">{cert.name}</span>
                  </div>
                  <span className={`tag-chip text-[10px] ${cert.status === 'Certified' ? '' : 'opacity-60'}`}>
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Icon name="MapPinIcon" size={16} className="text-primary mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-foreground mb-0.5">Facility</div>
                  <div className="text-sm text-muted-foreground">3845 Technology Drive, Palo Alto, CA 94304</div>
                  <a href="mailto:info@drsresearch.com" className="text-sm text-accent hover:underline mt-1 block">
                    info@drsresearch.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Partnership Types */}
          <div>
            <div className="section-label mb-5">Partnerships</div>
            <h2 className="text-xl font-bold text-foreground mb-6">
              Partnership <span className="text-accent">Types</span>
            </h2>
            <div className="space-y-3">
              {partnershipTypes.map((pt) => (
                <div key={pt.title} className="bg-card border border-border rounded-lg p-4 card-hover">
                  <div className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <div>
                      <div className="font-medium text-foreground text-sm mb-0.5">{pt.title}</div>
                      <div className="text-xs text-muted-foreground">{pt.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/contact" className="btn-copper px-6 py-2.5">
                Discuss a Partnership
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}