import { Link } from 'react-router-dom';
import { sitePath } from '@/data/siteRoutes';
import { useSite } from '@/hooks/useSite';

const ClosingBand = () => {
  const { copy } = useSite();
  return (
    <section className="family-learn family-field">
      <div className="site-container flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="max-w-[24ch] text-balance text-3xl font-extrabold leading-tight sm:text-4xl sm:leading-tight">{copy.home.closingTitle}</h2>
          <p className="mt-3 text-lg">{copy.home.closingText}</p>
        </div>
        <Link
          to={sitePath('/contact')}
          className="focus-ring inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1220] px-7 py-3 font-bold text-white transition-colors hover:bg-[#1d2a44]"
        >
          {copy.home.contact}
        </Link>
      </div>
    </section>
  );
};

export default ClosingBand;
