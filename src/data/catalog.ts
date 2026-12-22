import type { Language } from '@/contexts/LanguageContext';
import { PRODUCTS } from './products';
import { sitePath } from './siteRoutes';

export type FamilyId = 'create' | 'business' | 'learn' | 'life' | 'connect';
type Localized = Record<Language, string>;

export interface Family {
  id: FamilyId;
  /** Sets the family's colours for everything inside the element. */
  className: string;
  title: Localized;
  summary: Localized;
}

export const FAMILIES: Family[] = [
  {
    id: 'create',
    className: 'family-create',
    title: {
      en: 'Create with AI',
      fa: 'ساختن با هوش مصنوعی',
      ar: 'الإبداع بالذكاء الاصطناعي',
      tr: 'Yapay zekâ ile üretim',
    },
    summary: {
      en: 'Video, images, websites and assistants, made by describing them.',
      fa: 'ویدیو، تصویر، وب‌سایت و دستیار هوشمند، فقط با توضیح دادن.',
      ar: 'فيديو وصور ومواقع ومساعدون أذكياء بمجرد وصف ما تريد.',
      tr: 'Video, görsel, web sitesi ve asistanlar; anlatmanız yeterli.',
    },
  },
  {
    id: 'business',
    className: 'family-business',
    title: {
      en: 'Sell and get paid',
      fa: 'فروش و پرداخت',
      ar: 'البيع والدفع',
      tr: 'Satış ve ödeme',
    },
    summary: {
      en: 'Reach customers, run a store, take payments and work across borders.',
      fa: 'جذب مشتری، فروشگاه، درگاه پرداخت و کار با آن طرف مرزها.',
      ar: 'الوصول إلى العملاء وإدارة المتجر واستقبال المدفوعات والعمل عبر الحدود.',
      tr: 'Müşteriye ulaşın, mağaza yönetin, ödeme alın ve sınır ötesi çalışın.',
    },
  },
  {
    id: 'learn',
    className: 'family-learn',
    title: { en: 'Learn', fa: 'یادگیری', ar: 'التعلّم', tr: 'Öğrenme' },
    summary: {
      en: 'Courses, tests, an AI coach and a magazine.',
      fa: 'دوره، آزمون، مربی هوش مصنوعی و مجله.',
      ar: 'دورات واختبارات ومدرب ذكي ومجلة.',
      tr: 'Kurslar, testler, yapay zekâ koçu ve dergi.',
    },
  },
  {
    id: 'life',
    className: 'family-life',
    title: { en: 'Health and personal finance', fa: 'سلامت و سرمایه', ar: 'الصحة والمال', tr: 'Sağlık ve yatırım' },
    summary: {
      en: 'Food, training, meditation and markets.',
      fa: 'تغذیه، تمرین، مدیتیشن و بازارهای مالی.',
      ar: 'التغذية والتمارين والتأمل والأسواق المالية.',
      tr: 'Beslenme, antrenman, meditasyon ve piyasalar.',
    },
  },
  {
    id: 'connect',
    className: 'family-connect',
    title: { en: 'Connect and run', fa: 'ارتباط و زیرساخت', ar: 'التواصل والبنية التحتية', tr: 'İletişim ve altyapı' },
    summary: {
      en: 'The hub, messaging, network, email and cloud behind everything else.',
      fa: 'هاب، پیام‌رسان، شبکه، ایمیل و فضای ابری پشت بقیه محصولات.',
      ar: 'المنصة الموحدة والمراسلة والشبكة والبريد والسحابة خلف كل المنتجات.',
      tr: 'Diğer her şeyin arkasındaki merkez, mesajlaşma, ağ, e-posta ve bulut.',
    },
  },
];

interface CatalogEntry {
  id: string;
  family: FamilyId;
  /** Persian name; other languages use the product's Latin name. */
  fa: string;
  isNew?: boolean;
}

/**
 * Display order and grouping for the site. Names, links and descriptions live in PRODUCTS.
 */
