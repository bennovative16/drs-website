'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    question: 'How long does a custom coating development program take?',
    answer:
      'A full custom coating development program typically runs 6–12 months from initial scoping through performance validation. Programs focused on process optimization for an existing alloy system can often be completed in 4–8 months. We provide a detailed program plan with milestones after the initial technical review.',
  },
  {
    question: 'Do you work with non-disclosure agreements?',
    answer:
      'Yes. All initial technical discussions are covered by a mutual NDA prior to any exchange of proprietary application data or design information. We routinely work under NDAs with aerospace and defense customers and understand the sensitivity of program information.',
  },
  {
    question: 'Can DRS coat components we supply, or do you only develop coating specifications?',
    answer:
      'DRS provides both services. We can develop coating specifications and process documentation for your internal production team, or coat customer-supplied components at our Palo Alto facility. For production programs, we also support technology transfer to your preferred coating supplier.',
  },
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-muted/20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="section-label flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            FAQ
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Common Questions</h2>
        </div>

        <div className="space-y-0">
          {faqs?.map((faq, i) => (
            <div key={i} className="accordion-item">
              <button
                className="accordion-trigger"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="pr-4 text-base">{faq?.question}</span>
                <Icon
                  name={openIndex === i ? 'MinusIcon' : 'PlusIcon'}
                  size={18}
                  className={`shrink-0 transition-colors ${openIndex === i ? 'text-accent' : 'text-muted-foreground'}`}
                />
              </button>
              <div className={`accordion-content ${openIndex === i ? 'open' : ''}`}>
                <p className="text-sm text-muted-foreground leading-relaxed pb-5">{faq?.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}