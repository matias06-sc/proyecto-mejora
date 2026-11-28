import React, { useState } from 'react';
import { Search, ShoppingCart, SlidersHorizontal } from 'lucide-react';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  image?: string;
}

const DEMO_PRODUCTS: ProductItem[] = [
  { id: '1', name: 'Router Wi-Fi 6 AX3000 Dual Band', category: 'Routers', brand: 'TP-LINK', price: 389.00 },
  { id: '2', name: 'Laptop Corporativa Pro 15.6" Core i7', category: 'Laptops', brand: 'HP', price: 3290.00 },
  { id: '3', name: 'Laptop ZenBook OLED 14" Ultra Slim', category: 'Laptops', brand: 'ASUS', price: 3790.00 },
  { id: '4', name: 'Switch Administrable 24 Puertos Gigabit', category: 'Networking', brand: 'CISCO', price: 1195.00 },
  { id: '5', name: 'SSD NVMe M.2 1TB Alta Velocidad', category: 'Componentes', brand: 'SAMSUNG', price: 349.00 },
  { id: '6', name: 'Access Point Empresarial Wi-Fi 6', category: 'Routers', brand: 'UBIQUITI', price: 690.00 },
];

const CATEGORIES = ['Todas las categorías', 'Routers', 'Laptops', 'Networking', 'Componentes'];

interface CatalogSectionProps {
  products?: ProductItem[];
  onAddToCart?: (product: ProductItem) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ products, onAddToCart }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas las categorías');

  const sourceProducts = products && products.length > 0 ? products : DEMO_PRODUCTS;

  const filteredProducts = sourceProducts.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === 'Todas las categorías' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="catalogo" className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de Sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Catálogo Seleccionado
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Conoce nuestro catálogo
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Productos tecnológicos listos para impulsar tus proyectos.
            </p>
          </div>
          <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="text-cyan-600 dark:text-cyan-400 font-bold text-lg">{filteredProducts.length}</span> resultados
          </div>
        </div>

        {/* Barra de Búsqueda */}
        <div className="relative mb-8">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, SKU o marca..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all shadow-sm"
          />
        </div>

        {/* Layout con Sidebar de Categorías + Grid de Productos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Izquierdo */}
          <aside className="lg:col-span-3">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-24">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <SlidersHorizontal className="w-4 h-4 text-cyan-500" />
                <span>Categorías</span>
              </div>
              <ul className="space-y-1.5">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          active
                            ? 'bg-cyan-500 text-white font-semibold shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Grid de Productos */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900">
                <p className="text-slate-700 dark:text-slate-300 font-semibold">No encontramos productos con ese filtro.</p>
                <button
                  onClick={() => { setSearch(''); setSelectedCategory('Todas las categorías'); }}
                  className="mt-3 text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between hover:shadow-xl hover:border-cyan-500/50 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-3">
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                          {product.brand}
                        </span>
                        <span className="text-slate-400">{product.category}</span>
                      </div>

                      {/* Contenedor de imagen */}
                      <div className="h-40 rounded-xl bg-slate-100 dark:bg-slate-800/70 mb-4 flex items-center justify-center overflow-hidden">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="h-full w-full object-contain p-3 group-hover:scale-105 transition-transform" />
                        ) : (
                          <span className="text-xs font-medium text-slate-400">{product.brand} • {product.category}</span>
                        )}
                      </div>

                      <h3 className="font-bold text-slate-900 dark:text-white text-base line-clamp-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] text-slate-400 block">Precio</span>
                        <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                          S/ {product.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCart?.(product)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-bold shadow-sm transition-all"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Agregar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};