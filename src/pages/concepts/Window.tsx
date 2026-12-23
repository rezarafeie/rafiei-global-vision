import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Search } from 'lucide-react';
import portrait from '@/assets/reza-rafiei.jpeg';
import ConceptPage from '@/components/concepts/ConceptPage';
import RafieiMark from '@/components/concepts/RafieiMark';
import { FAMILIES, searchCatalog } from '@/data/catalog';
import {
  addressOf,
  COMMON,
  COMPANY,
  linkOf,
  nameOf,
  NUMBERS,
  product,
  SCREENS,
  TIMELINE,
  type ConceptLanguage,
  type Text,
} from '@/data/concepts';
import { useScrollStory } from '@/hooks/useScrollStory';
import './window.css';

const VIEWS: { id: keyof typeof SCREENS; title: Text; facts: Text[] }[] = [
  {
    id: 'editorgpt',
    title: { fa: 'ویدیو را با نوشتن تدوین کنید', en: 'Edit video by writing' },
    facts: [
      { fa: 'ریلز و شورتز با زیرنویس خودکار', en: 'Reels and Shorts with automatic captions' },
      { fa: 'حذف مکث از ویدیوی صحبت', en: 'Pauses removed from talking videos' },
      { fa: 'تیزر محصول با تیترهای مدرن', en: 'Product ads with modern titles' },
    ],
  },
  {
    id: 'rafiei-payment',
    title: { fa: 'یک صفحه برای همه‌ی پرداخت‌ها', en: 'One page for every payment' },
    facts: [
      { fa: 'کارت بانکی، قسطی و ارز دیجیتال', en: 'Bank cards, instalments and crypto' },
      { fa: 'یک API برای همه‌ی درگاه‌ها', en: 'One API for every gateway' },
      { fa: 'اعلان هر پرداخت در تلگرام', en: 'A Telegram notice for each payment' },
    ],
  },
  {
    id: 'eatfit',
    title: { fa: 'غذا و تمرینی که مال خودتان است', en: 'Food and training made for you' },
    facts: [
      { fa: 'برنامه‌ی غذایی و تمرینی شخصی', en: 'Personal food and training plans' },
      { fa: 'پیگیری وزن و پیشرفت', en: 'Weight and progress tracking' },
      { fa: 'هفت روز اول رایگان', en: 'First seven days free' },
    ],
  },
  {
    id: 'boundless-network',
    title: { fa: 'بگویید تا ساخته شود', en: 'Say it and it gets built' },
    facts: [
      { fa: 'سازنده برای سایت و اپ', en: 'Builder for sites and apps' },
      { fa: 'استودیو برای ویدیو و عکس', en: 'Studio for video and images' },
      { fa: 'ابر برای بک‌اند', en: 'Cloud for the backend' },
    ],
  },
];

const Opening = ({ language }: { language: ConceptLanguage }) => {
  const { ref } = useScrollStory<HTMLElement>(1);
  return (
    <section ref={ref} className="wn-opening">
      <div className="wn-opening-pinned">
        <div className="wn-first">
          <h1>{language === 'fa' ? 'یک نام، ۲۴ محصول' : 'One name, 24 products'}</h1>
          <p>
            {language === 'fa'
              ? 'آموزش، هوش مصنوعی، فروش، پرداخت و سلامت از گروه رفیعی'
              : 'Learning, AI, selling, payments and health from Rafiei Group'}
          </p>
        </div>
        <RafieiMark className="wn-zoom" />
        <p className="wn-inside">
          {language === 'fa'
            ? 'پشت این نشان، ابزارهایی است که با آن‌ها یاد می‌گیرید، می‌سازید و می‌فروشید.'
            : 'Behind this mark are the tools you learn, build and sell with.'}
        </p>
      </div>
    </section>
  );
};

