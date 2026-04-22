import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import MissionsSection from './components/MissionsSection';
import CTASection from './components/CTASection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SoulofUnity — Changing the World Together',
  description: 'SoulofUnity empowers communities through impactful global events and transparent philanthropy. Join 100+ volunteers building a compassionate world.',
  openGraph: {
    title: 'SoulofUnity — Changing the World Together',
    description: 'Empowering communities through impactful global events.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
    type: 'website',
  },
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <MissionsSection />
      <CTASection />
      <Footer />
    </main>
  );
}