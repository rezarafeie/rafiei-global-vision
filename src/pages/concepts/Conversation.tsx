import { useMemo, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowUp, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import portrait from '@/assets/reza-rafiei.jpeg';
import ConceptPage from '@/components/concepts/ConceptPage';
import RafieiMark from '@/components/concepts/RafieiMark';
import { CATALOG, FAMILIES, searchCatalog, type FamilyId } from '@/data/catalog';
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
import './conversation.css';

interface Scene {
  topic: Text;
  ask: Text;
  answer: Text;
  lead: string;
  others: string[];
}

const SCENES: Scene[] = [
  {
    topic: { fa: 'تدوین ویدیو', en: 'Editing a video' },
    ask: { fa: 'یک ویدیوی خام دارم. می‌خواهم ریلز شود.', en: 'I have raw footage. I want a Reel out of it.' },
    answer: {
      fa: 'ویدیو را به ادیتور جی‌پی‌تی بدهید و بنویسید چه می‌خواهید. مکث‌ها را حذف می‌کند، زیرنویس می‌گذارد و خروجی عمودی آماده می‌دهد.',
      en: 'Give it to EditorGPT and write what you want. It removes the pauses, adds captions and hands you a vertical cut.',
    },
    lead: 'editorgpt',
    others: ['rafiei-studio', 'synapse'],
  },
  {
    topic: { fa: 'جواب دایرکت‌ها', en: 'Answering messages' },
    ask: { fa: 'به دایرکت‌های پیجم نمی‌رسم.', en: 'I can’t keep up with my page’s messages.' },
    answer: {
      fa: 'دایرکت جی‌پی‌تی به کامنت، دایرکت و استوری جواب می‌دهد، با قیمت‌ها و شرایطی که خودتان نوشته‌اید. سفارش را هم همان‌جا می‌گیرد.',
      en: 'DirectGPT answers comments, messages and story replies using the prices and rules you wrote. It takes the order there too.',
    },
    lead: 'directgpt',
    others: ['calls-analyzer', 'telegram-automation', 'agency'],
  },
  {
    topic: { fa: 'ساختن سایت و اپ', en: 'Building a site or app' },
    ask: { fa: 'ایده‌ی یک اپ دارم ولی برنامه‌نویس نیستم.', en: 'I have an app idea but I don’t code.' },
    answer: {
      fa: 'در باندلس نتورک بگویید چه می‌خواهید تا ساخته شود: سایت و اپ در سازنده، ویدیو و عکس در استودیو، و بک‌اند در ابر.',
      en: 'Describe it in Boundless Network and it gets built: sites and apps in Builder, video and images in Studio, the backend in Cloud.',
    },
    lead: 'boundless-network',
    others: ['rafiei-builder', 'rafiei-cloud', 'bettermx'],
  },
  {
    topic: { fa: 'گرفتن پرداخت', en: 'Taking payments' },
    ask: { fa: 'مشتری چطور پول را پرداخت کند؟', en: 'How will my customers pay?' },
    answer: {
      fa: 'رفیعی پی کارت بانکی، پرداخت قسطی و ارز دیجیتال را در یک صفحه‌ی پرداخت جمع می‌کند. همه‌ی تراکنش‌ها را در یک داشبورد می‌بینید.',
      en: 'Rafiei Pay puts bank cards, instalments and crypto on one checkout page. You see every transaction in one dashboard.',
    },
    lead: 'rafiei-payment',
    others: ['rafiei-store', 'rafiei-dropship', 'rafiei-exchange'],
  },
  {
    topic: { fa: 'تغذیه و تمرین', en: 'Food and training' },
    ask: { fa: 'این همه کار، به خودم کی برسم؟', en: 'With all this work, when do I look after myself?' },
    answer: {
      fa: 'ایت‌فیت برنامه‌ی غذا و تمرین را با شرایط شما می‌سازد و پیشرفتتان را پیگیری می‌کند. هفت روز اول رایگان است.',
      en: 'EatFit builds a food and training plan around you and follows your progress. The first seven days are free.',
    },
    lead: 'eatfit',
    others: ['zenmind', 'aura'],
  },
];

const HERO = {
  title: { fa: 'چه کاری می‌خواهید انجام بدهید؟', en: 'What do you want to get done?' },
  text: { fa: 'بنویسید تا بگوییم کدام محصول رفیعی به کارتان می‌آید.', en: 'Write it down and we’ll show you which Rafiei product fits.' },
  placeholder: { fa: 'مثلاً: می‌خواهم فروشگاه اینترنتی بسازم', en: 'For example: I want to open an online store' },
  send: { fa: 'پیدا کن', en: 'Find' },
  found: { fa: 'این‌ها به کارتان می‌آید:', en: 'These fit what you described:' },
  none: { fa: 'محصول مشخصی پیدا نشد. از تیم ما بپرسید:', en: 'Nothing matched that. Ask our team:' },
};

/** Everyday words that the product descriptions phrase differently. */
const INTENTS: { words: string[]; ids: string[] }[] = [
  { words: ['ریلز', 'ویدیو', 'ویدئو', 'تدوین', 'فیلم', 'کلیپ', 'video', 'reel', 'clip', 'film'], ids: ['editorgpt', 'rafiei-studio'] },
  { words: ['دایرکت', 'اینستا', 'پیج', 'کامنت', 'instagram', 'comment', 'dm'], ids: ['directgpt', 'agency'] },
  { words: ['فروشگاه', 'فروش', 'بفروش', 'store', 'shop', 'sell'], ids: ['rafiei-store', 'rafiei-dropship', 'rafiei-payment'] },
  { words: ['سایت', 'اپ', 'اپلیکیشن', 'لندینگ', 'website', 'site', 'app'], ids: ['rafiei-builder', 'boundless-network', 'rafiei-cloud'] },
  { words: ['یاد', 'دوره', 'آموزش', 'learn', 'course', 'study'], ids: ['academy', 'weavelearn', 'assessment-center'] },
  { words: ['پول', 'پرداخت', 'درگاه', 'ارز', 'دلار', 'pay', 'payment', 'money'], ids: ['rafiei-payment', 'rafiei-exchange'] },
  { words: ['لاغر', 'رژیم', 'غذا', 'ورزش', 'تمرین', 'diet', 'fitness', 'workout', 'food'], ids: ['eatfit', 'zenmind'] },
  { words: ['عکس', 'تصویر', 'بنر', 'photo', 'image', 'banner'], ids: ['rafiei-studio', 'boundless-network'] },
];

const CHIPS: Text[] = [
  { fa: 'ویدیویم را تدوین کن', en: 'Edit my video' },
  { fa: 'سایت می‌خواهم', en: 'I need a website' },
  { fa: 'کسب‌وکار آنلاین را یاد بگیرم', en: 'Learn online business' },
  { fa: 'جواب دایرکت‌ها', en: 'Answer Instagram messages' },
];

const suggest = (query: string) => {
  const text = query.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک');
  const words = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  // Short words must match whole ones: "اپ" is also a part of many others.
  const hits = INTENTS.filter((intent) =>
    intent.words.some((word) => words.some((typed) => (word.length > 3 ? typed.startsWith(word) : typed === word))),
  );
  const ids = [...hits.flatMap((intent) => intent.ids), ...searchCatalog(query).map((item) => item.id)];
  return [...new Set(ids)].slice(0, 3).map(product);
};

const Streamed = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return (
    <p className="cv-stream" style={{ '--n': words.length } as CSSProperties}>
      {words.map((word, index) => (
        <span key={index} style={{ '--i': index } as CSSProperties}>
          {word}{' '}
        </span>
      ))}
    </p>
  );
};