const Views = ({ language }: { language: ConceptLanguage }) => {
  const { ref, step, goTo } = useScrollStory<HTMLElement>(VIEWS.length);
  const Arrow = language === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section ref={ref} className="wn-views" style={{ height: `${VIEWS.length * 110}vh` }}>
      <div className="wn-views-pinned" data-view={VIEWS[step].id}>
        <div className="wn-words">
          {VIEWS.map((view, index) => {
            const item = product(view.id);
            return (
              <article key={view.id} data-active={index === step} inert={index === step ? undefined : ''}>
                <p className="wn-name">{nameOf(item, language)}</p>
                <h2>{view.title[language]}</h2>
                <ul>
                  {view.facts.map((fact) => (
                    <li key={fact.en}>{fact[language]}</li>
                  ))}
                </ul>
                <a className="wn-button" {...linkOf(item)}>
                  <bdi>{item.address}</bdi>
                  <Arrow size={20} />
                </a>
              </article>
            );
          })}
        </div>
        <div className="wn-device">
          {VIEWS.map((view, index) => {
            const { wide, phone } = SCREENS[view.id];
            return (
              <div key={view.id} className="wn-screens" data-state={index === step ? 'now' : index < step ? 'past' : 'next'}>
                <img className="wn-wide" src={wide} alt={nameOf(product(view.id), language)} width={1800} height={1125} />
                {phone && <img className="wn-phone" src={phone} alt="" width={780} height={1688} />}
              </div>
            );
          })}
        </div>
        <div className="wn-dots">
          {VIEWS.map((view, index) => (
            <button key={view.id} type="button" aria-label={nameOf(product(view.id), language)} aria-current={index === step ? 'step' : undefined} onClick={() => goTo(index)} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = ({ language }: { language: ConceptLanguage }) => {
  const [query, setQuery] = useState('');
  const results = searchCatalog(query);

  return (
    <section id="products" className="wn-products">
      <div className="wn-products-head">
        <h2>{language === 'fa' ? 'همه‌ی محصولات' : 'All products'}</h2>
        <label className="wn-search">
          <Search size={22} />
          <input
            id="wn-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={language === 'fa' ? 'نام یا کاربرد محصول' : 'Name or what it does'}
            aria-label={language === 'fa' ? 'جست‌وجوی محصول' : 'Search products'}
          />
        </label>
      </div>
      {results.length === 0 && (
        <p className="wn-none">{language === 'fa' ? 'محصولی با این جست‌وجو پیدا نشد. کلمه‌ی کوتاه‌تری امتحان کنید.' : 'No product matches. Try a shorter word.'}</p>
      )}
      {FAMILIES.map((family) => {
        const items = results.filter((item) => item.family === family.id);
        if (!items.length) return null;
        return (
          <div key={family.id} className="wn-family">
            <div>
              <h3>{family.title[language]}</h3>
              <p>{family.summary[language]}</p>
            </div>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <a {...linkOf(item)}>
                    <strong>{nameOf(item, language)}</strong>
                    <bdi>{addressOf(item, language)}</bdi>
                    <span>{item.description[language]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
};

const Window = () => (
  <ConceptPage number={3} className="wn">
    {(language) => (
      <>
        <Opening language={language} />
        <Views language={language} />
        <Products language={language} />

        <section id="story" className="wn-story">
          <div className="wn-founder">
            <img src={portrait} alt="" width={640} height={640} />
            <div>
              <h2>{COMMON.founder[language]}</h2>
              <p className="wn-role">{COMMON.founderRole[language]}</p>
              <p>{COMMON.founderText[language]}</p>
            </div>
          </div>
          <dl className="wn-numbers">
            {NUMBERS.map((item) => (
              <div key={item.label.en}>
                <dt>{item.label[language]}</dt>
                <dd>{item.value[language]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wn-years">
          <h2>{language === 'fa' ? 'هفت سال، قدم به قدم' : 'Seven years, step by step'}</h2>
          <ol>
            {TIMELINE.map((item) => (
              <li key={item.year.en}>
                <b>{item.year[language]}</b>
                <div>
                  <h3>{item.title[language]}</h3>
                  <p>{item.text[language]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="wn-contact">
          <RafieiMark className="wn-contact-mark" />
          <h2>{language === 'fa' ? 'بیایید حرف بزنیم' : 'Let’s talk'}</h2>
          <div>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <a href={COMPANY.phoneLink} dir="ltr" lang="en">
              {COMPANY.phone}
            </a>
          </div>
          <p>
            {COMPANY.uk[language]}
            <br />
            {COMPANY.uae[language]}
          </p>
        </section>
      </>
    )}
  </ConceptPage>
);

export default Window;
