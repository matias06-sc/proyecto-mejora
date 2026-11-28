import React from 'react';
import { ArrowRight, ShieldCheck, Headphones, Cpu, Wifi, Laptop } from 'lucide-react';
import { BrandLogo } from '../layout/BrandLogo';

interface HeroSectionProps {
  onSelectCategory?: (category: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory }) => {
  const handleCategoryClick = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickCategories = [
    {
      icon: Wifi,
      iconClass: 'text-cyan-400',
      title: 'Networking',
      filterValue: 'Networking',
      description: 'Routers Wi-Fi 6, switches y antenas.',
    },
    {
      icon: Laptop,
      iconClass: 'text-blue-400',
      title: 'Cómputo',
      filterValue: 'Periféricos',
      description: 'Laptops corporativas, estaciones y periféricos.',
    },
    {
      icon: Cpu,
      iconClass: 'text-indigo-400',
      title: 'Componentes',
      filterValue: 'Accesorios',
      description: 'Almacenamiento, memoria y energía.',
    },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 pt-10 pb-16 lg:pt-16 lg:pb-24 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Columna Izquierda: Textos y Estadísticas */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              Tecnología que impulsa tu empresa
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Tu tecnología.{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                Tu tienda online.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Descubre soluciones para conectar, proteger y hacer crecer tus proyectos con el respaldo y garantía oficial de D&apos;Lu Store.
            </p>

            {/* Botones CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold shadow-lg shadow-cyan-500/25 transition-all"
              >
                Comprar ahora
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#marcas"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                Ver marcas
              </a>
            </div>

            {/* Indicadores / Métricas */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-md">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  +100
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Productos
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  +50
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Marcas
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">
                  24/7
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                  Soporte en línea
                </p>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Banner Tecnológico Moderno */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-7 sm:p-10 shadow-2xl border border-blue-800/40 overflow-hidden">
              {/* Efectos de luz de fondo */}
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between space-y-8">
                <div className="flex items-center justify-between gap-2">
                  <BrandLogo forceWhite />
                  <span className="px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-medium backdrop-blur-sm">
                    Catálogo Oficial
                  </span>
                </div>

                {/* Tarjetas interactivas de categorías */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {quickCategories.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => handleCategoryClick(item.filterValue)}
                        className="text-left p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md text-white hover:bg-white/15 hover:border-cyan-400/50 transition-all cursor-pointer"
                      >
                        <Icon className={`w-7 h-7 ${item.iconClass} mb-3`} />
                        <h3 className="font-bold text-sm">{item.title}</h3>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" /> Garantía directa de marca
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Headphones className="w-4 h-4 text-cyan-400" /> Asesoría especializada
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};