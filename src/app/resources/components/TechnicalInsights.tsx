'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const articles = [
  {
    date: 'March 2024',
    title: 'Why Multi-Principal-Element Alloys Outperform Single-Element Coatings in Fluoride Environments',
    excerpt: 'A technical examination of the corrosion mechanisms in molten fluoride salt and how RHEA composition engineering addresses each failure mode at the atomic scale.',
  },
  {
    date: 'January 2024',
    title: 'The Case for Internal Diameter Thermal Spray in Aerospace Landing Systems',
    excerpt: 'Comparing ID HVOF, electroplating, and sleeve-based approaches for landing gear bore restoration — performance, weight, and compliance considerations.',
  },
  {
    date: 'November 2023',
    title: 'CALPHAD-Guided Alloy Selection for Thermal Spray Feedstocks',
    excerpt: 'How computational thermodynamics accelerates the development cycle for new HEA compositions — from phase diagram prediction to spray trial validation.',
  },
];

export default function TechnicalInsights() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.insight-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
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
    <section ref={sectionRef} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="section-label flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            Technical Insights
          </div>
          <h2 className="text-section-title font-bold text-foreground">
            Technical <span className="text-accent">Insights</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div
              key={article.title}
              className="insight-card bg-card border border-border rounded-xl p-6 card-hover flex flex-col"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
            >
              <div className="font-mono-spec text-xs text-muted-foreground mb-3">{article.date}</div>
              <h3 className="font-bold text-foreground leading-snug mb-3 flex-1">{article.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{article.excerpt}</p>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-primary transition-colors mt-auto group">
                Read More
                <Icon name="ArrowRightIcon" size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
