'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/context/LanguageContext';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-width background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_13beb1b65-1764670230209.png"
          alt="Diverse group of young volunteers gathered together, smiling and collaborating on a community project outdoors"
          fill
          sizes="100vw"
          className="object-cover"
          priority />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32 md:py-40">
        <div className="max-w-2xl xl:max-w-3xl flex flex-col gap-7 animate-[fadeInUp_0.8s_ease-out_0.1s_forwards] opacity-0">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-sm font-semibold text-green-400 tracking-widest uppercase">
              {t?.hero_eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-white">
            {t?.hero_headline_1}{' '}
            <span className="text-green-400">{t?.hero_headline_2}</span>{' '}
            {t?.hero_headline_3}
          </h1>

          {/* Description */}
          <p className="text-lg text-white/75 font-light leading-relaxed max-w-xl">
            {t?.hero_description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-full text-sm hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg">

              {t?.hero_join}
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
            <Link
              href="#events"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white font-semibold rounded-full text-sm hover:border-white/60 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">

              {t?.hero_impact}
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-5 pt-1">
            <div className="flex -space-x-2">
              {[
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
              'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face']?.
              map((src, i) =>
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white/40 overflow-hidden shadow-sm">
                  <AppImage src={src} alt={`Volunteer ${i + 1}`} width={32} height={32} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">100+</span> {t?.hero_volunteers}
            </p>
          </div>

          {/* Metrics strip */}
          <div className="flex items-center gap-8 pt-2 border-t border-white/15 mt-2">
            <div>
              <p className="text-2xl font-bold text-white">100+</p>
              <p className="text-xs text-white/55 mt-0.5">{t?.hero_volunteers}</p>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div>
              <p className="text-2xl font-bold text-white">$2k+</p>
              <p className="text-xs text-white/55 mt-0.5">{t?.hero_funds}</p>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-semibold text-white/80">{t?.hero_active}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>);

}