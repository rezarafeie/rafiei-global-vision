import bnets from '@/assets/concepts/bnets.webp';
import bnetsPhone from '@/assets/concepts/bnets-m.webp';
import eatfit from '@/assets/concepts/eatfit.webp';
import eatfitPhone from '@/assets/concepts/eatfit-m.webp';
import editor from '@/assets/concepts/editor.webp';
import pay from '@/assets/concepts/pay.webp';
import payPhone from '@/assets/concepts/pay-m.webp';
import { CATALOG, type CatalogProduct } from './catalog';

/** The homepage directions are shown in the two languages they are being reviewed in. */
export type ConceptLanguage = 'fa' | 'en';
export type Text = Record<ConceptLanguage, string>;

export const product = (id: string): CatalogProduct => {
  const match = CATALOG.find((item) => item.id === id);
  if (!match) throw new Error(`Unknown product: ${id}`);
  return match;
};

export const nameOf = (item: CatalogProduct, language: ConceptLanguage) => (language === 'fa' ? item.fa : item.name);

/** Services without their own address are arranged through the group's contact details. */
export const linkOf = (item: CatalogProduct) =>
  item.internal ? { href: '#contact' } : { href: item.url, target: '_blank', rel: 'noopener noreferrer' };

export const addressOf = (item: CatalogProduct, language: ConceptLanguage) => {
  if (!item.internal) return item.address;
  return language === 'fa' ? 'با هماهنگی تیم' : 'Arranged with the team';
};

/** Real pages of the products, captured on 23 December 2026. */
export const SCREENS = {
  editorgpt: { wide: editor, phone: undefined },
  'rafiei-payment': { wide: pay, phone: payPhone },
  eatfit: { wide: eatfit, phone: eatfitPhone },
  'boundless-network': { wide: bnets, phone: bnetsPhone },
};

export const NUMBERS: { value: Text; label: Text }[] = [
  { value: { fa: '+۲۸۲ هزار', en: '282K+' }, label: { fa: 'دنبال‌کننده‌ی رضا رفیعی در اینستاگرام', en: 'people follow Reza Rafiei on Instagram' } },
  { value: { fa: '+۳۰ هزار', en: '30K+' }, label: { fa: 'دانشجوی آکادمی رفیعی', en: 'students at Rafiei Academy' } },
  { value: { fa: '+۱۱ هزار', en: '11K+' }, label: { fa: 'یادگیرنده‌ی مدرسه‌ی هوش مصنوعی', en: 'learners at the AI School' } },
  { value: { fa: '۲۴', en: '24' }, label: { fa: 'محصول و سرویس در گروه', en: 'products and services in the group' } },
];

export const TIMELINE: { year: Text; title: Text; text: Text }[] = [
  {
    year: { fa: '۲۰۱۸', en: '2018' },
    title: { fa: 'شروع', en: 'The start' },
    text: { fa: 'گروه رفیعی با آموزش و فناوری شروع به کار کرد.', en: 'Rafiei Group began with education and technology.' },
  },
  {
    year: { fa: '۲۰۱۹', en: '2019' },
    title: { fa: 'آکادمی', en: 'The academy' },
    text: { fa: 'آکادمی رفیعی راه افتاد و به هزاران یادگیرنده رسید.', en: 'Rafiei Academy opened and reached thousands of learners.' },
  },
  {
    year: { fa: '۲۰۲۰', en: '2020' },
    title: { fa: 'بیرون از مرز', en: 'Across borders' },
    text: { fa: 'کار گروه به انگلستان، استرالیا و امارات رسید.', en: 'The work reached the UK, Australia and the UAE.' },
  },
  {
    year: { fa: '۲۰۲۱', en: '2021' },
    title: { fa: 'خدمات مالی', en: 'Financial services' },
    text: { fa: 'زیرساخت پرداخت برای تجارت بین‌المللی اضافه شد.', en: 'Payment infrastructure for international business was added.' },
  },
  {
    year: { fa: '۲۰۲۲', en: '2022' },
    title: { fa: 'هوش مصنوعی', en: 'Artificial intelligence' },
    text: { fa: 'سیناپس و ابزارهای آموزشی هوشمند منتشر شدند.', en: 'Synapse and the first AI learning tools were released.' },
  },
  {
    year: { fa: '۲۰۲۳', en: '2023' },
    title: { fa: 'کلاد و بیلدر', en: 'Cloud and Builder' },
    text: { fa: 'ساختن سایت و اپ روی زیرساخت خود گروه ممکن شد.', en: 'Building sites and apps on the group’s own infrastructure became possible.' },
  },
  {
    year: { fa: '۲۰۲۴', en: '2024' },
    title: { fa: 'یک اکوسیستم', en: 'One ecosystem' },
    text: { fa: 'بیش از ۱۸ محصول به هم وصل شدند.', en: 'More than 18 products were connected to each other.' },
  },
];

export const COMPANY = {
  email: 'contact@rafiei.co',
  phone: '+44 7476 681270',
  phoneLink: 'tel:+447476681270',
  address: '35 Richford Grove, Birmingham B33 0NJ, UK',
  uk: {
    fa: 'شرکت RAFIEI LTD، ثبت‌شده در بریتانیا از جولای ۲۰۲۳',
    en: 'RAFIEI LTD, a UK company incorporated in July 2023',
  },
  uae: {
    fa: 'حضور در امارات برای همکاری‌های منطقه و خلیج فارس',
    en: 'A presence in the UAE for partnerships across the region',
  },
};

export const COMMON = {
  brand: { fa: 'گروه رفیعی', en: 'Rafiei Group' },
  products: { fa: 'محصولات', en: 'Products' },
  story: { fa: 'داستان ما', en: 'Our story' },
  contact: { fa: 'تماس', en: 'Contact' },
  founder: { fa: 'رضا رفیعی', en: 'Reza Rafiei' },
  founderRole: { fa: 'بنیان‌گذار گروه رفیعی', en: 'Founder of Rafiei Group' },
  founderText: {
    fa: 'رضا رفیعی این گروه را ساخت تا مانع‌های جغرافیایی، مالی و فنی را از سر راه کسانی بردارد که می‌خواهند کسب‌وکار خودشان را بسازند.',
    en: 'Reza Rafiei founded the group to remove the geographic, financial and technical barriers that keep people from building a business of their own.',
  },
  copyright: { fa: '© ۱۴۰۵ گروه رفیعی', en: '© 2026 Rafiei Group' },
  realScreen: { fa: 'تصویر از خود محصول', en: 'Shown: the product itself' },
  sample: { fa: 'گفت‌وگوی نمونه', en: 'Sample conversation' },
} satisfies Record<string, Text>;
