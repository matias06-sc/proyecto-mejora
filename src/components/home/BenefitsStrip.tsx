import React from 'react';
import { Truck, ShieldCheck, Headphones } from 'lucide-react';

export const BenefitsStrip: React.FC = () => {
  const benefits = [
    {
      icon: Truck,
      title: 'Envíos coordinados',
      desc: 'Recibe tus productos con seguimiento y atención personalizada en todo el país.',
    },
    {
      icon: ShieldCheck,
      title: 'Productos originales',
      desc: 'Trabajamos con marcas oficiales y garantía respaldada directamente.',
    },
    {
      icon: Headphones,
      title: 'Asesoría experta',
      desc: 'Te ayudamos a elegir la mejor solución tecnológica para tu proyecto.',
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{b.title}</h3>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};