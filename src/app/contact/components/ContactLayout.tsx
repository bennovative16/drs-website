'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const industries = ['Aerospace', 'Defense', 'Nuclear / MSR', 'Electronics', 'Industrial', 'Other'];
const programTypes = ['Custom Coating Development', 'Pilot Component Production', 'Process Optimization', 'Long-Term Partnership', 'Research Collaboration', 'Not Sure Yet'];

export default function ContactLayout() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    industry: '',
    programType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend/API here
    setSubmitted(true);
  };

  return (
    <section className="py-12 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-card border border-primary/30 rounded-xl p-10 text-center copper-glow-sm">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5">
                  <Icon name="CheckCircleIcon" size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Message Received</h3>
                <p className="text-muted-foreground">
                  Thank you for reaching out. A DRS engineer will respond within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="form-label">First Name *</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="James"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="form-label">Last Name *</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Hartwell"
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="form-label">Company *</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Pratt & Whitney"
                    className="form-input"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="form-label">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="j.hartwell@company.com"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">Phone (Optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (650) 555-0100"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="industry" className="form-label">Industry *</label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      value={formData.industry}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select industry...</option>
                      {industries.map((ind) => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="programType" className="form-label">Program Type</label>
                    <select
                      id="programType"
                      name="programType"
                      value={formData.programType}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select program...</option>
                      {programTypes.map((pt) => (
                        <option key={pt} value={pt}>{pt}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="form-label">Describe Your Coating Challenge *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your application environment, current coating limitations, and performance targets..."
                    className="form-input resize-none"
                  />
                </div>
                <button type="submit" className="btn-copper w-full justify-center py-3.5 text-base">
                  Send Message
                  <Icon name="PaperAirplaneIcon" size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Right: Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-5">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name="MapPinIcon" size={14} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Address</div>
                    <div className="text-sm text-foreground">
                      3845 Technology Drive<br />Palo Alto, CA 94304
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name="EnvelopeIcon" size={14} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Email</div>
                    <a href="mailto:info@drsresearch.com" className="text-sm text-accent hover:underline">
                      info@drsresearch.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon name="ClockIcon" size={14} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Response Time</div>
                    <div className="text-sm text-foreground">Within 1 business day</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div
                className="h-48 relative flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0F1D2F 0%, #162236 100%)' }}
              >
                <div className="absolute inset-0 grid-texture opacity-60" />
                <div className="relative z-10 text-center">
                  <Icon name="MapIcon" size={32} className="text-primary mx-auto mb-2" />
                  <div className="text-sm text-muted-foreground">Palo Alto, CA 94304</div>
                  <div className="font-mono-spec text-xs text-accent mt-1">37.4419° N, 122.1430° W</div>
                </div>
              </div>
              <div className="p-4 border-t border-border">
                <a
                  href="https://maps.google.com/?q=3845+Technology+Drive+Palo+Alto+CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                >
                  <Icon name="ArrowTopRightOnSquareIcon" size={13} />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}