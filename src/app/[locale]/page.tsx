import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BarChart3, Boxes, Check, ChevronDown,
  Globe2, Headset, Layers3, PackageCheck, ShieldCheck, ShoppingBag,
  Sparkles, Store, Truck, WalletCards, Zap
} from 'lucide-react';
import Logo from '@/components/Logo';

const copy = {
  en: {
    navFeatures: 'Features', navHow: 'How it works', navFaq: 'FAQ', navPricing: 'Pricing', navCta: 'Get started',
    eyebrow: 'THE COMMERCE PLATFORM BUILT FOR WHAT’S NEXT',
    title: 'Your next big idea deserves', titleAccent: 'a bigger storefront.',
    subtitle: 'Create a beautiful online store, bring your operations together, and give every customer a smoother way to shop — all in one place.',
    primary: 'Explore the platform', secondary: 'See how it works',
    previewLabel: 'YOUR STORE AT A GLANCE', live: 'Store preview',
    revenue: 'Total sales', orders: 'Orders', visitors: 'Store visits', conversion: 'Conversion rate',
    chartTitle: 'Sales overview', chartRange: 'Last 7 days', trend: 'Compared with previous period',
    trustTitle: 'A simpler way to run your online business',
    featuresEyebrow: 'ONE CONNECTED WORKSPACE', featuresTitle: 'Everything you need to move commerce forward.',
    featuresSub: 'Spend less time switching between tools and more time building a store customers love.',
    featureItems: [
      ['Your online storefront', 'Create a polished shopping experience that puts your products and brand in the spotlight.'],
      ['Product & inventory', 'Keep product information, pricing, and stock organized in one workspace.'],
      ['Orders in one place', 'Follow each order from checkout through fulfillment with a clearer workflow.'],
      ['Business insights', 'Understand store activity and sales trends with useful, easy-to-read insights.'],
      ['Reach more customers', 'Prepare your business to serve customers across markets and languages.'],
      ['A platform that scales', 'Build on a flexible foundation designed to grow alongside your business.']
    ],
    howEyebrow: 'A CLEARER WAY TO GET STARTED', howTitle: 'From idea to online store in three steps.',
    steps: [
      ['Set up your store', 'Bring your brand to life with your store name, look, and essential details.'],
      ['Add your products', 'Organize your catalog, product information, prices, and availability.'],
      ['Launch and grow', 'Share your storefront, manage incoming orders, and learn from your results.']
    ],
    controlEyebrow: 'LESS COMPLEXITY. MORE CONTROL.', controlTitle: 'Keep the moving parts of your business connected.',
    controlText: 'Your storefront is only one part of the picture. SelyaCart brings the everyday work of running an online store into a more organized experience, so you can focus on the next step.',
    controlPoints: ['A consistent place to manage store essentials', 'A clearer view of products and orders', 'A foundation ready for your next stage'],
    controlCard: 'Your business, in one view', controlCaption: 'A workspace designed to make the day-to-day feel simpler.',
    faqEyebrow: 'GOOD TO KNOW', faqTitle: 'A few things you might be wondering.',
    faqs: [
      ['What is SelyaCart?', 'SelyaCart is an online commerce platform concept designed to help businesses create and manage their online stores from one place.'],
      ['Do I need technical experience?', 'The experience is being designed to make store setup and everyday management approachable, without requiring you to build a website from scratch.'],
      ['Can I manage products and orders?', 'Product and order management are core parts of the SelyaCart experience. The exact tools available will depend on the product release.'],
      ['Which languages are supported?', 'This landing page is available in English, Persian, Arabic, and Kurdish. Storefront language capabilities will be announced as the platform develops.'],
      ['What does the Free plan include?', 'The current pricing proposal includes a storefront, order intake, up to 10 products, and a 2% SelyaCart fee on eligible orders.'],
      ['Are payment processing fees included?', 'No. Fees charged by payment providers, such as Stripe or PayPal, are separate from the SelyaCart transaction fee.']
    ],
    ctaEyebrow: 'READY WHEN YOU ARE', ctaTitle: 'Make room for your next chapter in commerce.',
    ctaText: 'Build your store around the way you want to do business.', ctaButton: 'Explore SelyaCart',
    footerLine: 'A clearer way to build and manage your online store.',
    footerProduct: 'Product', footerCompany: 'SelyaCart', footerTop: 'Back to top',
    copyright: 'All rights reserved.', note: 'Illustrative dashboard preview'
  },
  fa: {
    navFeatures: 'امکانات', navHow: 'نحوه کار', navFaq: 'سؤالات', navPricing: 'قیمت‌ها', navCta: 'شروع کنید',
    eyebrow: 'پلتفرم تجارت آنلاین برای قدم بعدی کسب‌وکار شما',
    title: 'ایده بزرگ بعدی شما،', titleAccent: 'فروشگاهی بزرگ‌تر می‌خواهد.',
    subtitle: 'فروشگاهی زیبا بسازید، مدیریت کسب‌وکارتان را یکپارچه کنید و تجربه خرید روان‌تری برای مشتریان فراهم کنید؛ همه در یک پلتفرم.',
    primary: 'آشنایی با امکانات', secondary: 'نحوه کار را ببینید',
    previewLabel: 'نمای کلی فروشگاه شما', live: 'پیش‌نمایش فروشگاه',
    revenue: 'مجموع فروش', orders: 'سفارش‌ها', visitors: 'بازدید فروشگاه', conversion: 'نرخ تبدیل',
    chartTitle: 'نمای کلی فروش', chartRange: '۷ روز گذشته', trend: 'مقایسه با دوره قبل',
    trustTitle: 'راهی ساده‌تر برای مدیریت کسب‌وکار آنلاین',
    featuresEyebrow: 'فضای کاری یکپارچه', featuresTitle: 'همه ابزارهایی که برای پیشرفت فروش آنلاین نیاز دارید.',
    featuresSub: 'زمان کمتری صرف جابه‌جایی بین ابزارها کنید و بیشتر روی ساخت فروشگاهی دوست‌داشتنی تمرکز کنید.',
    featureItems: [
      ['فروشگاه آنلاین شما', 'تجربه خریدی حرفه‌ای بسازید تا محصولات و برندتان بهتر دیده شوند.'],
      ['محصولات و موجودی', 'اطلاعات محصولات، تنوع، قیمت و موجودی را در یک فضای کاری مدیریت کنید.'],
      ['مدیریت سفارش‌ها', 'هر سفارش را از ثبت خرید تا آماده‌سازی و ارسال، منظم پیگیری کنید.'],
      ['بینش کسب‌وکار', 'فعالیت فروشگاه و روند فروش را با گزارش‌های کاربردی بهتر بشناسید.'],
      ['دسترسی به مشتریان بیشتر', 'کسب‌وکارتان را برای فعالیت در بازارها و زبان‌های مختلف آماده کنید.'],
      ['پلتفرمی همراه با رشد', 'روی زیرساختی منعطف بنا کنید که هم‌پای کسب‌وکارتان رشد کند.']
    ],
    howEyebrow: 'شروعی روشن و ساده', howTitle: 'از ایده تا فروشگاه آنلاین در سه قدم.',
    steps: [
      ['فروشگاهتان را بسازید', 'نام، هویت بصری و اطلاعات اصلی فروشگاهتان را وارد کنید.'],
      ['محصولات را اضافه کنید', 'کاتالوگ، مشخصات محصولات، قیمت‌ها و وضعیت موجودی را مرتب کنید.'],
      ['راه‌اندازی کنید و رشد دهید', 'فروشگاهتان را معرفی کنید، سفارش‌ها را مدیریت کنید و نتایج را بسنجید.']
    ],
    controlEyebrow: 'پیچیدگی کمتر، کنترل بیشتر', controlTitle: 'بخش‌های مختلف کسب‌وکارتان را به هم متصل نگه دارید.',
    controlText: 'فروشگاه آنلاین فقط بخشی از ماجراست. سلیاکارت کارهای روزمره مدیریت فروشگاه را در تجربه‌ای منظم‌تر کنار هم قرار می‌دهد تا روی قدم بعدی تمرکز کنید.',
    controlPoints: ['مدیریت متمرکز امور اصلی فروشگاه', 'دید روشن‌تر نسبت به محصولات و سفارش‌ها', 'زیرساختی آماده برای مرحله بعدی رشد'],
    controlCard: 'کسب‌وکار شما، در یک نگاه', controlCaption: 'فضای کاری برای ساده‌تر شدن کارهای روزمره.',
    faqEyebrow: 'خوب است بدانید', faqTitle: 'چند پرسش رایج.',
    faqs: [
      ['سلیاکارت چیست؟', 'سلیاکارت یک پلتفرم تجارت آنلاین است که با هدف کمک به کسب‌وکارها برای ساخت و مدیریت فروشگاه اینترنتی از یک مکان طراحی می‌شود.'],
      ['آیا به دانش فنی نیاز دارم؟', 'تجربه کاربری با هدف ساده‌تر کردن راه‌اندازی و مدیریت روزمره طراحی می‌شود؛ بدون اینکه لازم باشد وب‌سایت را از ابتدا کدنویسی کنید.'],
      ['آیا می‌توانم محصولات و سفارش‌ها را مدیریت کنم؟', 'مدیریت محصولات و سفارش‌ها از بخش‌های اصلی تجربه سلیاکارت هستند. ابزارهای دقیق با انتشار محصول مشخص خواهند شد.'],
      ['چه زبان‌هایی پشتیبانی می‌شوند؟', 'این صفحه به زبان‌های انگلیسی، فارسی، عربی و کردی در دسترس است. قابلیت‌های زبانی فروشگاه‌ها هم‌زمان با توسعه پلتفرم اعلام می‌شوند.'],
      ['پلن رایگان چه امکاناتی دارد؟', 'طبق پیشنهاد فعلی قیمت‌گذاری، پلن رایگان شامل فروشگاه آنلاین، دریافت سفارش، حداکثر ۱۰ محصول و ۲٪ کارمزد سلیاکارت برای سفارش‌های مشمول است.'],
      ['آیا کارمزد درگاه پرداخت هم شامل این مبلغ است؟', 'خیر. هزینه‌ای که شرکت ارائه‌دهنده درگاه پرداخت، مانند Stripe یا PayPal، دریافت می‌کند جدا از کارمزد سلیاکارت است.']
    ],
    ctaEyebrow: 'هر زمان آماده بودید', ctaTitle: 'برای فصل تازه‌ای از تجارت آنلاین آماده شوید.',
    ctaText: 'فروشگاهتان را متناسب با شیوه کسب‌وکارتان بسازید.', ctaButton: 'آشنایی با سلیاکارت',
    footerLine: 'راهی روشن‌تر برای ساخت و مدیریت فروشگاه آنلاین.',
    footerProduct: 'محصول', footerCompany: 'سلیاکارت', footerTop: 'بازگشت به بالا',
    copyright: 'تمامی حقوق محفوظ است.', note: 'پیش‌نمایش نمایشی داشبورد'
  },
  ar: {
    navFeatures: 'المزايا', navHow: 'كيف يعمل', navFaq: 'الأسئلة', navPricing: 'الأسعار', navCta: 'ابدأ الآن',
    eyebrow: 'منصة تجارة إلكترونية لخطوتك القادمة',
    title: 'فكرتك الكبيرة تستحق', titleAccent: 'متجراً أكبر.',
    subtitle: 'أنشئ متجراً إلكترونياً جميلاً، واجمع أعمالك في مساحة واحدة، وامنح عملاءك تجربة تسوق أكثر سهولة.',
    primary: 'اكتشف المنصة', secondary: 'كيف تعمل',
    previewLabel: 'نظرة عامة على متجرك', live: 'معاينة المتجر',
    revenue: 'إجمالي المبيعات', orders: 'الطلبات', visitors: 'زيارات المتجر', conversion: 'معدل التحويل',
    chartTitle: 'نظرة عامة على المبيعات', chartRange: 'آخر ٧ أيام', trend: 'مقارنة بالفترة السابقة',
    trustTitle: 'طريقة أبسط لإدارة أعمالك عبر الإنترنت',
    featuresEyebrow: 'مساحة عمل متكاملة', featuresTitle: 'كل ما تحتاجه لدفع تجارتك إلى الأمام.',
    featuresSub: 'اقضِ وقتاً أقل في التنقل بين الأدوات ووقتاً أكثر في بناء متجر يحبه عملاؤك.',
    featureItems: [
      ['متجرك الإلكتروني', 'أنشئ تجربة تسوق أنيقة تبرز منتجاتك وهويتك التجارية.'],
      ['المنتجات والمخزون', 'نظّم تفاصيل المنتجات والخيارات والأسعار والمخزون في مكان واحد.'],
      ['إدارة الطلبات', 'تابع كل طلب من إتمام الشراء وحتى التجهيز والتسليم.'],
      ['رؤى الأعمال', 'افهم نشاط متجرك واتجاهات المبيعات من خلال معلومات واضحة.'],
      ['الوصول إلى عملاء أكثر', 'جهّز أعمالك لخدمة العملاء في أسواق ولغات متعددة.'],
      ['منصة تنمو معك', 'ابدأ على أساس مرن يتطور مع نمو أعمالك.']
    ],
    howEyebrow: 'بداية أكثر وضوحاً', howTitle: 'من الفكرة إلى المتجر في ثلاث خطوات.',
    steps: [
      ['جهّز متجرك', 'أضف اسم علامتك ومظهر المتجر والتفاصيل الأساسية.'],
      ['أضف منتجاتك', 'نظّم الكتالوج ومعلومات المنتجات والأسعار والتوفر.'],
      ['أطلق متجرك وانمُ', 'شارك متجرك وأدر الطلبات وتعرّف على نتائجك.']
    ],
    controlEyebrow: 'تعقيد أقل. تحكم أكبر.', controlTitle: 'اجعل أجزاء أعمالك مترابطة.',
    controlText: 'متجرك هو جزء واحد من الصورة. يجمع SelyaCart الأعمال اليومية لإدارة المتجر في تجربة أكثر تنظيماً، لتتمكن من التركيز على خطوتك التالية.',
    controlPoints: ['مكان موحد لإدارة أساسيات المتجر', 'رؤية أوضح للمنتجات والطلبات', 'أساس جاهز لمرحلة نموك التالية'],
    controlCard: 'أعمالك في نظرة واحدة', controlCaption: 'مساحة عمل تجعل المهام اليومية أبسط.',
    faqEyebrow: 'معلومات مفيدة', faqTitle: 'إجابات عن بعض الأسئلة الشائعة.',
    faqs: [
      ['ما هو SelyaCart؟', 'SelyaCart منصة تجارة إلكترونية قيد التطوير، تهدف إلى مساعدة الأعمال على إنشاء متاجرها وإدارتها من مكان واحد.'],
      ['هل أحتاج إلى خبرة تقنية؟', 'يُصمم SelyaCart لتسهيل إعداد المتجر وإدارته يومياً دون الحاجة إلى بناء موقع من الصفر.'],
      ['هل يمكنني إدارة المنتجات والطلبات؟', 'تُعد إدارة المنتجات والطلبات من الأجزاء الأساسية في تجربة SelyaCart، وستتحدد الأدوات المتاحة مع إصدار المنصة.'],
      ['ما اللغات المدعومة؟', 'هذه الصفحة متاحة بالإنجليزية والفارسية والعربية والكردية. وسيتم الإعلان عن لغات المتاجر مع تطور المنصة.'],
      ['ماذا تتضمن الخطة المجانية؟', 'يتضمن مقترح الأسعار الحالي متجراً إلكترونياً واستقبال الطلبات وما يصل إلى 10 منتجات ورسماً بنسبة 2% على الطلبات المؤهلة.'],
      ['هل تشمل الرسوم تكاليف معالجة الدفع؟', 'لا. رسوم مزودي الدفع مثل Stripe أو PayPal منفصلة عن رسوم معاملات SelyaCart.']
    ],
    ctaEyebrow: 'عندما تكون مستعداً', ctaTitle: 'افتح فصلاً جديداً في تجارتك الإلكترونية.',
    ctaText: 'أنشئ متجرك بالطريقة التي تناسب أعمالك.', ctaButton: 'اكتشف SelyaCart',
    footerLine: 'طريقة أوضح لإنشاء متجرك الإلكتروني وإدارته.',
    footerProduct: 'المنتج', footerCompany: 'SelyaCart', footerTop: 'العودة للأعلى',
    copyright: 'جميع الحقوق محفوظة.', note: 'معاينة توضيحية للوحة التحكم'
  },
  ku: {
    navFeatures: 'تایبەتمەندییەکان', navHow: 'چۆن کار دەکات', navFaq: 'پرسیارەکان', navPricing: 'نرخەکان', navCta: 'دەست پێبکە',
    eyebrow: 'پلاتفۆرمی بازرگانی ئۆنلاین بۆ هەنگاوی داهاتووت',
    title: 'بیرۆکە گەورەکەت شایەنی', titleAccent: 'فرۆشگایەکی گەورەترە.',
    subtitle: 'فرۆشگایەکی جوان دروست بکە، کارەکانت لە یەک شوێن کۆبکەرەوە و ئەزموونێکی ئاسانتر بۆ کڕیارەکانت دابین بکە.',
    primary: 'تایبەتمەندییەکان ببینە', secondary: 'چۆنیەتی کارکردن',
    previewLabel: 'پوختەی فرۆشگاکەت', live: 'پێشبینینی فرۆشگا',
    revenue: 'کۆی فرۆشتن', orders: 'داواکارییەکان', visitors: 'سەردانی فرۆشگا', conversion: 'ڕێژەی گۆڕان',
    chartTitle: 'پوختەی فرۆشتن', chartRange: '٧ ڕۆژی ڕابردوو', trend: 'بەراورد بە ماوەی پێشوو',
    trustTitle: 'ڕێگایەکی ئاسانتر بۆ بەڕێوەبردنی کاروباری ئۆنلاین',
    featuresEyebrow: 'شوێنی کاری یەکگرتوو', featuresTitle: 'هەموو ئەو ئامرازانەی بۆ پێشخستنی بازرگانیت پێویستن.',
    featuresSub: 'کاتێکی کەمتر بە گۆڕینی ئامرازەکان بەسەر ببە و زیاتر سەرنج بدە بە دروستکردنی فرۆشگایەک کە کڕیارەکانت خۆشیان بوێت.',
    featureItems: [
      ['فرۆشگای ئۆنلاین', 'ئەزموونێکی کڕینی جوان دروست بکە کە بەرهەم و براندەکەت پیشان بدات.'],
      ['بەرهەم و کۆگا', 'زانیاری بەرهەم، جۆرەکان، نرخ و بڕی کۆگا لە یەک شوێن ڕێکبخە.'],
      ['بەڕێوەبردنی داواکاری', 'هەر داواکارییەک لە کڕینەوە تا ئامادەکردن و گەیاندن بەدواداچوون بکە.'],
      ['زانیاری کاروبار', 'چالاکی فرۆشگا و ئاراستەی فرۆشتن بە ڕوونی تێبگە.'],
      ['گەیشتن بە کڕیاری زیاتر', 'کاروبارەکەت بۆ خزمەتکردنی بازاڕ و زمانە جیاوازەکان ئامادە بکە.'],
      ['پلاتفۆرمێک کە لەگەڵت گەشە دەکات', 'لەسەر بناغەیەکی نەرم و گونجاو کاروبارەکەت گەشە پێبدە.']
    ],
    howEyebrow: 'دەستپێکێکی ڕوونتر', howTitle: 'لە بیرۆکەوە بۆ فرۆشگای ئۆنلاین بە سێ هەنگاو.',
    steps: [
      ['فرۆشگاکەت ئامادە بکە', 'ناو، ناسنامەی براند و زانیارییە سەرەتاییەکان دابنێ.'],
      ['بەرهەمەکان زیاد بکە', 'کاتەلۆگ، زانیاری بەرهەم، نرخ و بەردەستبوون ڕێکبخە.'],
      ['دەست پێبکە و گەشە بکە', 'فرۆشگاکەت بڵاو بکەرەوە، داواکارییەکان بەڕێوەببە و ئەنجامەکان ببینە.']
    ],
    controlEyebrow: 'ئاڵۆزی کەمتر، کۆنترۆڵی زیاتر', controlTitle: 'بەشەکانی کاروبارەکەت پێکەوە ببەستە.',
    controlText: 'فرۆشگاکەت تەنها بەشێکە لە کاروبارەکەت. سلیاکارت کارە ڕۆژانەکانی بەڕێوەبردنی فرۆشگا لە ئەزموونێکی ڕێکخراوتر کۆدەکاتەوە، بۆ ئەوەی سەرنجت لەسەر هەنگاوی داهاتوو بێت.',
    controlPoints: ['شوێنێکی یەکگرتوو بۆ بەڕێوەبردنی بنەماکان', 'تێگەیشتنێکی ڕوونتر لە بەرهەم و داواکارییەکان', 'بناغەیەک ئامادە بۆ قۆناغی داهاتووی گەشە'],
    controlCard: 'کاروبارەکەت لە یەک نیگادا', controlCaption: 'شوێنی کار بۆ ئاسانکردنی کارە ڕۆژانەکان.',
    faqEyebrow: 'زانیاری گرنگ', faqTitle: 'وەڵامی چەند پرسیارێکی باو.',
    faqs: [
      ['سلیاکارت چییە؟', 'سلیاکارت پلاتفۆرمێکی بازرگانی ئۆنلاینە کە بۆ یارمەتیدانی کاروبارەکان لە دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین لە یەک شوێن دیزاین دەکرێت.'],
      ['ئایا شارەزایی تەکنیکی پێویستە؟', 'ئەزموونەکە بۆ ئاسانکردنی دامەزراندن و بەڕێوەبردنی ڕۆژانە دادەڕێژرێت، بەبێ ئەوەی پێویستت بە دروستکردنی ماڵپەڕ لە سفرەوە هەبێت.'],
      ['دەتوانم بەرهەم و داواکاری بەڕێوەببەم؟', 'بەڕێوەبردنی بەرهەم و داواکاری بەشێکی سەرەکی ئەزموونی سلیاکارتن. ئامرازە وردەکان لەگەڵ بڵاوکردنەوەی پلاتفۆرم دیاری دەکرێن.'],
      ['کام زمانەکان پشتگیری دەکرێن؟', 'ئەم پەڕەیە بە ئینگلیزی، فارسی، عەرەبی و کوردی بەردەستە. تواناکانی زمان بۆ فرۆشگاکان لەگەڵ گەشەی پلاتفۆرم ڕادەگەیەنرێن.'],
      ['پلانی بەخۆڕایی چی لەخۆدەگرێت؟', 'بەپێی پێشنیاری ئێستای نرخدانان، پلانی بەخۆڕایی فرۆشگای ئۆنلاین، وەرگرتنی داواکاری، تا ١٠ بەرهەم و ٢٪ کرێی SelyaCart بۆ داواکارییە شایستەکان لەخۆدەگرێت.'],
      ['ئایا کرێی پرۆسێسکردنی پارەدان لەخۆدەگرێت؟', 'نەخێر. کرێی دابینکەرانی پارەدان وەک Stripe یان PayPal جیاوازە لە کرێی مامەڵەی SelyaCart.']
    ],
    ctaEyebrow: 'کاتێک ئامادە بیت', ctaTitle: 'بۆ قۆناغێکی نوێی بازرگانی ئۆنلاین ئامادە بە.',
    ctaText: 'فرۆشگاکەت بە شێوەیەک دروست بکە کە لەگەڵ کاروبارەکەت بگونجێت.', ctaButton: 'سلیاکارت بناسە',
    footerLine: 'ڕێگایەکی ڕوونتر بۆ دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین.',
    footerProduct: 'بەرهەم', footerCompany: 'سلیاکارت', footerTop: 'گەڕانەوە بۆ سەرەوە',
    copyright: 'هەموو مافەکان پارێزراون.', note: 'پێشبینینی نموونەیی داشبۆرد'
  }
} as const;

