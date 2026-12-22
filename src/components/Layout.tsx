
import React, { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { useLanguage } from '@/contexts/LanguageContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { language } = useLanguage();
  const isRtl = language === 'fa' || language === 'ar';
  
  return (
    <div className={`min-h-screen flex flex-col ${isRtl ? 'rtl font-vazir' : 'ltr'} bg-background`}>
      <Navigation />
      <main className="flex-grow relative pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