const ENTRIES: CatalogEntry[] = [
  { id: 'editorgpt', family: 'create', fa: 'ادیتور جی‌پی‌تی', isNew: true },
  { id: 'rafiei-builder', family: 'create', fa: 'بیلدر' },
  { id: 'rafiei-studio', family: 'create', fa: 'استودیو' },
  { id: 'synapse', family: 'create', fa: 'سیناپس' },

  { id: 'directgpt', family: 'business', fa: 'دایرکت جی‌پی‌تی', isNew: true },
  { id: 'rafiei-store', family: 'business', fa: 'استور' },
  { id: 'rafiei-dropship', family: 'business', fa: 'دراپ‌شیپ' },
  { id: 'rafiei-payment', family: 'business', fa: 'رفیعی پی' },
  { id: 'rafiei-exchange', family: 'business', fa: 'اکسچنج' },
  { id: 'agency', family: 'business', fa: 'آژانس' },
  { id: 'calls-analyzer', family: 'business', fa: 'تحلیل‌گر تماس' },

  { id: 'academy', family: 'learn', fa: 'آکادمی' },
  { id: 'assessment-center', family: 'learn', fa: 'مرکز ارزیابی', isNew: true },
  { id: 'weavelearn', family: 'learn', fa: 'ویولرن' },
  { id: 'rafiei-mag', family: 'learn', fa: 'مجله رفیعی' },

  { id: 'eatfit', family: 'life', fa: 'ایت‌فیت' },
  { id: 'aura', family: 'life', fa: 'اورا' },
  { id: 'zenmind', family: 'life', fa: 'ذن‌مایند' },

  { id: 'rafiei-one', family: 'connect', fa: 'رفیعی وان', isNew: true },
  { id: 'rafiei-messenger', family: 'connect', fa: 'پیام‌رسان', isNew: true },
  { id: 'telegram-automation', family: 'connect', fa: 'ربات و اتوماسیون تلگرام' },
  { id: 'boundless-network', family: 'connect', fa: 'باندلس نتورک' },
  { id: 'bettermx', family: 'connect', fa: 'بتر ام‌ایکس' },
  { id: 'rafiei-cloud', family: 'connect', fa: 'کلاد' },
];

export type CatalogProduct = CatalogEntry & {
  name: string;
  url: string;
  /** The address as shown to people, without the protocol. */
  address: string;
  /** True for products reached through this site instead of their own address. */
  internal: boolean;
  description: Localized;
};

const SITE_ORIGIN = 'https://rafiei.co';

export const CATALOG: CatalogProduct[] = ENTRIES.flatMap((entry) => {
  const product = PRODUCTS.find((item) => item.id === entry.id);
  if (!product) return [];
  const internal = product.url.startsWith(`${SITE_ORIGIN}/`);
  return [
    {
      ...entry,
      name: product.name,
      url: internal ? sitePath(product.url.slice(SITE_ORIGIN.length)) : product.url,
      address: product.url.replace(/^https?:\/\//, ''),
      internal,
      description: product.description,
    },
  ];
});

export const familyOf = (product: CatalogProduct): Family =>
  FAMILIES.find((family) => family.id === product.family) ?? FAMILIES[0];

export const productName = (product: CatalogProduct, language: Language) =>
  language === 'fa' ? product.fa : product.name;

const LOCALES: Record<Language, string> = { en: 'en-GB', fa: 'fa-IR', ar: 'ar-EG', tr: 'tr-TR' };

export const formatNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(LOCALES[language]).format(value);

/** Folds the letter variants that Persian and Arabic keyboards produce, so either one finds a product. */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\s-]+/g, '');

export const searchCatalog = (query: string, products: CatalogProduct[] = CATALOG) => {
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  if (words.length === 0) return products;
  return products.filter((product) => {
    const family = familyOf(product);
    const haystack = normalize(
      [product.name, product.fa, product.address, ...Object.values(product.description), ...Object.values(family.title)].join(' '),
    );
    return words.every((word) => haystack.includes(word));
  });
};
