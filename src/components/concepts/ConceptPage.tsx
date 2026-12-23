import { useLayoutEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { COMMON, COMPANY, type ConceptLanguage } from '@/data/concepts';
import { sitePath } from '@/data/siteRoutes';
import { SOCIAL_LINKS } from '@/data/social';
import RafieiMark from './RafieiMark';
import './concepts.css';

const CONCEPTS = [
  { path: '/1', name: { fa: 'گفت‌وگو', en: 'Conversation' } },
  { path: '/2', name: { fa: 'مسیر', en: 'Journey' } },
  { path: '/3', name: { fa: 'پنجره', en: 'Window' } },
];

interface ConceptPageProps {
  /** Position in the list of directions, starting at 1. */
  number: 1 | 2 | 3;
  className: string;
  children: (language: ConceptLanguage) => ReactNode;
}

const storedLanguage = (): ConceptLanguage => {
  try {
    return sessionStorage.getItem('concept-language') === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
};

/** Shared frame of the homepage directions: language, header, footer and the switch between directions. */
const ConceptPage = ({ number, className, children }: ConceptPageProps) => {
  const [language, setLanguage] = useState<ConceptLanguage>(storedLanguage);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const { lang, dir } = root;
    const title = document.title;
    root.classList.add('concept');
    root.lang = language;
    root.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.title = COMMON.brand[language];
    try {
      sessionStorage.setItem('concept-language', language);
    } catch {
      // Storage can be unavailable in private browsing.
    }
    return () => {
      root.classList.remove('concept');
      root.lang = lang;
      root.dir = dir;
      document.title = title;
    };
  }, [language]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  const links = [
    { href: '#products', label: COMMON.products[language] },
    { href: '#story', label: COMMON.story[language] },
    { href: '#contact', label: COMMON.contact[language] },
  ];

  return (
    <div className={`cx ${className}`}>
      <header className="cx-header">
        <a href="#top" className="cx-brand">
          <RafieiMark className="cx-brand-mark" />
          <span>{COMMON.brand[language]}</span>
        </a>
        <nav className="cx-nav" aria-label={COMMON.brand[language]}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button type="button" className="cx-language" onClick={() => setLanguage(language === 'fa' ? 'en' : 'fa')} lang={language === 'fa' ? 'en' : 'fa'}>
          {language === 'fa' ? 'English' : 'فارسی'}
        </button>
      </header>

      <main id="top">{children(language)}</main>

      <footer className="cx-footer">
        <div className="cx-footer-top">
          <RafieiMark className="cx-footer-mark" title={COMMON.brand[language]} />
          <ul className="cx-social">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <bdi>{link.handle}</bdi>
                  <span>{{ instagram: 'Instagram', linkedin: 'LinkedIn', telegram: 'Telegram' }[link.network]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="cx-footer-end">
          <span>{COMMON.copyright[language]}</span>
          <bdi>{COMPANY.address}</bdi>
        </div>
      </footer>

      <nav className="cx-switch" aria-label={language === 'fa' ? 'سبک‌های پیشنهادی' : 'Proposed directions'}>
        {CONCEPTS.map((concept, index) => (
          <Link key={concept.path} to={sitePath(concept.path)} aria-current={index + 1 === number ? 'page' : undefined}>
            {concept.name[language]}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default ConceptPage;
