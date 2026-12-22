import type { Language } from '@/contexts/LanguageContext';

interface SiteCopy {
  brand: string;
  copyright: string;
  home: {
    title: string;
    intro: string;
    seeProducts: string;
    contact: string;
    familiesTitle: string;
    familiesText: string;
    seeAll: string;
    numbersTitle: string;
    audience: string;
    students: string;
    aiSchool: string;
    products: string;
    founderTitle: string;
    founderText: string;
    founderLink: string;
    closingTitle: string;
    closingText: string;
  };
  products: {
    nav: string;
    title: string;
    intro: string;
    search: string;
    clearSearch: string;
    all: string;
    filterLabel: string;
    results: (count: string) => string;
    isNew: string;
    noneTitle: string;
    noneText: string;
    reset: string;
  };
  spotlight: {
    title: string;
    open: string;
    editor: { headline: string; points: string[]; prompt: string; status: string; clips: string[] };
    direct: { headline: string; points: string[]; comment: string; reply: string; question: string; answer: string };
  };
}

export const SITE_COPY: Record<Language, SiteCopy> = {
  en: {
    brand: 'Rafiei Group',
    copyright: '© 2026 Rafiei Group. All rights reserved.',
    home: {
      title: 'Tools to learn, create and sell without borders',
      intro:
        'Rafiei Group builds its own products, from an academy and a store builder to AI that edits your videos and answers your Instagram messages.',
      seeProducts: 'See all products',
      contact: 'Contact us',
      familiesTitle: 'Start with what you want to do',
      familiesText: 'Every product belongs to one of five families.',
      seeAll: 'All products',
      numbersTitle: 'Who already uses them',
      audience: 'people follow @rezarafeie',
      students: 'students at Rafiei Academy',
      aiSchool: 'learners at the AI School',
      products: 'products in the group',
      founderTitle: 'Built by Reza Rafiei and his team',
      founderText:
        'Reza Rafiei founded the group to remove the geographic, financial and technical barriers that keep people from building a business. The group works from the United Kingdom, with a presence in the UAE.',
      founderLink: 'Read our story',
      closingTitle: 'Not sure which product fits?',
      closingText: 'Tell us what you are building and we will point you to the right one.',
    },
    products: {
      nav: 'Products',
      title: 'All Rafiei products',
      intro: 'Search by name or by what you need, or pick a family.',
      search: 'Search: video, store, Instagram…',
      clearSearch: 'Clear search',
      all: 'All',
      filterLabel: 'Filter by family',
      results: (count) => `${count} products`,
      isNew: 'New',
      noneTitle: 'No product matches that search',
      noneText: 'Try a shorter word, or go back to the full list.',
      reset: 'Show all products',
    },
    spotlight: {
      title: 'New in the group',
      open: 'Open',
      editor: {
        headline: 'Your video editor is a conversation',
        points: ['Reels and Shorts with captions', 'Pauses removed from talking videos', 'Product ads with modern titles'],
        prompt: 'Turn this clip into a 30 second Reel with captions',
        status: 'Editing',
        clips: ['Hook', 'Main clip', 'Captions', 'Music'],
      },
      direct: {
        headline: 'Your Instagram page never sleeps',
        points: ['Replies to comments, messages and stories', 'Answers from your own prices and rules', 'Products and orders inside the chat'],
        comment: 'Price?',
        reply: 'Hi! I sent the price and the order link to your messages.',
        question: 'Do you have it in blue?',
        answer: 'Yes, in stock. Shall I place the order?',
      },
    },
  },
  fa: {
    brand: 'گروه رفیعی',
    copyright: '© ۱۴۰۵ گروه رفیعی. تمامی حقوق محفوظ است.',
    home: {
      title: 'ابزارهای یاد\u00a0گرفتن، ساختن و\u00a0فروختن، بدون مرز',
      intro:
        'گروه رفیعی محصولات خودش را می‌سازد؛ از آکادمی و فروشگاه‌ساز تا هوش مصنوعی‌ای که ویدیوی شما را تدوین می‌کند و جواب دایرکت‌هایتان را می‌دهد.',
      seeProducts: 'دیدن همه محصولات',
      contact: 'تماس با ما',
      familiesTitle: 'از کاری که می‌خواهید بکنید شروع کنید',
      familiesText: 'هر محصول در یکی از این پنج خانواده است.',
      seeAll: 'همه محصولات',
      numbersTitle: 'چه کسانی همراه ما هستند',
      audience: 'دنبال‌کننده ‎@rezarafeie',
      students: 'دانشجوی آکادمی رفیعی',
      aiSchool: 'یادگیرنده مدرسه هوش مصنوعی',
      products: 'محصول در گروه رفیعی',
      founderTitle: 'ساخته رضا رفیعی و تیمش',
      founderText:
        'رضا رفیعی این گروه را ساخت تا مانع‌های جغرافیایی، مالی و فنی را از سر راه کسانی بردارد که می‌خواهند کسب‌وکار خودشان را بسازند. گروه در بریتانیا ثبت شده و در امارات هم فعالیت دارد.',
      founderLink: 'داستان ما را بخوانید',
      closingTitle: 'نمی‌دانید کدام محصول به کارتان می‌آید؟',
      closingText: 'بگویید چه چیزی می‌سازید تا محصول مناسب را معرفی کنیم.',
    },
    products: {
      nav: 'محصولات',
      title: 'همه محصولات رفیعی',
      intro: 'با نام محصول یا کاری که لازم دارید جست‌وجو کنید، یا یک خانواده را انتخاب کنید.',
      search: 'جست‌وجو: ویدیو، فروشگاه، اینستاگرام…',
      clearSearch: 'پاک کردن جست‌وجو',
      all: 'همه',
      filterLabel: 'فیلتر بر اساس خانواده',
      results: (count) => `${count} محصول`,
      isNew: 'جدید',
      noneTitle: 'محصولی با این جست‌وجو پیدا نشد',
      noneText: 'کلمه کوتاه‌تری امتحان کنید یا به فهرست کامل برگردید.',
      reset: 'نمایش همه محصولات',
    },
    spotlight: {
      title: 'تازه‌های گروه رفیعی',
      open: 'ورود به',
      editor: {
        headline: 'تدوین ویدیو، فقط با گفت‌وگو',
        points: ['ریلز و شورتز با زیرنویس خودکار', 'حذف مکث‌ها از ویدیوهای صحبت', 'تیزر محصول با تیترهای مدرن'],
        prompt: 'این کلیپ را به یک ریلز ۳۰ ثانیه‌ای با زیرنویس تبدیل کن',
        status: 'در حال تدوین',
        clips: ['شروع', 'کلیپ اصلی', 'زیرنویس', 'موسیقی'],
      },
      direct: {
        headline: 'پیجت هیچ‌وقت نمی‌خوابد',
        points: ['جواب خودکار به کامنت، دایرکت و استوری', 'پاسخ بر اساس قیمت‌ها و شرایط خودتان', 'نمایش محصول و ثبت سفارش داخل دایرکت'],
        comment: 'قیمت؟',
        reply: 'سلام! قیمت و لینک خرید را دایرکت کردم.',
        question: 'رنگ آبی هم دارید؟',
        answer: 'بله، موجود است. سفارش را ثبت کنم؟',
      },
    },
  },
  ar: {
    brand: 'مجموعة رفيعي',
    copyright: '© 2026 مجموعة رفيعي. جميع الحقوق محفوظة.',
    home: {
      title: 'أدوات للتعلّم والإبداع والبيع بلا حدود',
      intro:
        'تبني مجموعة رفيعي منتجاتها بنفسها، من الأكاديمية ومنشئ المتاجر إلى ذكاء اصطناعي يحرّر مقاطع الفيديو ويرد على رسائل إنستغرام.',
      seeProducts: 'عرض جميع المنتجات',
      contact: 'تواصل معنا',
      familiesTitle: 'ابدأ بما تريد إنجازه',
      familiesText: 'ينتمي كل منتج إلى واحدة من خمس عائلات.',
      seeAll: 'جميع المنتجات',
      numbersTitle: 'من يستخدم منتجاتنا',
      audience: 'متابع لحساب ‎@rezarafeie',
      students: 'طالب في أكاديمية رفيعي',
      aiSchool: 'متعلّم في مدرسة الذكاء الاصطناعي',
      products: 'منتجًا في المجموعة',
      founderTitle: 'من بناء رضا رفيعي وفريقه',
      founderText:
        'أسس رضا رفيعي المجموعة لإزالة الحواجز الجغرافية والمالية والتقنية أمام من يريد بناء عمله الخاص. المجموعة مسجلة في المملكة المتحدة ولها حضور في الإمارات.',
      founderLink: 'اقرأ قصتنا',
      closingTitle: 'لا تعرف أي منتج يناسبك؟',
      closingText: 'أخبرنا بما تبنيه وسنرشدك إلى المنتج المناسب.',
    },
    products: {
      nav: 'المنتجات',
      title: 'جميع منتجات رفيعي',
      intro: 'ابحث بالاسم أو بما تحتاجه، أو اختر عائلة.',
      search: 'ابحث: فيديو، متجر، إنستغرام…',
      clearSearch: 'مسح البحث',
      all: 'الكل',
      filterLabel: 'التصفية حسب العائلة',
      results: (count) => `عدد المنتجات: ${count}`,
      isNew: 'جديد',
      noneTitle: 'لا يوجد منتج يطابق هذا البحث',
      noneText: 'جرّب كلمة أقصر أو عد إلى القائمة الكاملة.',
      reset: 'عرض جميع المنتجات',
    },
    spotlight: {
      title: 'الجديد في المجموعة',
      open: 'افتح',
      editor: {
        headline: 'محرر الفيديو أصبح محادثة',
        points: ['ريلز وشورتس مع ترجمة تلقائية', 'حذف فترات الصمت من مقاطع الحديث', 'إعلانات منتجات بعناوين حديثة'],
        prompt: 'حوّل هذا المقطع إلى ريلز مدته ٣٠ ثانية مع ترجمة',
        status: 'جارٍ التحرير',
        clips: ['البداية', 'المقطع الرئيسي', 'الترجمة', 'الموسيقى'],
      },
      direct: {
        headline: 'صفحتك لا تنام أبدًا',
        points: ['رد تلقائي على التعليقات والرسائل والقصص', 'إجابات من أسعارك وشروطك', 'عرض المنتجات والطلب داخل المحادثة'],
        comment: 'السعر؟',
        reply: 'أهلًا! أرسلت لك السعر ورابط الطلب في الرسائل.',
        question: 'هل يتوفر باللون الأزرق؟',
        answer: 'نعم، متوفر. هل أسجل الطلب؟',
      },
    },
  },
  tr: {
    brand: 'Rafiei Group',
    copyright: '© 2026 Rafiei Group. Tüm hakları saklıdır.',
    home: {
      title: 'Sınır tanımadan öğrenmek, üretmek ve satmak için araçlar',
      intro:
        'Rafiei Group kendi ürünlerini geliştirir: akademiden mağaza oluşturucuya, videolarınızı düzenleyen ve Instagram mesajlarınızı yanıtlayan yapay zekâya kadar.',
      seeProducts: 'Tüm ürünleri gör',
      contact: 'Bize ulaşın',
      familiesTitle: 'Yapmak istediğiniz işten başlayın',
      familiesText: 'Her ürün beş aileden birine aittir.',
      seeAll: 'Tüm ürünler',
      numbersTitle: 'Ürünlerimizi kimler kullanıyor',
      audience: '@rezarafeie takipçisi',
      students: 'Rafiei Akademi öğrencisi',
      aiSchool: 'Yapay Zekâ Okulu öğrencisi',
      products: 'grup ürünü',
      founderTitle: 'Reza Rafiei ve ekibinin eseri',
      founderText:
        'Reza Rafiei, kendi işini kurmak isteyenlerin önündeki coğrafi, finansal ve teknik engelleri kaldırmak için grubu kurdu. Grup Birleşik Krallık’ta kayıtlı ve BAE’de de faaliyet gösteriyor.',
      founderLink: 'Hikâyemizi okuyun',
      closingTitle: 'Hangi ürünün uygun olduğundan emin değil misiniz?',
      closingText: 'Ne yaptığınızı anlatın, doğru ürünü önerelim.',
    },
    products: {
      nav: 'Ürünler',
      title: 'Tüm Rafiei ürünleri',
      intro: 'Adıyla veya ihtiyacınızla arayın ya da bir aile seçin.',
      search: 'Ara: video, mağaza, Instagram…',
      clearSearch: 'Aramayı temizle',
      all: 'Tümü',
      filterLabel: 'Aileye göre filtrele',
      results: (count) => `${count} ürün`,
      isNew: 'Yeni',
      noneTitle: 'Bu aramayla eşleşen ürün yok',
      noneText: 'Daha kısa bir kelime deneyin veya tam listeye dönün.',
      reset: 'Tüm ürünleri göster',
    },
    spotlight: {
      title: 'Grubun yenileri',
      open: 'Aç:',
      editor: {
        headline: 'Video editörünüz artık bir sohbet',
        points: ['Otomatik altyazılı Reels ve Shorts', 'Konuşma videolarında duraklamaları silme', 'Modern başlıklı ürün reklamları'],
        prompt: 'Bu klibi altyazılı 30 saniyelik bir Reels yap',
        status: 'Düzenleniyor',
        clips: ['Giriş', 'Ana klip', 'Altyazı', 'Müzik'],
      },
      direct: {
        headline: 'Instagram sayfanız hiç uyumaz',
        points: ['Yorum, mesaj ve hikâyelere otomatik yanıt', 'Kendi fiyat ve kurallarınıza göre cevap', 'Sohbetin içinde ürün ve sipariş'],
        comment: 'Fiyatı ne kadar?',
        reply: 'Merhaba! Fiyatı ve sipariş bağlantısını mesajla gönderdim.',
        question: 'Mavisi var mı?',
        answer: 'Evet, stokta. Siparişi oluşturayım mı?',
      },
    },
  },
};
