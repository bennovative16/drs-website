'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const stats = [
  { value: '1800°C+', label: 'Thermal Performance' },
  { value: '>70 MPa', label: 'Adhesion Strength' },
  { value: '15,000 hr', label: 'Field Validated' },
  { value: '50–500μm', label: 'Optimized Thickness' },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const NUM = 60;

    for (let i = 0; i < NUM; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < NUM; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        for (let j = i + 1; j < NUM; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(184,146,106,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(184,146,106,0.5)';
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-texture" />
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />

      {/* Atmospheric blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 blob-primary pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 blob-secondary pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-4xl">
          {/* Label */}
          <div
            className={`section-label flex items-center gap-3 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-8 h-px bg-primary" />
            RHEA Thermal Spray Coatings
            <span className="w-8 h-px bg-primary" />
          </div>

          {/* Headline */}
          <h1
            className={`text-hero-xl font-extrabold text-foreground mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Engineering Coatings for{' '}
            <span className="text-accent">Extreme</span>{' '}
            Environments
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg text-muted-foreground leading-relaxed max-w-2xl mb-10 transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            RHEA thermal spray coatings that outperform conventional solutions where temperatures exceed
            1000°C, corrosion is relentless, and failure is not an option.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 mb-20 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Link href="/technology" className="btn-copper text-base px-6 py-3">
              Explore Our Technology
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <Link href="/industries/aerospace" className="btn-outline-copper text-base px-6 py-3">
              View Applications
              <Icon name="ArrowTopRightOnSquareIcon" size={16} />
            </Link>
          </div>

          {/* Stat badges */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-4 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 hover:border-primary/50 transition-all duration-300 hover:bg-card"
              >
                <div className="stat-number text-xl mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-mono-spec uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--background))' }}
      />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="section-label text-[10px]">Scroll</span>
        <div className="w-px h-8 bg-primary pulse-glow" />
      </div>
    </section>
  );
}