import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import rezaRafieiPhoto from '@/assets/reza-rafiei.jpeg';
import ClosingBand from '@/components/site/ClosingBand';
import ProductGlyph from '@/components/site/ProductGlyph';
import ProductLink from '@/components/site/ProductLink';
import Spotlight from '@/components/site/Spotlight';
import { CATALOG, FAMILIES, familyOf, formatNumber, productName } from '@/data/catalog';
import { sitePath } from '@/data/siteRoutes';
import { usePageTitle, useSite } from '@/hooks/useSite';
import { cn } from '@/lib/utils';

/**
 * The order mixes the families' colours; the first two tiles are drawn at double size.
 * 18 tiles fill the 4 and 6 column grids exactly; the 19th only shows in the 5 column grid.
 */
const WALL = [
  'editorgpt', 'directgpt', 'academy', 'eatfit', 'rafiei-one', 'rafiei-store', 'rafiei-studio', 'weavelearn',
  'aura', 'rafiei-messenger', 'rafiei-builder', 'rafiei-payment', 'rafiei-mag', 'zenmind', 'rafiei-exchange',
  'synapse', 'rafiei-cloud', 'assessment-center', 'bettermx',
];

const ProductWall = () => {
  const { language } = useSite();
  return (
    <ul className="grid grid-flow-dense grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5 lg:grid-cols-4 xl:grid-cols-5">
      {WALL.map((id, index) => {
        const product = CATALOG.find((item) => item.id === id);
        if (!product) return null;
        const isLarge = index < 2;
        const name = productName(product, language);
        return (
          <li
            key={id}
            className={cn('wall-tile aspect-square', familyOf(product).className, isLarge && 'col-span-2 row-span-2', index === 18 && 'hidden xl:block')}
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <ProductLink
              product={product}
              title={name}
              className={cn(
                'family-field focus-ring group flex h-full w-full rounded-2xl',
                isLarge ? 'flex-col justify-between rounded-3xl p-4 sm:p-5' : 'items-center justify-center',
              )}
            >
              <ProductGlyph
                id={id}
                className="h-3/5 w-3/5 transition-transform duration-200 group-hover:scale-110"
              />
              <span className={isLarge ? 'text-lg font-extrabold leading-tight sm:text-xl' : 'sr-only'}>{name}</span>
            </ProductLink>
          </li>
        );
      })}
    </ul>
  );
};

const Index = () => {
  const { language, copy } = useSite();
  const { home } = copy;
  usePageTitle(`${copy.brand} | ${home.title}`);

  const thousands = { en: 'K+', fa: ' هزار+', ar: ' ألف+', tr: ' bin+' }[language];
  const numbers = [
    { value: formatNumber(282, language) + thousands, label: home.audience },
    { value: formatNumber(30, language) + thousands, label: home.students },
    { value: formatNumber(11, language) + thousands, label: home.aiSchool },
    { value: formatNumber(CATALOG.length, language), label: home.products },
  ];

  return (
    <>
      <section className="site-container grid items-center gap-10 pb-20 pt-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:pb-16 lg:pt-10">
        <div>
          <h1 className="text-balance text-[2.5rem] font-extrabold leading-[1.15] sm:text-6xl sm:leading-[1.12] xl:text-[4.25rem] xl:leading-[1.12]">
            {home.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{home.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={sitePath('/products')}
              className="focus-ring inline-flex min-h-12 items-center rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {home.seeProducts}
            </Link>
            <Link
              to={sitePath('/contact')}
              className="focus-ring inline-flex min-h-12 items-center rounded-xl bg-muted px-6 py-3 font-bold transition-colors hover:bg-border"
            >
              {home.contact}
            </Link>
          </div>
        </div>
        <ProductWall />
      </section>

      <div className="site-container pb-24">
        <Spotlight />
      </div>

      <section className="site-container pb-24" aria-labelledby="families-title">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="families-title" className="text-balance text-3xl font-extrabold sm:text-4xl">
              {home.familiesTitle}
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">{home.familiesText}</p>
          </div>
          <Link to={sitePath('/products')} className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg font-bold text-primary dark:text-primary-light">
            {home.seeAll}
            <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-3xl">
          {FAMILIES.map((family) => (
            <Link
              key={family.id}
              to={`${sitePath('/products')}?family=${family.id}`}
              className={cn(
                family.className,
                'family-field group grid items-center gap-x-8 gap-y-3 px-6 py-6 focus-visible:underline focus-visible:outline-none sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto]',
              )}
            >
              <span className="text-2xl font-extrabold leading-snug sm:text-3xl">{family.title[language]}</span>
              <span className="leading-relaxed">
                {CATALOG.filter((product) => product.family === family.id)
                  .map((product) => productName(product, language))
                  .join(language === 'fa' || language === 'ar' ? '، ' : ', ')}
              </span>
              <ArrowRight
                className="hidden h-6 w-6 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 lg:block"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="site-container pb-24" aria-labelledby="numbers-title">
        <h2 id="numbers-title" className="mb-8 text-3xl font-extrabold sm:text-4xl">
          {home.numbersTitle}
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {numbers.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="text-4xl font-extrabold tabular-nums sm:text-5xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="site-container grid items-center gap-8 pb-24 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14">
        <img
          src={rezaRafieiPhoto}
          alt={language === 'fa' ? 'رضا رفیعی' : language === 'ar' ? 'رضا رفيعي' : 'Reza Rafiei'}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
        />
        <div>
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-5xl sm:leading-tight">{home.founderTitle}</h2>
          <p className="mt-5 max-w-[58ch] text-lg leading-loose text-muted-foreground">{home.founderText}</p>
          <Link to={sitePath('/about')} className="focus-ring mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg font-bold text-primary dark:text-primary-light">
            {home.founderLink}
            <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ClosingBand />
    </>
  );
};

export default Index;
