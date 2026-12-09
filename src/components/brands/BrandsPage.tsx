import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BadgeCheck, Package, Store } from 'lucide-react';
import { brandImageSrc } from '@/lib/brands';
import type { Brand } from '@/lib/types';

type BrandsPageProps = {
  brands: Brand[];
  onSelectBrand: (brand: Brand) => void;
  onGoCatalog: () => void;
};

const ALPHA_RANGES = ['A–B', 'C–D', 'E–F', 'G–H', 'I–J', 'K–L', 'M–N', 'O–P', 'Q–R', 'S–T', 'U–V', 'W–X', 'Y–Z'] as const;

function getBrandGroupKey(name: string): string {
  const first = (name || '').trim().charAt(0).toUpperCase();
  if (!first || first < 'A' || first > 'Z') return 'Y–Z';
  const code = first.charCodeAt(0);
  if (code % 2 === 0) {
    const start = String.fromCharCode(code - 1);
    return `${start}–${first}`;
  }
  const end = String.fromCharCode(code + 1);
  return `${first}–${end}`;
}

export function BrandsPage({ brands, onSelectBrand, onGoCatalog }: BrandsPageProps) {
  const sortedBrands = useMemo(
    () => [...brands].sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })),
    [brands],
  );
  const groups = useMemo(() => {
    const map = new Map<string, Brand[]>();
    for (const brand of sortedBrands) {
      const key = getBrandGroupKey(brand.name);
      const list = map.get(key) ?? [];
      list.push(brand);
      map.set(key, list);
    }
    return map;
  }, [sortedBrands]);

  const [activeRange, setActiveRange] = useState<string>(ALPHA_RANGES[0]);

  useEffect(() => {
    const firstAvailable = ALPHA_RANGES.find((r) => (groups.get(r)?.length ?? 0) > 0);
    if (firstAvailable) setActiveRange(firstAvailable);
  }, [groups]);

  function scrollToRange(range: string) {
    const el = document.getElementById(`brands-range-${range.replace('–', '-')}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveRange(range);
  }

  return (
    <main className="brands-page">
      <section className="brands-hero">
        <div className="brands-hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" /> Distribuidor autorizado
          </div>
          <h1>
            Marcas
            <br />
            <em>oficiales.</em>
          </h1>
          <p>
            Trabajamos con fabricantes líderes para ofrecerte tecnología original, garantía real y el respaldo que tu
            proyecto necesita.
          </p>
          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => document.getElementById('brands-directory')?.scrollIntoView({ behavior: 'smooth' })}
              type="button"
            >
              Explorar marcas <ArrowRight size={17} />
            </button>
            <button className="text-button" onClick={onGoCatalog} type="button">
              Ver catálogo <Package size={16} />
            </button>
          </div>
          <div className="brands-hero-stats">
            <span>
              <strong>{brands.length}</strong> marcas oficiales
            </span>
            <span>
              <BadgeCheck size={15} /> Productos originales
            </span>
          </div>
        </div>
        <div className="brands-hero-art" aria-hidden="true">
          <span className="brands-hero-glow" />
          {brands.slice(0, 4).map((brand, index) => (
            <div className={`brand-orbit brand-orbit-${index}`} key={brand.id}>
              <img src={brandImageSrc(brand)} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="brands-directory-section" id="brands-directory">
        <div className="section-heading brands-directory-heading">
          <div>
            <div className="section-kicker">Listado completo</div>
            <h2>Todas las marcas</h2>
            <p>Explora el directorio alfabético de logotipos.</p>
          </div>
          <div className="catalog-count">
            <strong>{brands.length}</strong>
            <span>marcas</span>
          </div>
        </div>

        {brands.length ? (
          <div className="brands-directory">
            <nav className="brands-index" aria-label="Índice alfabético de marcas">
              {ALPHA_RANGES.map((range) => {
                const disabled = (groups.get(range)?.length ?? 0) === 0;
                return (
                  <button
                    key={range}
                    type="button"
                    className={`brands-index-item ${activeRange === range ? 'is-active' : ''}`}
                    disabled={disabled}
                    onClick={() => scrollToRange(range)}
                  >
                    {range}
                  </button>
                );
              })}
            </nav>

            <div className="brands-groups">
              {ALPHA_RANGES.map((range) => {
                const list = groups.get(range) ?? [];
                if (list.length === 0) return null;
                return (
                  <div className="brands-group" id={`brands-range-${range.replace('–', '-')}`} key={range}>
                    <div className="brands-group-header">
                      <h3 className="brands-group-letter">{range}</h3>
                      <span className="brands-group-line" aria-hidden="true" />
                    </div>
                    <div className="brands-logo-grid">
                      {list.map((brand) => (
                        <button
                          key={brand.id}
                          className="brand-logo-card"
                          onClick={() => onSelectBrand(brand)}
                          type="button"
                          title={brand.name}
                        >
                          <img src={brandImageSrc(brand)} alt={brand.name} loading="lazy" />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <Store size={29} />
            <h3>No hay marcas disponibles</h3>
            <p>Muy pronto encontrarás aquí todas nuestras marcas oficiales.</p>
          </div>
        )}
      </section>
    </main>
  );
}
