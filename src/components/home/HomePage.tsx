import React from 'react';
import { HeroSection } from './HeroSection';
import { FeaturedBrands } from './FeaturedBrands';
import { CatalogSection } from './CatalogSection';
import { BenefitsStrip } from './BenefitsStrip';
import { CompanySection } from './CompanySection';

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <HeroSection />
      <FeaturedBrands />
      <CatalogSection />
      <BenefitsStrip />
      <CompanySection />
    </main>
  );
};