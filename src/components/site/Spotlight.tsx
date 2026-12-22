import { ArrowUpRight, Check } from 'lucide-react';
import { CATALOG, familyOf, productName, type CatalogProduct } from '@/data/catalog';
import { useSite } from '@/hooks/useSite';
import { cn } from '@/lib/utils';
import ProductGlyph from './ProductGlyph';
import ProductLink from './ProductLink';

const EditorScene = () => {
  const { copy } = useSite();
  const { prompt, status, clips } = copy.spotlight.editor;
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-end gap-3">
      <p className="ms-auto max-w-[85%] rounded-2xl rounded-ee-md bg-white px-4 py-3 text-[15px] font-medium leading-relaxed text-[#0b1220]">
        {prompt}
      </p>
      <div className="rounded-2xl bg-[#0b1220] p-4 text-white">
        <div className="mb-3 flex items-center justify-between text-[13px] text-white/75">
          <span>{status}</span>
          <span dir="ltr">00:18 / 00:30</span>
        </div>
        <div className="relative grid grid-cols-6 gap-1.5 text-[13px] font-medium" dir="ltr">
          <span className="col-span-2 truncate rounded-md bg-[hsl(var(--family-create))] px-2 py-2 text-[#0b1220]" dir="auto">{clips[0]}</span>
          <span className="col-span-4 truncate rounded-md bg-white px-2 py-2 text-[#0b1220]" dir="auto">{clips[1]}</span>
          <span className="col-span-4 col-start-2 truncate rounded-md bg-[hsl(var(--family-learn))] px-2 py-2 text-[#0b1220]" dir="auto">{clips[2]}</span>
          <span className="col-span-6 truncate rounded-md bg-white/20 px-2 py-2" dir="auto">{clips[3]}</span>
          <span className="absolute -bottom-1 -top-1 start-[60%] w-0.5 rounded bg-[hsl(var(--family-create))] ring-2 ring-[#0b1220]" />
        </div>
      </div>
    </div>
  );
};

const DirectScene = () => {
  const { copy } = useSite();
  const { comment, reply, question, answer } = copy.spotlight.direct;
  const theirs = 'me-auto rounded-es-md bg-white/20 text-white';
  const ours = 'ms-auto rounded-ee-md bg-white text-[#0b1220]';
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-end gap-2.5">
      {[
        [comment, theirs],
        [reply, ours],
        [question, theirs],
        [answer, ours],
      ].map(([text, side]) => (
        <p key={text} className={cn('max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] font-medium leading-relaxed', side)}>
          {text}
        </p>
      ))}
    </div>
  );
};

interface PanelProps {
  product: CatalogProduct;
  headline: string;
  points: string[];
  children: React.ReactNode;
}

const Panel = ({ product, headline, points, children }: PanelProps) => {
  const { language, copy } = useSite();
  const name = productName(product, language);
  return (
    <article className={cn(familyOf(product).className, 'family-field flex flex-col rounded-3xl p-6 sm:p-8')}>
      <div className="flex items-center gap-3 text-lg font-bold">
        <ProductGlyph id={product.id} className="h-9 w-9" />
        {name}
      </div>
      <h3 className="mt-6 max-w-[16ch] text-balance text-3xl font-extrabold leading-tight sm:text-4xl sm:leading-tight">{headline}</h3>
      <ul className="mt-5 space-y-2 text-base">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <Check className="mt-1 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <div className="my-8 min-h-[232px] flex-1">{children}</div>
      <ProductLink
        product={product}
        className="focus-ring flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[#0b1220] px-5 py-3 font-bold text-white transition-colors hover:bg-[#1d2a44]"
      >
        <span>
          {copy.spotlight.open} {name}
        </span>
        <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
      </ProductLink>
    </article>
  );
};

/** The two newest products, each with a small picture of it at work. */
const Spotlight = () => {
  const { copy } = useSite();
  const editor = CATALOG.find((product) => product.id === 'editorgpt');
  const direct = CATALOG.find((product) => product.id === 'directgpt');
  if (!editor || !direct) return null;
  return (
    <section aria-labelledby="spotlight-title">
      <h2 id="spotlight-title" className="mb-6 text-3xl font-extrabold sm:text-4xl">
        {copy.spotlight.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel product={editor} {...copy.spotlight.editor}>
          <EditorScene />
        </Panel>
        <Panel product={direct} {...copy.spotlight.direct}>
          <DirectScene />
        </Panel>
      </div>
    </section>
  );
};

export default Spotlight;
