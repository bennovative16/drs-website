import React from 'react';

export default function CompanyStory() {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label flex items-center gap-3 mb-6">
          <span className="w-8 h-px bg-primary" />
          Our Story
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            DRS Research was founded by materials scientists and process engineers who spent careers watching high-performance hardware fail — not because of design flaws, but because the available coating options couldn&apos;t keep pace with operating requirements. The gap between what conventional thermal spray could deliver and what advanced aerospace, defense, and nuclear programs actually needed was widening.
          </p>
          <p>
            The answer, we believed, was in High Entropy Alloys — multi-principal-element systems whose configurational entropy promotes single-phase microstructures with exceptional thermal stability. But translating HEA science from academic coupons to production-ready thermal spray coatings required a different kind of organization: one that combined deep alloy design capability with thermal spray process expertise and a genuine willingness to engage on the hardest application problems.
          </p>
          <p>
            Starting with a DOE SBIR award in 2012, we built a systematic body of work across molten salt corrosion, hypersonic thermal protection, gun barrel erosion, and high-temperature dielectric systems. Each program added to a growing database of RHEA composition-process-performance relationships that no academic group or conventional coating vendor has assembled.
          </p>
          <p className="text-foreground font-medium">
            Today, DRS operates from our Palo Alto facility with active programs spanning four market verticals and six government-funded research awards. We remain small by design — every customer engagement is led by senior engineers who own both the science and the process.
          </p>
        </div>
      </div>
    </section>
  );
}