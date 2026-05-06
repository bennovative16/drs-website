import React from 'react';

const rows = [
  { factor: 'Temperature Range', corrosion: '700°C+', thermal: '1800°C+', wear: '700–1200°C', dielectric: '-55°C to +350°C' },
  { factor: 'Corrosion Type', corrosion: 'Fluoride, Oxidation, Sulfidation', thermal: 'Oxidation', wear: 'Erosion-Corrosion', dielectric: 'N/A' },
  { factor: 'Wear Requirement', corrosion: 'Low', thermal: 'Moderate', wear: 'High', dielectric: 'Low' },
  { factor: 'Geometry', corrosion: 'Complex / Thick', thermal: 'Airfoil / Flat', wear: 'ID / OD', dielectric: 'Thin / Flat' },
];

const headers = ['Corrosion-Resistant', 'Thermal Barrier', 'Wear & Tribology', 'Dielectric'];

export default function MaterialsSelectionGuide() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Selection Guide
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Which System Fits Your <span className="text-accent">Environment?</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-5 py-4 text-muted-foreground font-mono-spec text-xs uppercase tracking-widest">Factor</th>
                {headers?.map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-accent font-semibold text-xs">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows?.map((row, i) => (
                <tr key={row?.factor} className={`border-b border-border/60 ${i % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                  <td className="px-5 py-4 font-medium text-foreground text-xs font-mono-spec uppercase tracking-wider">{row?.factor}</td>
                  <td className="px-5 py-4 text-muted-foreground text-xs">{row?.corrosion}</td>
                  <td className="px-5 py-4 text-muted-foreground text-xs">{row?.thermal}</td>
                  <td className="px-5 py-4 text-muted-foreground text-xs">{row?.wear}</td>
                  <td className="px-5 py-4 text-muted-foreground text-xs">{row?.dielectric}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
