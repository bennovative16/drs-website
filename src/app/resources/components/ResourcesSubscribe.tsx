'use client';

import React, { useState } from 'react';

export default function ResourcesSubscribe() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(184,146,106,0.15) 0%, rgba(14,26,43,0.8) 50%, rgba(74,144,226,0.08) 100%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px copper-rule" />
      <div className="absolute bottom-0 left-0 right-0 h-px copper-rule" />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="section-label flex items-center justify-center gap-3 mb-5">
          <span className="w-8 h-px bg-primary" />
          Stay Updated
          <span className="w-8 h-px bg-primary" />
        </div>
        <h2 className="text-section-title font-bold text-foreground mb-4">
          Stay Updated on DRS Research <span className="text-accent">Publications</span>
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          We publish 2–4 technical updates per quarter. No spam — only substantive content for engineers working on extreme environment problems.
        </p>

        {submitted ? (
          <div className="bg-primary/10 border border-primary/30 rounded-xl p-6">
            <div className="text-accent font-semibold mb-1">You&apos;re subscribed.</div>
            <div className="text-sm text-muted-foreground">We&apos;ll send you our next technical update when it&apos;s published.</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="form-input flex-1"
              required
            />
            <button type="submit" className="btn-copper shrink-0">
              Subscribe
            </button>
          </form>
        )}
        <p className="text-xs text-muted-foreground mt-4">
          We publish 2–4 technical updates per quarter. No spam.
        </p>
      </div>
    </section>
  );
}
