import React from 'react';
import Icon from '@/components/ui/AppIcon';

const items = [
  { icon: 'LockClosedIcon', label: 'NDA-Protected Discussions' },
  { icon: 'ClockIcon', label: '1 Business Day Response' },
  { icon: 'ShieldCheckIcon', label: 'ISO 9001:2015 Certified' },
  { icon: 'AcademicCapIcon', label: 'Government-Funded R&D' },
];

export default function ContactReassurance() {
  return (
    <section className="py-10 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 text-sm text-muted-foreground">
              <Icon name={item.icon as 'LockClosedIcon'} size={16} className="text-primary" />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}