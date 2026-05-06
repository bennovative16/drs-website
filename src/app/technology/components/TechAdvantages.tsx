import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function TechAdvantages() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Thin Coating Advantage */}
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Icon name="AdjustmentsHorizontalIcon" size={20} className="text-primary" />
              </div>
              <span className="section-label text-[10px]">Thin Coating Advantage</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              50–500μm: <span className="text-accent">Precision Thickness Control</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              DRS coatings are engineered to deliver full protection at 50–500μm — thin enough to preserve dimensional tolerances on precision components while thick enough for long-term service life. Conventional thermal spray often requires 1–2mm for equivalent protection.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {['50μm', '200μm', '500μm']?.map((val) => (
                <div key={val} className="bg-background/60 rounded-lg p-3 text-center border border-border/50">
                  <div className="font-mono-spec text-accent font-bold text-base">{val}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wider">Range</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chrome-Free Advantage */}
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center">
                <Icon name="ShieldCheckIcon" size={20} className="text-secondary" />
              </div>
              <span className="section-label text-[10px] text-secondary">Chrome-Free Advantage</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              REACH-Compliant <span className="text-accent">Chrome-Free Formulations</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Hexavalent chromium (Cr6+) is subject to increasing regulatory restriction under REACH and RoHS. DRS RHEA coatings provide equivalent or superior corrosion and wear protection without chromium, enabling compliance with current and anticipated future regulations.
            </p>
            <div className="space-y-2">
              {['REACH Compliant', 'RoHS Compatible', 'No Cr6+ Hazardous Waste', 'Aerospace Qualified Path']?.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Icon name="CheckCircleIcon" size={14} className="text-primary shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}