type Locale = keyof typeof copy;

const featureIcons = [Store, Boxes, PackageCheck, BarChart3, Globe2, ShieldCheck];
const stepIcons = [Store, PackageCheck, Zap];

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale in copy ? rawLocale : 'en') as Locale;
  const t = copy[locale];
  const isRtl = ['fa', 'ar', 'ku'].includes(locale);

  return (
    <main className={isRtl ? 'site rtl' : 'site'} id="top">
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <Link className="brand" href={`/${locale}`} aria-label="SelyaCart home"><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link>
          <div className="nav-links">
            <a href="#features">{t.navFeatures}</a>
            <a href="#how-it-works">{t.navHow}</a>
            <a href="#faq">{t.navFaq}</a>
            <Link href={`/${locale}/pricing`}>{t.navPricing}</Link>
          </div>
          <div className="nav-actions">
            <div className="language-switch" aria-label="Choose language">
              {(['en', 'fa', 'ar', 'ku'] as const).map((l) => <Link key={l} href={`/${l}`} aria-current={locale === l ? 'page' : undefined}>{l.toUpperCase()}</Link>)}
            </div>
            <a className="button button-small" href="#get-started">{t.navCta}<ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</div>
          <h1>{t.title} <span>{t.titleAccent}</span></h1>
          <p className="hero-subtitle">{t.subtitle}</p>
          <div className="hero-actions">
            <a className="button" href="#features">{t.primary}<ArrowUpRight size={17} /></a>
            <a className="text-link" href="#how-it-works">{t.secondary}<ArrowRight size={16} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={16} /> {t.trustTitle}</div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="dashboard">
            <div className="dashboard-head">
              <div className="dashboard-brand"><Logo /><span><b>SelyaCart</b><small>{t.previewLabel}</small></span></div>
              <span className="live-pill"><i />{t.live}</span>
            </div>
            <div className="dashboard-welcome"><div><span className="dashboard-kicker">OVERVIEW</span><h2>{t.chartTitle}</h2></div><span className="range-pill">{t.chartRange}<ChevronDown size={13} /></span></div>
            <div className="dashboard-stats">
              <article><span>{t.revenue}</span><strong>$24,580</strong><small className="positive">↗ 12.8%</small></article>
              <article><span>{t.orders}</span><strong>1,284</strong><small className="positive">↗ 8.2%</small></article>
            </div>
            <div className="chart-card">
              <div className="chart-label"><span>{t.visitors}</span><b>8,492</b></div>
              <div className="chart-area" aria-label="Illustrative rising sales chart">
                <div className="chart-grid"><i /><i /><i /></div>
                <svg viewBox="0 0 440 118" role="img" aria-label="Illustrative sales trend"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2F80ED" stopOpacity=".22" /><stop offset="100%" stopColor="#2F80ED" stopOpacity="0" /></linearGradient></defs><path d="M0 94 C28 90 35 70 66 78 S105 88 132 58 S172 68 198 52 S237 67 264 39 S303 51 330 29 S373 42 396 16 S425 22 440 5 L440 118 L0 118Z" fill="url(#chartFill)" /><path d="M0 94 C28 90 35 70 66 78 S105 88 132 58 S172 68 198 52 S237 67 264 39 S303 51 330 29 S373 42 396 16 S425 22 440 5" fill="none" stroke="#2878E8" strokeWidth="3" strokeLinecap="round" /></svg>
              </div>
              <div className="chart-foot"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
            </div>
            <div className="dashboard-bottom"><span><span className="status-dot" />{t.conversion}</span><b>3.8%</b><span className="positive">↗ 0.6%</span></div>
          </div>
          <div className="floating-card floating-orders"><span className="float-icon"><ShoppingBag size={17} /></span><span><b>+28%</b><small>{t.orders}</small></span></div>
          <div className="floating-card floating-secure"><span className="float-icon green"><Check size={17} /></span><span><b>All in sync</b><small>Store workspace</small></span></div>
          <span className="preview-disclaimer">{t.note}</span>
        </div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><Sparkles size={18} /><p>{t.trustTitle}</p><span className="trust-line" /><span className="trust-mini"><Layers3 size={16} /> One connected workspace</span></div></section>

      <section className="section container" id="features">
        <div className="section-heading"><span className="section-eyebrow">{t.featuresEyebrow}</span><h2>{t.featuresTitle}</h2><p>{t.featuresSub}</p></div>
        <div className="feature-grid">{t.featureItems.map(([title, desc], index) => { const Icon = featureIcons[index]; return <article className="feature-card" key={title}><span className="feature-icon"><Icon size={21} /></span><h3>{title}</h3><p>{desc}</p><span className="card-index">0{index + 1}</span></article>; })}</div>
        <div className="feature-grid" aria-label="Explore detailed features">
          {([
            ['inventory-management', locale === 'fa' ? 'مدیریت موجودی' : locale === 'ar' ? 'إدارة المخزون' : locale === 'ku' ? 'بەڕێوەبردنی کۆگا' : 'Inventory management'],
            ['order-management', locale === 'fa' ? 'مدیریت سفارش‌ها' : locale === 'ar' ? 'إدارة الطلبات' : locale === 'ku' ? 'بەڕێوەبردنی داواکارییەکان' : 'Order management'],
            ['product-management', locale === 'fa' ? 'مدیریت محصولات' : locale === 'ar' ? 'إدارة المنتجات' : locale === 'ku' ? 'بەڕێوەبردنی بەرهەمەکان' : 'Product management'],
            ['online-payments', locale === 'fa' ? 'پرداخت آنلاین' : locale === 'ar' ? 'المدفوعات عبر الإنترنت' : locale === 'ku' ? 'پارەدانی ئۆنلاین' : 'Online payments'],
          ] as const).map(([slug, label]) => (
            <Link className="feature-card" key={slug} href={`/${locale}/features/${slug}`}>
              <h3>{label}</h3>
              <span className="text-link">{locale === 'fa' ? 'اطلاعات بیشتر' : locale === 'ar' ? 'اعرف المزيد' : locale === 'ku' ? 'زیاتر بزانە' : 'Learn more'} <ArrowUpRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="how-section" id="how-it-works"><div className="container section">
        <div className="section-heading"><span className="section-eyebrow">{t.howEyebrow}</span><h2>{t.howTitle}</h2></div>
        <div className="steps-grid">{t.steps.map(([title, desc], index) => { const Icon = stepIcons[index]; return <article className="step-card" key={title}><div className="step-top"><span className="step-number">0{index + 1}</span><span className="step-icon"><Icon size={22} /></span></div><h3>{title}</h3><p>{desc}</p></article>; })}</div>
      </div></section>

      <section className="control-section container"><div className="control-copy"><span className="section-eyebrow">{t.controlEyebrow}</span><h2>{t.controlTitle}</h2><p>{t.controlText}</p><ul>{t.controlPoints.map((point) => <li key={point}><span><Check size={14} /></span>{point}</li>)}</ul><a className="text-link" href="#get-started">{t.primary}<ArrowRight size={16} /></a></div><div className="control-art"><div className="control-orbit orbit-one" /><div className="control-orbit orbit-two" /><div className="control-center"><Logo /><b>SelyaCart</b><small>{t.controlCard}</small></div><div className="orbit-node node-store"><Store size={19} /></div><div className="orbit-node node-box"><Boxes size={19} /></div><div className="orbit-node node-chart"><BarChart3 size={19} /></div><div className="orbit-node node-truck"><Truck size={19} /></div><div className="control-art-caption"><span>{t.controlCaption}</span><span className="caption-mark"><Check size={13} /></span></div></div></section>

      <section className="faq-section" id="faq"><div className="container section"><div className="section-heading"><span className="section-eyebrow">{t.faqEyebrow}</span><h2>{t.faqTitle}</h2></div><div className="faq-list">{t.faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="cta-section container" id="get-started"><div className="cta-panel"><div className="cta-orb" /><div className="cta-content"><span className="section-eyebrow">{t.ctaEyebrow}</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><a className="button button-light" href="#top">{t.ctaButton}<ArrowUpRight size={17} /></a><Link className="cta-pricing-link" href={`/${locale}/pricing`}>{t.navPricing}<ArrowRight size={15} /></Link></div><div className="cta-decoration"><WalletCards size={88} strokeWidth={1} /><Globe2 size={54} strokeWidth={1} /></div></div></section>

      <footer className="footer"><div className="container footer-main"><div className="footer-brand"><Link className="brand" href={`/${locale}`}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link><p>{t.footerLine}</p></div><div className="footer-links"><div><b>{t.footerProduct}</b><a href="#features">{t.navFeatures}</a><a href="#how-it-works">{t.navHow}</a><a href="#faq">{t.navFaq}</a><Link href={`/${locale}/pricing`}>{t.navPricing}</Link></div><div><b>{t.footerCompany}</b><a href="#top">{t.footerTop}</a><a href="#get-started">{t.navCta}</a><Link href={`/${locale}/about`}>{locale === "fa" ? "درباره ما" : locale === "ar" ? "من نحن" : locale === "ku" ? "دەربارەی ئێمە" : "About us"}</Link></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} SelyaCart. {t.copyright}</span><span>Made for commerce <Headset size={14} /></span></div></footer>
    </main>
  );
}
