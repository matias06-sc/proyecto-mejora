import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const SiteFooter: React.FC = () => {
  return (
    <footer id="contacto" className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <BrandLogo forceWhite />
            <p className="text-sm text-slate-400">
              Tu tienda online de tecnología. Conectividad, cómputo y seguridad con garantía oficial.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#inicio" className="hover:text-cyan-400 transition">Inicio</a></li>
              <li><a href="#catalogo" className="hover:text-cyan-400 transition">Catálogo</a></li>
              <li><a href="#marcas" className="hover:text-cyan-400 transition">Marcas</a></li>
              <li><a href="#nosotros" className="hover:text-cyan-400 transition">Nosotros</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>ventas@dlustore.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Lima, Perú</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Atención</h4>
            <p className="text-sm text-slate-400">
              Catálogo independiente con asesoría personalizada para empresas y hogares.
            </p>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DLU Store. Todos los derechos reservados.</p>
          <p className="mt-2 sm:mt-0">Lima, Perú</p>
        </div>
      </div>
    </footer>
  );
};