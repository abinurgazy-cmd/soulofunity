'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const features = [
  {
    icon:
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>,

    title: t?.about_feat1_title,
    description: t?.about_feat1_desc
  },
  {
    icon:
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>,

    title: t?.about_feat2_title,
    description: t?.about_feat2_desc
  }];


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    const targets = sectionRef?.current?.querySelectorAll('.reveal-up');
    targets?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-[#f8faf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: Photo */}
          <div className="reveal-up relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_183c07b13-1776148697843.png"
                alt="Teacher sitting with a group of young children in a bright classroom, helping them learn and read, warm and encouraging atmosphere"
                width={640}
                height={480}
                className="w-full object-cover rounded-3xl"
                sizes="(max-width: 1024px) 100vw, 50vw" />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/15 to-transparent rounded-3xl pointer-events-none" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 right-6 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
              <p className="text-2xl">📚</p>
              <p className="text-xs font-medium text-gray-500 mt-0.5">{t?.about_badge_label}</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col gap-6">
            <div className="reveal-up">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                <span className="w-6 h-px bg-primary inline-block" />
                {t?.about_eyebrow}
              </span>
            </div>

            <h2 className="reveal-up text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.08]">
              {t?.about_title_1}{' '}
              <span className="text-primary">{t?.about_title_2}</span>
            </h2>

            <div className="reveal-up space-y-4">
              <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed">
                {t?.about_p1}
              </p>
              <p className="text-base text-gray-500 font-light leading-relaxed">
                {t?.about_p2}
              </p>
            </div>

            {/* Feature blocks */}
            <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {features?.map((feature) =>
              <div
                key={feature?.title}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">

                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3">
                    {feature?.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1.5 text-sm">{feature?.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature?.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}