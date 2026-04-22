'use client';
import React, { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import { useLanguage, Language } from '@/context/LanguageContext';

const languages: Language[] = ['EN', 'RU', 'KZ'];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
  { label: t.nav_about, href: '#about' },
  { label: t.nav_events, href: '#events' },
  { label: t.nav_contact, href: '#contact' }];


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ?
      'bg-white/90 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]' :
      'bg-white/70 backdrop-blur-md'}`
      }>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 md:h-22" style={{ height: '72px' }}>
          {/* Logo — large and prominent */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative transition-transform duration-300 group-hover:scale-105">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden shadow-md ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all duration-300">
                <AppImage
                  src="/assets/images/______________2026-04-22___19.09.47-1776877397465.png"
                  alt="SoulofUnity sun sunrise logo"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                  priority />

              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-primary rounded-full border-2 border-white" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-xl tracking-tight text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                SoulofUnity
              </span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase">
                Foundation
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks?.map((link) =>
            <Link
              key={link?.label}
              href={link?.href}
              className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 group">

                {link?.label}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </Link>
            )}
          </nav>

          {/* Right: Lang switcher + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-0.5 bg-gray-100 rounded-full px-1.5 py-1">
              {languages?.map((lang) =>
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                language === lang ?
                'bg-primary text-white shadow-sm' :
                'text-gray-500 hover:text-gray-800'}`
                }>

                  {lang}
                </button>
              )}
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md">

              {t.contact_us}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] w-10 h-10 items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu">

            <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white/95 backdrop-blur-xl border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
          {navLinks?.map((link) =>
          <Link
            key={link?.label}
            href={link?.href}
            onClick={handleNavClick}
            className="py-3 text-base font-medium text-foreground hover:text-primary transition-colors border-b border-gray-100 last:border-0">

              {link?.label}
            </Link>
          )}
          <div className="flex items-center gap-2 pt-3">
            <div className="flex items-center gap-0.5 bg-gray-100 rounded-full px-1.5 py-1">
              {languages?.map((lang) =>
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                language === lang ? 'bg-primary text-white shadow-sm' : 'text-gray-500'}`
                }>

                  {lang}
                </button>
              )}
            </div>
            <Link
              href="#contact"
              onClick={handleNavClick}
              className="flex-1 text-center py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors">

              {t.contact_us}
            </Link>
          </div>
        </div>
      </div>
    </header>);

}