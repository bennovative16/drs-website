'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const industries = [
{
  title: 'Nuclear / MSR',
  description: 'Fluoride salt corrosion resistance at 700°C. Tritium containment coatings for next-gen molten salt reactors.',
  href: '/industries/nuclear',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_110e00dca-1765087604650.png",
  alt: 'Nuclear reactor core glowing blue in dark water, dramatic industrial lighting, deep shadows, atmospheric',
  stat: '700°C',
  statLabel: 'Operating Temp'
},
{
  title: 'Aerospace',
  description: 'TBC systems surviving 1400°C and 500+ thermal cycles. Chrome-free alternatives for REACH compliance.',
  href: '/industries/aerospace',
  image: "https://images.unsplash.com/photo-1666987167586-9e33e3c46aa4",
  alt: 'Jet engine turbine blades close-up, dark metallic surfaces, dramatic industrial lighting, moody atmosphere',
  stat: '1400°C',
  statLabel: 'TBC Rating'
},
{
  title: 'Defense',
  description: 'Hypersonic vehicle TBCs exceeding 1800°C. Erosion-resistant coatings for gun barrels and rocket nozzles.',
  href: '/industries/defense',
  image: "https://images.unsplash.com/photo-1697883954416-b0d04f555168",
  alt: 'Military aircraft on dark tarmac at dusk, dramatic silhouette, low-key industrial atmosphere, deep shadows',
  stat: '1800°C+',
  statLabel: 'Hypersonic TBC'
},
{
  title: 'Industrial',
  description: '15,000-hour validated service life in hot corrosion environments. 4.2× service life extension vs. conventional coatings.',
  href: '/industries/industrial',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1656bb445-1767522760749.png",
  alt: 'Industrial steel plant interior at night, glowing molten metal, dark atmospheric environment, dramatic shadows',
  stat: '4.2×',
  statLabel: 'Service Life'
}];


export default function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.industry-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0) scale(1)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Industry Applications
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-section-title font-bold text-foreground mb-4">
            Built for the World's{' '}
            <span className="text-accent">Hardest Operating</span> Environments
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Validated across the most demanding industrial sectors where coating failure has mission-critical consequences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((industry) =>
          <Link
            key={industry.title}
            href={industry.href}
            className="industry-card group relative overflow-hidden rounded-xl aspect-[3/4] block"
            style={{ opacity: 0, transform: 'translateY(24px) scale(0.98)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            
              {/* Image */}
              <AppImage
              src={industry.image}
              alt={industry.alt}
              fill
              className="industries-grid-img object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            

              {/* Gradient scrim — dark to transparent from bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-background/10" />

              {/* Copper border on hover */}
              <div className="absolute inset-0 border border-border rounded-xl group-hover:border-primary/50 transition-colors duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="mb-3">
                  <div className="font-mono-spec text-accent font-bold text-lg leading-none">{industry.stat}</div>
                  <div className="text-xs text-muted-foreground font-mono-spec uppercase tracking-wider">{industry.statLabel}</div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">{industry.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {industry.description}
                </p>
                <div className="flex items-center gap-1.5 mt-3 text-primary text-sm font-semibold">
                  <span>Learn More</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>);

}