import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const CompanySection: React.FC = () => {
  const highlights = [
    'Envíos rápidos y seguros',
    'Soporte técnico experto',
    'Soluciones de conectividad',
    'Atención cercana y personalizada',
  ];

  return (
    <section id="nosotros" className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              DLU STORE • RESPALDO TECNOLÓGICO
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Tecnología con respaldo para cada desafío.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Somos especialistas en soluciones de conectividad, seguridad y productividad. Encuentra productos originales, compara opciones y recibe asesoría personalizada para comprar con total confianza.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};