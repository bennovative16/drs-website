import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const quickLinks = [
  { label: 'Technology', href: '/technology' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries/nuclear' },
  { label: 'Research', href: '/research' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const industryLinks = [
  { label: 'Nuclear / MSR', href: '/industries/nuclear' },
  { label: 'Aerospace', href: '/industries/aerospace' },
  { label: 'Defense', href: '/industries/defense' },
  { label: 'Electronics', href: '/industries/electronics' },
  { label: 'Industrial', href: '/industries/industrial' },
];

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={36} />
              <span className="font-bold text-xl">
                <span className="text-foreground">DRS</span>
                <span className="text-accent"> Research</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Advanced coating solutions for extreme environments.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Icon name="MapPinIcon" size={14} className="text-primary mt-0.5 shrink-0" />
                <span>3845 Technology Drive<br />Palo Alto, CA 94304</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="EnvelopeIcon" size={14} className="text-primary shrink-0" />
                <a href="mailto:info@drsresearch.com" className="hover:text-accent transition-colors">
                  info@drsresearch.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks?.map((link) => (
                <li key={link?.href}>
                  <Link
                    href={link?.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Industries */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
              Industries
            </h3>
            <ul className="space-y-2.5">
              {industryLinks?.map((link) => (
                <li key={link?.href}>
                  <Link
                    href={link?.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="copper-rule mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 DRS Research. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}