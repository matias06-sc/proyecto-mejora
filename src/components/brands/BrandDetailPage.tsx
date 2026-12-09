import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Package, ShieldCheck, Store, Truck } from 'lucide-react';
import { ProductPagination } from '@/components/products/ProductPagination';
import { ProductToolbar } from '@/components/products/ProductToolbar';
import { StoreProductCard } from '@/components/store/StoreProductCard';
import { brandImageSrc } from '@/lib/brands';
import { filterProducts } from '@/lib/catalogFilters';
import type { SortOption } from '@/lib/catalogFilters';
import { usePageSize } from '@/lib/usePageSize';
import type { Brand, Product } from '@/lib/types';

type BrandDetailPageProps = {
  brand: Brand;
  products: Product[];
  brands?: Brand[];
  onBack: () => void;
  onSelectBrand?: (brand: Brand) => void;
  onSelectProduct: (product: Product) => void;
};

export function BrandDetailPage({
  brand,
  products,
  brands = [],
  onBack,
  onSelectBrand,
  onSelectProduct,
}: BrandDetailPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState<SortOption>('default');
  const [page, setPage] = useState(1);
  const brandRowRef = useRef<HTMLDivElement>(null);
  const brandDragRef = useRef<{ x: number; scrollLeft: number; pointerId: number; moved: boolean } | null>(
    null,
  );
  const suppressBrandClickRef = useRef(false);
  const [brandScroll, setBrandScroll] = useState({ left: false, right: false });
  const [brandDragging, setBrandDragging] = useState(false);

  const brandProducts = useMemo(
    () => products.filter((product) => product.brand_id === brand.id || product.brand?.id === brand.id),
    [products, brand.id],
  );

  const filteredProducts = useMemo(
    () =>
      filterProducts(brandProducts, {
        search,
        categoryFilter,
        brandFilter: 'all',
        minPrice,
        maxPrice,
        sort,
      }),
    [brandProducts, search, categoryFilter, minPrice, maxPrice, sort],
  );

  const pageSize = usePageSize(6, 7);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    setPage(1);
    setSearch('');
    setCategoryFilter('all');
    setMinPrice('');
    setMaxPrice('');
    setSort('default');
  }, [brand.id]);

  useEffect(() => {
    setPage(1);
  }, [search, categoryFilter, minPrice, maxPrice, sort]);

  useEffect(() => {
    const row = brandRowRef.current;
    if (!row) return;
    function updateScrollState() {
      if (!row) return;
      setBrandScroll({
        left: row.scrollLeft > 0,
        right: row.scrollLeft + row.clientWidth < row.scrollWidth - 1,
      });
    }
    updateScrollState();
    row.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      row.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [brands.length]);

  function scrollBrands(direction: -1 | 1) {
    const row = brandRowRef.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth, behavior: 'smooth' });
  }

  function startBrandDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    brandDragRef.current = {
      x: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      pointerId: event.pointerId,
      moved: false,
    };
  }

  function moveBrandDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = brandDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const distance = event.clientX - drag.x;
    if (!drag.moved && Math.abs(distance) < 4) return;
    if (!drag.moved) {
      drag.moved = true;
      setBrandDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = drag.scrollLeft - distance;
  }

  function endBrandDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = brandDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (drag.moved) {
      suppressBrandClickRef.current = true;
      window.setTimeout(() => {
        suppressBrandClickRef.current = false;
      }, 0);
    }
    brandDragRef.current = null;
    setBrandDragging(false);
  }

  const hasActiveFilters =
    search !== '' || categoryFilter !== 'all' || minPrice !== '' || maxPrice !== '' || sort !== 'default';

  function clearFilters() {
    setSearch('');
    setCategoryFilter('all');
    setMinPrice('');
    setMaxPrice('');
    setSort('default');
    setPage(1);
  }

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of brandProducts) {
      if (p.category?.id && p.category?.name) map.set(p.category.id, p.category.name);
    }
    return Array.from(map.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  }, [brandProducts]);

  return (
    <main className="store-page brand-detail-page">
      <section className="store-hero brand-detail-hero">
        <div className="store-hero-copy">
          <button className="back-link" onClick={onBack} type="button">
            <ArrowLeft size={16} /> Volver a marcas
          </button>
          <div className="eyebrow">
            <span className="pulse-dot" /> Marca oficial
          </div>
          <h1>
            {brand.name}
            <em>.</em>
          </h1>
          <p>
            {brandProducts.length
              ? `${brandProducts.length} producto${brandProducts.length === 1 ? '' : 's'} disponible${
                  brandProducts.length === 1 ? '' : 's'
                } para comprar.`
              : 'Aún no hay productos publicados para esta marca.'}
          </p>
          <div className="store-hero-badges">
            <span>
              <ShieldCheck size={15} /> Productos originales
            </span>
            <span>
              <Truck size={15} /> Envío a Perú
            </span>
          </div>
        </div>
        <div className="store-hero-panel">
          <div className="store-hero-panel-inner">
            <span className="store-hero-icon">
              <img
                src={brandImageSrc(brand)}
                alt={`Logo de ${brand.name}`}
                style={{ width: 56, height: 56, objectFit: 'contain' }}
              />
            </span>
            <strong>{filteredProducts.length}</strong>
            <span>productos en {brand.name}</span>
            <small>Original · Garantía · Envío a Perú</small>
          </div>
        </div>
      </section>

      <section className="store-content">
        <ProductToolbar
          className="store-toolbar"
          search={search}
          categoryFilter={categoryFilter}
          categories={categories}
          minPrice={minPrice}
          maxPrice={maxPrice}
          sort={sort}
          onSearchChange={setSearch}
          onCategoryChange={setCategoryFilter}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onSortChange={setSort}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />

        <div className="store-divider" />

        {brands.length > 0 && onSelectBrand ? (
          <div className="store-brands">
            <div className="store-brands-head">
              <div>
                <div className="section-kicker">Marcas</div>
                <span>Explora otras marcas</span>
              </div>
              <div className="store-brand-nav">
                <button
                  type="button"
                  aria-label="Ver marcas anteriores"
                  disabled={!brandScroll.left}
                  onClick={() => scrollBrands(-1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Ver más marcas"
                  disabled={!brandScroll.right}
                  onClick={() => scrollBrands(1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            <div
              className={`store-brand-row ${brandDragging ? 'dragging' : ''}`}
              ref={brandRowRef}
              onPointerDown={startBrandDrag}
              onPointerMove={moveBrandDrag}
              onPointerUp={endBrandDrag}
              onPointerCancel={endBrandDrag}
              onClickCapture={(event) => {
                if (suppressBrandClickRef.current) {
                  event.preventDefault();
                  event.stopPropagation();
                  suppressBrandClickRef.current = false;
                }
              }}
            >
              {brands.map((b) => (
                <button
                  key={b.id}
                  className={`store-brand-chip ${b.id === brand.id ? 'active' : ''}`}
                  onClick={() => onSelectBrand(b)}
                  type="button"
                >
                  <img src={brandImageSrc(b)} alt={`Logo de ${b.name}`} loading="lazy" />
                  <small>{b.name}</small>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="store-products-head">
          <div>
            <div className="section-kicker">Catálogo {brand.name}</div>
            <h2>Productos de la marca</h2>
          </div>
          <div className="catalog-count">
            <strong>{filteredProducts.length}</strong>
            <span>resultados</span>
          </div>
        </div>

        {filteredProducts.length ? (
          <>
            <ProductPagination
              page={currentPage}
              totalPages={totalPages}
              totalItems={filteredProducts.length}
              pageSize={pageSize}
              onPageChange={setPage}
            />
            <div className="store-product-grid">
              {paginatedProducts.map((product) => (
                <StoreProductCard
                  key={product.id}
                  product={product}
                  onClick={() => onSelectProduct(product)}
                />
              ))}
            </div>
            <ProductPagination
              page={currentPage}
              totalPages={totalPages}
              totalItems={filteredProducts.length}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          </>
        ) : (
          <div className="empty-state">
            <Package size={29} />
            <h3>No encontramos productos</h3>
            <p>Prueba con otra búsqueda, categoría o rango de precios.</p>
            <button className="outline-button" onClick={clearFilters}>
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

type BrandNotFoundPageProps = {
  onBack: () => void;
};

export function BrandNotFoundPage({ onBack }: BrandNotFoundPageProps) {
  return (
    <main className="brand-detail-page">
      <section className="brand-detail-hero">
        <button className="back-link" onClick={onBack}>
          <ArrowLeft size={16} /> Volver a marcas
        </button>
        <div className="empty-state">
          <Store size={29} />
          <h3>Marca no encontrada</h3>
          <p>La marca que buscas no está disponible en este momento.</p>
          <button className="outline-button" onClick={onBack}>
            Ver marcas
          </button>
        </div>
      </section>
    </main>
  );
}