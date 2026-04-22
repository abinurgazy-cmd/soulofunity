'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t?.footer_about, href: '#about' },
    { label: t?.footer_events, href: '#events' },
    { label: t?.footer_privacy, href: '#' },
    { label: t?.footer_terms, href: '#' },
  ];

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand with larger logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
              <AppImage
                src="/assets/images/_2026-04-22_19.48.00-1776871217913.png"
                alt="SoulofUnity sun sunrise logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-gray-900 leading-tight">
                SoulofUnity
              </span>
              <span className="text-[10px] font-medium text-gray-400 tracking-widest uppercase">
                Foundation
              </span>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-sm font-medium text-gray-400 hover:text-gray-800 transition-colors duration-200"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-sm text-gray-400">
            {t?.footer_copy}
          </p>
        </div>
      </div>
    </footer>
  );
}