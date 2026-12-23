import { useEffect, useRef, useState } from 'react';
import portrait from '@/assets/reza-rafiei.jpeg';
import ConceptPage from '@/components/concepts/ConceptPage';
import { JOURNEY_ORDER, RoadArt, SceneArt } from '@/components/concepts/JourneyArt';
import { CATALOG, type FamilyId } from '@/data/catalog';
import {
  addressOf,
  COMMON,
  COMPANY,
  linkOf,
  nameOf,
  NUMBERS,
  TIMELINE,
  type ConceptLanguage,
  type Text,
} from '@/data/concepts';
import { useScrollStory } from '@/hooks/useScrollStory';
import './journey.css';

const CHAPTERS: Record<FamilyId, { stop: Text; title: Text; text: Text }> = {
  learn: {
    stop: { fa: 'یاد بگیر', en: 'Learn' },
    title: { fa: 'اول، بلد شدن', en: 'First, learn how' },
    text: {
      fa: 'بیشتر آدم‌ها ایده دارند؛ چیزی که کم است مسیر روشن است. از دوره‌های آکادمی شروع کنید، خودتان را بهتر بشناسید و با یک مربی هوشمند جلو بروید.',
      en: 'Most people have an idea. What is missing is a clear way forward. Start with the academy, get to know yourself better and keep going with an AI coach.',
    },
  },
  create: {
    stop: { fa: 'بساز', en: 'Create' },
    title: { fa: 'بعد، ساختن', en: 'Then make something' },
    text: {
      fa: 'برای ساختن سایت، ویدیو یا تصویر دیگر لازم نیست تیم داشته باشید. می‌گویید چه می‌خواهید، هوش مصنوعی می‌سازد و شما اصلاحش می‌کنید.',
      en: 'You no longer need a team to make a website, a video or an image. You say what you want, AI makes it and you refine it.',
    },
  },
  business: {
    stop: { fa: 'بفروش', en: 'Sell' },
    title: { fa: 'حالا وقت فروش است', en: 'Now it is time to sell' },
    text: {
      fa: 'فروشگاه را باز کنید، جواب مشتری را سر وقت بدهید و پول را از هر جای دنیا بگیرید. هر مرحله‌ی فروش یک ابزار دارد.',
      en: 'Open the store, answer customers on time and get paid from anywhere. Every step of a sale has its own tool.',
    },
  },
  connect: {
    stop: { fa: 'وصل شو', en: 'Connect' },
    title: { fa: 'همه‌چیز به هم وصل', en: 'Everything connected' },
    text: {
      fa: 'کسب‌وکار که بزرگ می‌شود، پراکندگی وقت می‌گیرد. رفیعی وان سرویس‌ها را یک‌جا می‌آورد و زیرساخت پشت آن را هم خودمان ساخته‌ایم.',
      en: 'As a business grows, scattered tools cost time. Rafiei One brings the services together, on infrastructure the group built itself.',
    },
  },
  life: {
    stop: { fa: 'زندگی کن', en: 'Live' },
    title: { fa: 'و خودتان', en: 'And you' },
    text: {
      fa: 'مسیر طولانی است و به آدم سالم نیاز دارد. غذا، تمرین، آرامش ذهن و مراقبت از سرمایه هم جزو کار است.',
      en: 'It is a long road and it needs you well. Food, training, a calm mind and care for your money are part of the work.',
    },
  },
};

const VALUES: { title: Text; text: Text }[] = [
  {
    title: { fa: 'آدم در مرکز است', en: 'People at the centre' },
    text: { fa: 'فناوری باید آدم‌ها را توانمند کند، نه این‌که جایشان را بگیرد.', en: 'Technology should empower people, not replace them.' },
  },
  {
    title: { fa: 'فکر بدون مرز', en: 'Thinking without borders' },
    text: { fa: 'برای مخاطب جهانی می‌سازیم تا جغرافیا مانع کسی نباشد.', en: 'We build for a global audience, so geography stops nobody.' },
  },
  {
    title: { fa: 'سرعت و سادگی', en: 'Speed and simplicity' },
    text: { fa: 'مسئله‌ی پیچیده باید راه‌حل ساده داشته باشد.', en: 'A complex problem deserves a simple solution.' },
  },
  {
    title: { fa: 'نتیجه‌ی واقعی', en: 'Real results' },
    text: { fa: 'موفقیت را با اثری که در دنیای واقعی می‌گذاریم می‌سنجیم.', en: 'We measure success by the effect it has in the real world.' },
  },
];

