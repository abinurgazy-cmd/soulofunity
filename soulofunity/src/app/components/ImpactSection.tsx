'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface FocusCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  targetLabel: string;
  progressPercent: number;
  progressColor: string;
}

function ProgressCard({ card, animate }: { card: FocusCard; animate: boolean }) {
  return (
    <div className="card-hover bg-card rounded-3xl p-6 md:p-8 border border-border/60 shadow-sm flex flex-col gap-5">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
        {card.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-foreground mb-2">{card.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium text-muted-foreground">{card.targetLabel}</span>
          <span className="text-sm font-bold" style={{ color: card.progressColor }}>
            {card.progressPercent}%
          </span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-[1400ms] ease-out"
            style={{
              width: animate ? `${card.progressPercent}%` : '0%',
              background: `linear-gradient(90deg, ${card.progressColor}, ${card.progressColor}cc)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ImpactSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  const focusAreas: FocusCard[] = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path d="M12 2a10 10 0 0 1 10 10c0 4-2.5 7.5-6 9.3M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10" />
          <path d="M12 6v6l3 3" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      title: t.card1_title,
      description: t.card1_desc,
      targetLabel: t.card1_target,
      progressPercent: 75,
      progressColor: '#006e2f',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: t.card2_title,
      description: t.card2_desc,
      targetLabel: t.card2_target,
      progressPercent: 90,
      progressColor: '#34a853',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      title: t.card3_title,
      description: t.card3_desc,
      targetLabel: t.card3_target,
      progressPercent: 60,
      progressColor: '#1a7a3d',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            setAnimate(true);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    const targets = sectionRef.current?.querySelectorAll('.reveal-up, .stagger-parent');
    targets?.forEach((el) => observer.observe(el));
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="events"
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF9F7 0%, #f0f7f2 50%, #FAF9F7 100%)' }}
    >
      <div className="absolute inset-0 noise-overlay z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="reveal-up flex items-center justify-center gap-2 mb-4">
            <span className="w-6 h-0.5 bg-primary rounded-full inline-block" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">{t.impact_eyebrow}</span>
            <span className="w-6 h-0.5 bg-primary rounded-full inline-block" />
          </div>
          <h2 className="reveal-up text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            {t.impact_title_1}{' '}
            <span className="gradient-text">{t.impact_title_2}</span>
          </h2>
          <p className="reveal-up text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            {t.impact_subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div className="stagger-parent grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {focusAreas.map((card) => (
            <div key={card.title} className="stagger-child">
              <ProgressCard card={card} animate={animate} />
            </div>
          ))}
        </div>

        {/* Bottom stats row — removed 15+ countries */}
        <div className="stagger-parent grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 pt-12 border-t border-border/40">
          {[
            { value: '100+', label: t.stat_volunteers },
            { value: '3', label: t.stat_focus },
            { value: '$2k+', label: t.stat_funds },
          ].map((stat) => (
            <div key={stat.label} className="stagger-child text-center">
              <p className="text-3xl md:text-4xl font-extrabold gradient-text">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}