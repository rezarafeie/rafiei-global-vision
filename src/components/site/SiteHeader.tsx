import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSite } from '@/hooks/useSite';
import { useTheme } from '@/contexts/ThemeContext';
import { sitePath } from '@/data/siteRoutes';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const SiteHeader = () => {
  const { language, setLanguage, t } = useLanguage();
  const { copy } = useSite();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLanguageChange = (lang: 'en' | 'fa' | 'ar' | 'tr') => {
    setLanguage(lang);
  };

  const navItems = [
    { label: t('nav.home'), href: sitePath('/') },
    { label: copy.products.nav, href: sitePath('/products') },
    { label: t('nav.about'), href: sitePath('/about') },
    { label: t('nav.contact'), href: sitePath('/contact') },
  ];

  const labels = {
    en: { language: 'Change language', theme: 'Change theme', menu: 'Menu' },
    fa: { language: 'تغییر زبان', theme: 'تغییر حالت روشن و تیره', menu: 'منو' },
    ar: { language: 'تغيير اللغة', theme: 'تغيير المظهر', menu: 'القائمة' },
    tr: { language: 'Dili değiştir', theme: 'Temayı değiştir', menu: 'Menü' },
  }[language];

  const isRTL = language === 'fa' || language === 'ar';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background">
      <nav className="site-container flex h-20 items-center justify-between gap-6">
        <div className="flex items-center">
          <Link to={sitePath('/')} className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className={`text-xl font-extrabold ${isRTL ? 'font-vazir' : 'font-display'}`}>
              {language === 'en' || language === 'tr' ? 'Rafiei Group' : 
               language === 'fa' ? 'گروه رفیعی' : 'مجموعة رفيعي'}
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          <div className="flex items-center gap-5 lg:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === sitePath('/')}
                className={({ isActive }) =>
                  `focus-ring whitespace-nowrap rounded-lg px-1 py-2 text-[15px] font-medium transition-colors hover:text-foreground ${
                    isActive ? 'text-foreground underline decoration-primary decoration-[3px] underline-offset-8' : 'text-muted-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  aria-label={labels.language}
                  className="h-11 w-11 rounded-xl hover:bg-muted"
                >
                  <Globe className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={() => handleLanguageChange('en')} className={`cursor-pointer ${language === 'en' ? 'bg-primary/10 text-primary' : ''}`}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLanguageChange('fa')} className={`cursor-pointer ${language === 'fa' ? 'bg-primary/10 text-primary' : ''}`}>
                  فارسی
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLanguageChange('ar')} className={`cursor-pointer ${language === 'ar' ? 'bg-primary/10 text-primary' : ''}`}>
                  العربية
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleLanguageChange('tr')} className={`cursor-pointer ${language === 'tr' ? 'bg-primary/10 text-primary' : ''}`}>
                  Türkçe
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="icon"
              aria-label={labels.theme}
              onClick={toggleTheme}
              className="h-11 w-11 rounded-xl hover:bg-muted"
            >
              {theme === 'dark' ? 
                <Sun className="h-4 w-4 text-amber-500" /> : 
                <Moon className="h-4 w-4 text-slate-600" />
              }
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            aria-label={labels.theme}
            onClick={toggleTheme}
            className="h-11 w-11 rounded-xl hover:bg-muted"
          >
            {theme === 'dark' ? 
              <Sun className="h-4 w-4 text-amber-500" /> : 
              <Moon className="h-4 w-4 text-slate-600" />
            }
          </Button>

          {/* Mobile Language Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                aria-label={labels.language}
                className="h-11 w-11 rounded-xl hover:bg-muted"
              >
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem onClick={() => handleLanguageChange('en')} className={`cursor-pointer ${language === 'en' ? 'bg-primary/10 text-primary' : ''}`}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('fa')} className={`cursor-pointer ${language === 'fa' ? 'bg-primary/10 text-primary' : ''}`}>
                فارسی
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('ar')} className={`cursor-pointer ${language === 'ar' ? 'bg-primary/10 text-primary' : ''}`}>
                العربية
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('tr')} className={`cursor-pointer ${language === 'tr' ? 'bg-primary/10 text-primary' : ''}`}>
                Türkçe
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button 
            variant="ghost" 
            size="icon"
            aria-label={labels.menu}
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
            className="h-11 w-11 rounded-xl hover:bg-muted"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute w-full border-y border-border bg-background">
          <div className="container mx-auto px-6 py-6 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="block px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
