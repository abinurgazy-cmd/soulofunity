'use client';
import React, { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function MissionsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const missions = [
    {
      number: '01',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.6}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      ),
      title: t?.mission1_title,
      description: t?.mission1_desc,
      tag: t?.mission1_tag,
    },
    {
      number: '02',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.6}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      ),
      title: t?.mission2_title,
      description: t?.mission2_desc,
      tag: t?.mission2_tag,
    },
    {
      number: '03',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.6}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      ),
      title: t?.mission3_title,
      description: t?.mission3_desc,
      tag: t?.mission3_tag,
    },
    {
      number: '04',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.6}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      title: t?.mission4_title,
      description: t?.mission4_desc,
      tag: t?.mission4_tag,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.08 }
    );
    const targets = sectionRef?.current?.querySelectorAll('.reveal-up');
    targets?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="events"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16 reveal-up">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-6 h-px bg-primary inline-block" />
            {t?.missions_eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.08] mb-4">
            {t?.missions_title_1}{' '}
            <span className="text-primary">{t?.missions_title_2}</span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            {t?.missions_subtitle}
          </p>
        </div>

        {/* Missions grid — asymmetric bento layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 reveal-up">
          {/* Large featured card (Communication) */}
          <div className="md:row-span-2 bg-primary rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[320px] hover:shadow-xl transition-all duration-300 group">
            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-white">
                  {missions?.[0]?.icon}
                </div>
                <span className="text-white/30 text-5xl font-bold leading-none">{missions?.[0]?.number}</span>
              </div>
              <span className="inline-block text-[10px] font-bold text-white/60 uppercase tracking-widest bg-white/10 rounded-full px-3 py-1 mb-4">
                {missions?.[0]?.tag}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                {missions?.[0]?.title}
              </h3>
              <p className="text-white/70 text-base leading-relaxed font-light">
                {missions?.[0]?.description}
              </p>
            </div>
          </div>

          {/* Smaller cards */}
          {missions?.slice(1)?.map((mission) => (
            <div
              key={mission?.number}
              className="bg-[#f8faf9] rounded-3xl p-7 flex flex-col gap-4 border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {mission?.icon}
                </div>
                <span className="text-gray-200 text-3xl font-bold leading-none">{mission?.number}</span>
              </div>
              <span className="inline-block text-[10px] font-bold text-primary/70 uppercase tracking-widest bg-primary/8 rounded-full px-3 py-1 w-fit"
                style={{ backgroundColor: 'rgba(0,110,47,0.08)' }}>
                {mission?.tag}
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{mission?.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-light">{mission?.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 pt-12 border-t border-gray-100 reveal-up">
          {[
            { value: '100+', label: t?.stat_volunteers },
            { value: '4', label: t?.stat_missions },
            { value: '$2k+', label: t?.stat_funds },
          ]?.map((stat) => (
            <div key={stat?.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">{stat?.value}</p>
              <p className="text-sm text-gray-400 mt-1 font-medium">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
