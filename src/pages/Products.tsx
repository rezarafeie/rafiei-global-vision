import { Search, ArrowUpRight, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ClosingBand from '@/components/site/ClosingBand';
import ProductGlyph from '@/components/site/ProductGlyph';
import ProductLink from '@/components/site/ProductLink';
import Spotlight from '@/components/site/Spotlight';
import { CATALOG, FAMILIES, formatNumber, productName, searchCatalog, type CatalogProduct } from '@/data/catalog';
import { usePageTitle, useSite } from '@/hooks/useSite';
import { cn } from '@/lib/utils';

const ProductRow = ({ product }: { product: CatalogProduct }) => {
  const { language, copy } = useSite();
  return (
    <li className="border-b border-border last:border-b-0">
      <ProductLink
        product={product}
        className="focus-ring group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 rounded-xl px-2 py-5 transition-colors hover:bg-muted sm:gap-x-5 sm:px-4"
      >
        <span className="family-field flex h-14 w-14 items-center justify-center rounded-2xl sm:h-16 sm:w-16">
          <ProductGlyph id={product.id} className="h-9 w-9 sm:h-10 sm:w-10" />
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-xl font-bold">{productName(product, language)}</span>
            {language === 'fa' && (
              <span className="text-sm text-muted-foreground" dir="ltr">
                {product.name}
              </span>
            )}
            {product.isNew && (
              <span className="rounded-md bg-foreground px-2 py-0.5 text-[13px] font-bold text-background">{copy.products.isNew}</span>
            )}
          </span>
          <span className="mt-1.5 block max-w-[62ch] leading-relaxed text-muted-foreground">{product.description[language]}</span>
          <span className="mt-2 block w-fit text-sm font-medium text-primary dark:text-primary-light" dir="ltr">
            {product.address}
          </span>
        </span>
        <ArrowUpRight
          className="mt-1 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground rtl:-scale-x-100"
          aria-hidden="true"
        />
      </ProductLink>
    </li>
  );
};

const Products = () => {
  const { language, copy } = useSite();
  const [params, setParams] = useSearchParams();
  usePageTitle(`${copy.products.title} | ${copy.brand}`);

  const query = params.get('q') ?? '';
  const selected = FAMILIES.find((family) => family.id === params.get('family'))?.id ?? null;
  const matches = searchCatalog(query);
  const visible = selected ? matches.filter((product) => product.family === selected) : matches;
  const isFiltered = query.trim() !== '' || selected !== null;

  const update = (key: 'q' | 'family', value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  const filters = [
    { id: '', label: copy.products.all, count: matches.length },
    ...FAMILIES.map((family) => ({
      id: family.id as string,
      label: family.title[language],
      count: matches.filter((product) => product.family === family.id).length,
    })),
  ];

  return (
    <>
      <section className="site-container pb-10 pt-14 sm:pt-20">
        <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-6xl sm:leading-tight">{copy.products.title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{copy.products.intro}</p>

        <div className="relative mt-8 max-w-2xl">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => update('q', event.target.value)}
            placeholder={copy.products.search}
            aria-label={copy.products.search}
            className="focus-ring h-14 w-full rounded-2xl border-2 border-foreground bg-background pe-14 ps-12 text-base placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => update('q', '')}
              aria-label={copy.products.clearSearch}
              className="focus-ring absolute end-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-xl hover:bg-muted"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div role="group" aria-label={copy.products.filterLabel} className="mt-5 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = (selected ?? '') === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => update('family', filter.id)}
                className={cn(
                  'focus-ring flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-[15px] font-medium transition-colors',
                  isActive ? 'bg-foreground text-background' : 'bg-muted hover:bg-border',
                )}
              >
                {filter.label}
                <span className="tabular-nums opacity-70">{formatNumber(filter.count, language)}</span>
              </button>
            );
          })}
        </div>
        <p role="status" className={cn('mt-5 text-muted-foreground', !isFiltered && 'sr-only')}>
          {copy.products.results(formatNumber(visible.length, language))}
        </p>
      </section>

      {!isFiltered && (
        <div className="site-container pb-10">
          <Spotlight />
        </div>
      )}

      <div className="site-container space-y-14 pb-24 pt-6">
        {FAMILIES.map((family) => {
          const products = visible.filter((product) => product.family === family.id);
          if (products.length === 0) return null;
          return (
            <section
              key={family.id}
              id={family.id}
              aria-labelledby={`${family.id}-title`}
              className={cn(family.className, 'grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8')}
            >
              <div>
                <div className="family-field rounded-3xl p-6 lg:sticky lg:top-24 lg:min-h-[240px]">
                  <h2 id={`${family.id}-title`} className="text-balance text-2xl font-extrabold leading-snug lg:text-3xl lg:leading-snug">
                    {family.title[language]}
                  </h2>
                  <p className="mt-2 leading-relaxed">{family.summary[language]}</p>
                </div>
              </div>
              <ul>
                {products.map((product) => (
                  <ProductRow key={product.id} product={product} />
                ))}
              </ul>
            </section>
          );
        })}

        {visible.length === 0 && (
          <div className="rounded-3xl bg-muted px-6 py-14 text-center">
            <h2 className="text-2xl font-bold">{copy.products.noneTitle}</h2>
            <p className="mt-2 text-muted-foreground">{copy.products.noneText}</p>
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="focus-ring mt-6 min-h-12 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary/90"
            >
              {copy.products.reset}
            </button>
          </div>
        )}
      </div>

      <ClosingBand />
    </>
  );
};

export default Products;