/** The chapter crossing the middle of the screen. */
const useCurrentChapter = () => {
  const container = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<FamilyId>(JOURNEY_ORDER[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setCurrent(entry.target.id as FamilyId);
      },
      { rootMargin: '-55% 0px -45% 0px' },
    );
    container.current?.querySelectorAll('article').forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return { container, current };
};

const Story = ({ language }: { language: ConceptLanguage }) => {
  const { container, current } = useCurrentChapter();

  return (
    <section id="products" className="jr-story">
      <div className="jr-stage" data-family={current} aria-hidden="true">
        {JOURNEY_ORDER.map((family) => (
          <div key={family} className="jr-scene" data-active={family === current}>
            <SceneArt family={family} />
          </div>
        ))}
      </div>
      <div ref={container} className="jr-chapters">
        {JOURNEY_ORDER.map((id) => {
          const chapter = CHAPTERS[id];
          return (
            <article key={id} id={id}>
              <h2>{chapter.title[language]}</h2>
              <p className="jr-text">{chapter.text[language]}</p>
              <ul>
                {CATALOG.filter((item) => item.family === id).map((item) => (
                  <li key={item.id}>
                    <a {...linkOf(item)}>
                      <h3>{nameOf(item, language)}</h3>
                      <bdi>{addressOf(item, language)}</bdi>
                    </a>
                    <p>{item.description[language]}</p>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
};

const Years = ({ language }: { language: ConceptLanguage }) => {
  const { ref, step } = useScrollStory<HTMLElement>(TIMELINE.length);

  return (
    <section ref={ref} id="story" className="jr-years">
      <div className="jr-years-pinned">
        <h2>{language === 'fa' ? 'خود ما هم این مسیر را رفته‌ایم' : 'We have walked this road ourselves'}</h2>
        <ol>
          {TIMELINE.map((item, index) => (
            <li key={item.year.en} data-reached={index <= step}>
              <b>{item.year[language]}</b>
              <h3>{item.title[language]}</h3>
              <p>{item.text[language]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Journey = () => (
  <ConceptPage number={2} className="jr">
    {(language) => (
      <>
        <section className="jr-hero">
          <div className="jr-hero-text">
            <h1>{language === 'fa' ? 'از یک ایده تا کسب‌وکاری که مرز ندارد' : 'From one idea to a business without borders'}</h1>
            <p>
              {language === 'fa'
                ? 'گروه رفیعی برای هر قدم این مسیر یک محصول ساخته است. پایین بیایید تا با هم قدم بزنیم.'
                : 'Rafiei Group has built a product for every step of the way. Scroll down and walk it with us.'}
            </p>
          </div>
          <RoadArt labels={Object.fromEntries(JOURNEY_ORDER.map((id) => [id, CHAPTERS[id].stop[language]])) as Record<FamilyId, string>} />
        </section>

        <Story language={language} />
        <Years language={language} />

        <section className="jr-people">
          <div className="jr-portrait">
            <img src={portrait} alt={COMMON.founder[language]} width={640} height={640} />
          </div>
          <div>
            <h2>{COMMON.founder[language]}</h2>
            <p className="jr-text">{COMMON.founderText[language]}</p>
            <dl className="jr-numbers">
              {NUMBERS.map((item) => (
                <div key={item.label.en}>
                  <dt>{item.label[language]}</dt>
                  <dd>{item.value[language]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="jr-values">
          <h2>{language === 'fa' ? 'چیزهایی که در راه رها نمی‌کنیم' : 'What we don’t leave behind on the way'}</h2>
          <ul>
            {VALUES.map((value) => (
              <li key={value.title.en}>
                <h3>{value.title[language]}</h3>
                <p>{value.text[language]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="jr-contact">
          <h2>{language === 'fa' ? 'قدم اول شما کدام است؟' : 'What is your first step?'}</h2>
          <p>{language === 'fa' ? 'هر جای مسیر که هستید، برایمان بنویسید.' : 'Wherever you are on the road, write to us.'}</p>
          <a className="jr-button" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
          <a href={COMPANY.phoneLink} dir="ltr" lang="en">
            {COMPANY.phone}
          </a>
          <small>
            {COMPANY.uk[language]}
            <br />
            {COMPANY.uae[language]}
          </small>
        </section>
      </>
    )}
  </ConceptPage>
);

export default Journey;
