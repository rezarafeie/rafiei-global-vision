import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SITE_COPY } from '@/data/siteCopy';

export const useSite = () => {
  const { language } = useLanguage();
  return {
    language,
    copy: SITE_COPY[language],
    isRtl: language === 'fa' || language === 'ar',
  };
};

/** Names the page while it is open; pages without a title of their own get the site's title back. */
export const usePageTitle = (title: string) => {
  useEffect(() => {
    const siteTitle = document.title;
    document.title = title;
    return () => {
      document.title = siteTitle;
    };
  }, [title]);
};