const DIRECT: { from: 'customer' | 'page'; text: Text }[] = [
  { from: 'customer', text: { fa: 'قیمت؟', en: 'Price?' } },
  { from: 'page', text: { fa: 'سلام! قیمت و لینک خرید را دایرکت کردم.', en: 'Hi! I sent the price and the order link.' } },
  { from: 'customer', text: { fa: 'رنگ آبی هم دارید؟', en: 'Do you have it in blue?' } },
  { from: 'page', text: { fa: 'بله، موجود است. سفارش را ثبت کنم؟', en: 'Yes, in stock. Shall I place the order?' } },
];

const Hero = ({ language }: { language: ConceptLanguage }) => {
  const [query, setQuery] = useState('');
  const [asked, setAsked] = useState('');
  const results = useMemo(() => (asked ? suggest(asked) : []), [asked]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setAsked(query.trim());
  };

  return (
    <section className="cv-hero">
      <RafieiMark className="cv-hero-mark" />
      <h1>{HERO.title[language]}</h1>
      <p className="cv-hero-text">{HERO.text[language]}</p>
      <form className="cv-prompt" onSubmit={submit} role="search">
        <input
          id="cv-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={HERO.placeholder[language]}
          aria-label={HERO.title[language]}
          autoComplete="off"
        />
        <button type="submit" aria-label={HERO.send[language]} disabled={!query.trim()}>
          <ArrowUp size={20} />
        </button>
      </form>
      <div className="cv-answer" aria-live="polite">
        {asked ? (
          <>
            <p>{results.length ? HERO.found[language] : HERO.none[language]}</p>
            {results.length ? (
              <ul>
                {results.map((item) => (
                  <li key={item.id}>
                    <a {...linkOf(item)}>
                      <strong>{nameOf(item, language)}</strong>
                      <span>{item.description[language]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <a className="cv-mail" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>
            )}
          </>
        ) : (
          <div className="cv-chips">
            {CHIPS.map((chip) => (
              <button
                key={chip.en}
                type="button"
                onClick={() => {
                  setQuery(chip[language]);
                  setAsked(chip[language]);
                }}
              >
                {chip[language]}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Story = ({ language }: { language: ConceptLanguage }) => {
  const { ref, step, goTo } = useScrollStory<HTMLElement>(SCENES.length);
  const Arrow = language === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section ref={ref} className="cv-story" style={{ height: `${SCENES.length * 110}vh` }}>
      <div className="cv-pinned">
        <aside className="cv-side">
          <p>{language === 'fa' ? 'یک روز کاری با رفیعی' : 'A working day with Rafiei'}</p>
          {SCENES.map((scene, index) => (
            <button key={scene.lead} type="button" aria-current={index === step ? 'step' : undefined} onClick={() => goTo(index)}>
              {scene.topic[language]}
            </button>
          ))}
        </aside>
        <div className="cv-thread">
          {SCENES.map((scene, index) => {
            const lead = product(scene.lead);
            const screen = SCREENS[scene.lead as keyof typeof SCREENS];
            return (
              <article key={scene.lead} className="cv-scene" data-state={index === step ? 'now' : index < step ? 'past' : 'next'} inert={index === step ? undefined : ''}>
                <h2 className="cv-ask">{scene.ask[language]}</h2>
                <div className="cv-reply">
                  <RafieiMark className="cv-reply-mark" />
                  <Streamed text={scene.answer[language]} />
                </div>
                <a className="cv-card" {...linkOf(lead)}>
                  {screen ? (
                    <img src={screen.wide} alt="" width={1800} height={1125} />
                  ) : (
                    <span className="cv-direct">
                      {DIRECT.map((message) => (
                        <span key={message.text.en} data-from={message.from}>
                          {message.text[language]}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="cv-card-end">
                    <strong>{nameOf(lead, language)}</strong>
                    <small>{screen ? COMMON.realScreen[language] : COMMON.sample[language]}</small>
                    <Arrow size={20} />
                  </span>
                </a>
                <p className="cv-others">
                  <span>{language === 'fa' ? 'به کارتان می‌آید:' : 'Also useful:'}</span>
                  {scene.others.map(product).map((item) => (
                    <a key={item.id} {...linkOf(item)}>
                      {nameOf(item, language)}
                    </a>
                  ))}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Products = ({ language }: { language: ConceptLanguage }) => {
  const [family, setFamily] = useState<FamilyId>('create');
  const current = FAMILIES.find((item) => item.id === family) ?? FAMILIES[0];
  const Arrow = language === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="products" className="cv-section">
      <h2>{language === 'fa' ? 'هر ۲۴ محصول، پنج موضوع' : 'All 24 products, five topics'}</h2>
      <div className="cv-tabs">
        {FAMILIES.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === family} onClick={() => setFamily(item.id)}>
            {item.title[language]}
          </button>
        ))}
      </div>
      <p className="cv-lead">{current.summary[language]}</p>
      <ul className="cv-list">
        {CATALOG.filter((item) => item.family === family).map((item) => (
          <li key={item.id}>
            <a {...linkOf(item)}>
              <strong>{nameOf(item, language)}</strong>
              <span>{item.description[language]}</span>
              <bdi>{addressOf(item, language)}</bdi>
              <Arrow size={20} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Conversation = () => (
  <ConceptPage number={1} className="cv">
    {(language) => (
      <>
        <Hero language={language} />
        <Story language={language} />
        <Products language={language} />

        <section id="story" className="cv-section">
          <div className="cv-founder">
            <img src={portrait} alt={COMMON.founder[language]} width={640} height={640} />
            <div>
              <h2>{language === 'fa' ? 'پشت این جواب‌ها کیست؟' : 'Who is behind these answers?'}</h2>
              <p>{COMMON.founderText[language]}</p>
              <p className="cv-quiet">
                {COMPANY.uk[language]}
                <br />
                {COMPANY.uae[language]}
              </p>
            </div>
          </div>
          <dl className="cv-numbers">
            {NUMBERS.map((item) => (
              <div key={item.label.en}>
                <dt>{item.label[language]}</dt>
                <dd>{item.value[language]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cv-section">
          <h2>{language === 'fa' ? 'از ۲۰۱۸ تا امروز' : 'From 2018 to today'}</h2>
          <ol className="cv-years">
            {TIMELINE.map((item) => (
              <li key={item.year.en}>
                <span>{item.year[language]}</span>
                <strong>{item.title[language]}</strong>
                <p>{item.text[language]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="cv-contact">
          <h2>{language === 'fa' ? 'سؤال دیگری دارید؟' : 'Something else on your mind?'}</h2>
          <p>{language === 'fa' ? 'بنویسید چه چیزی می‌سازید تا راهنمایی‌تان کنیم.' : 'Tell us what you are building and we will help you find the way.'}</p>
          <a className="cv-button" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
          <a className="cv-phone" href={COMPANY.phoneLink} dir="ltr" lang="en">
            {COMPANY.phone}
          </a>
        </section>
      </>
    )}
  </ConceptPage>
);

export default Conversation;
