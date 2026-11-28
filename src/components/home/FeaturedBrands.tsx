import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const BRANDS = ['SAMSUNG', 'ASUS', 'HP', 'MICROSOFT', 'TP-LINK', 'CISCO', 'LENOVO', 'UBIQUITI'];

export const FeaturedBrands: React.FC = () => {
  return (
    <section id="marcas" className="py-12 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Marcas Oficiales
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Confianza de las mejores marcas
            </h2>
          </div>
          <a
            href="#catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Ver todas las marcas
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="h-16 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-center px-4 font-extrabold text-sm tracking-wider text-slate-600 dark:text-slate-300 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all cursor-pointer"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};