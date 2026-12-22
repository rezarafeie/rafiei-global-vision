import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { useLanguage, type Language } from '@/contexts/LanguageContext';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import '@/site-v2.css';

const LANGUAGES: Language[] = ['en', 'fa', 'ar', 'tr'];

/** The visitor's earlier choice, then the browser's language. */
const preferredLanguage = (): Language | undefined => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem('language');
  } catch {
    // Storage can be unavailable in private browsing.
  }
  for (const candidate of [saved, ...navigator.languages]) {
    const match = LANGUAGES.find((code) => candidate?.toLowerCase().split('-')[0] === code);
    if (match) return match;
  }
  return undefined;
};

const SiteLayout = () => {
  const { language, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const isRtl = language === 'fa' || language === 'ar';
  const initialLanguage = useRef(language);

  // A language picked on the current site before coming here wins over the stored one.
  useLayoutEffect(() => {
    if (initialLanguage.current !== 'en') return;
    const preferred = preferredLanguage();
    if (preferred) setLanguage(preferred);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isFirstRun = useRef(true);
  useEffect(() => {
    // The first run still sees the default, before the preferred language is applied.
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    try {
      localStorage.setItem('language', language);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, [language]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const { lang, dir } = root;
    root.classList.add('site-v2');
    root.lang = language;
    root.dir = isRtl ? 'rtl' : 'ltr';
    return () => {
      root.classList.remove('site-v2');
      root.lang = lang;
      root.dir = dir;
    };
  }, [language, isRtl]);

  // Keeps search engines on the current site while both are online.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  // New pages open at the top; going back leaves the scroll position to the browser.
  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  return (
    <div className={`flex min-h-screen flex-col bg-background ${isRtl ? 'rtl font-vazir' : 'ltr'}`}>
      <SiteHeader />
      <main className="relative flex-grow pt-20">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};

export default SiteLayout;
