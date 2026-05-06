'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const technologyLinks = [
  { label: 'Technology', href: '/technology' },
  { label: 'Process Innovation', href: '/process-innovation' },
  { label: 'Materials Systems', href: '/materials-systems' },
  { label: 'Component Enablement', href: '/component-enablement' },
];

const industryLinks = [
  { label: 'Nuclear / MSR', href: '/industries/nuclear' },
  { label: 'Aerospace', href: '/industries/aerospace' },
  { label: 'Defense', href: '/industries/defense' },
  { label: 'Electronics', href: '/industries/electronics' },
  { label: 'Industrial', href: '/industries/industrial' },
];

const navItems = [
  { label: 'Services', href: '/services' },
  { label: 'Research', href: '/research' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
];

function DropdownMenu({
  items,
  isOpen,
}: {
  items: { label: string; href: string }[];
  isOpen: boolean;
}) {
  return (
    <div
      className={`absolute top-full left-0 mt-2 dropdown-menu transition-all duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'
      }`}
      style={{ zIndex: 100 }}
    >
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="dropdown-item">
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false);
  const techRef = useRef<HTMLDivElement>(null);
  const industryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (techRef.current && !techRef.current.contains(e.target as Node)) setTechOpen(false);
      if (industryRef.current && !industryRef.current.contains(e.target as Node)) setIndustryOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <AppLogo size={32} />
              <span className="font-bold text-lg tracking-tight">
                <span className="text-foreground">DRS</span>
                <span className="text-accent"> Research</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {/* Technology Dropdown */}
              <div ref={techRef} className="relative">
                <button
                  className="nav-link flex items-center gap-1 py-2"
                  onMouseEnter={() => setTechOpen(true)}
                  onMouseLeave={() => setTechOpen(false)}
                  onClick={() => setTechOpen(!techOpen)}
                  aria-expanded={techOpen}
                >
                  Technology
                  <Icon name="ChevronDownIcon" size={14} className={`transition-transform duration-200 ${techOpen ? 'rotate-180' : ''}`} />
                </button>
                <div
                  onMouseEnter={() => setTechOpen(true)}
                  onMouseLeave={() => setTechOpen(false)}
                >
                  <DropdownMenu items={technologyLinks} isOpen={techOpen} />
                </div>
              </div>

              {/* Industries Dropdown */}
              <div ref={industryRef} className="relative">
                <button
                  className="nav-link flex items-center gap-1 py-2"
                  onMouseEnter={() => setIndustryOpen(true)}
                  onMouseLeave={() => setIndustryOpen(false)}
                  onClick={() => setIndustryOpen(!industryOpen)}
                  aria-expanded={industryOpen}
                >
                  Industries
                  <Icon name="ChevronDownIcon" size={14} className={`transition-transform duration-200 ${industryOpen ? 'rotate-180' : ''}`} />
                </button>
                <div
                  onMouseEnter={() => setIndustryOpen(true)}
                  onMouseLeave={() => setIndustryOpen(false)}
                >
                  <DropdownMenu items={industryLinks} isOpen={industryOpen} />
                </div>
              </div>

              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link py-2">
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link href="/contact" className="btn-copper hidden sm:inline-flex">
                Contact Us
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
              <button
                className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Icon name="Bars3Icon" size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col" style={{ background: 'rgba(14,26,43,0.98)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center justify-between px-6 h-16 border-b border-border">
            <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
              <AppLogo size={32} />
              <span className="font-bold text-lg">
                <span className="text-foreground">DRS</span>
                <span className="text-accent"> Research</span>
              </span>
            </Link>
            <button
              className="p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <Icon name="XMarkIcon" size={22} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1">
            <div className="section-label mb-4">Technology</div>
            {technologyLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-muted-foreground hover:text-accent transition-colors text-base border-b border-border/40"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="section-label mb-4 mt-6">Industries</div>
            {industryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-muted-foreground hover:text-accent transition-colors text-base border-b border-border/40"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="section-label mb-4 mt-6">Company</div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-muted-foreground hover:text-accent transition-colors text-base border-b border-border/40"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-8">
              <Link
                href="/contact"
                className="btn-copper w-full justify-center text-center"
                onClick={() => setMobileOpen(false)}
              >
                Contact Us
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}