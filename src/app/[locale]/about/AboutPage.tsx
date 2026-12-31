import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass, HeartHandshake, Layers3, ShieldCheck, Sparkles, Target, Globe2 } from 'lucide-react';
import Logo from '@/components/Logo';

const content = {
  en: {
    back: 'Back to home', pricing: 'Pricing', eyebrow: 'ABOUT SELYACART',
    title: 'Commerce should feel', accent: 'simpler to build.',
    intro: 'We’re creating SelyaCart with a clear idea in mind: starting and managing an online store should feel more connected, more approachable, and less complicated.',
    missionLabel: 'OUR MISSION', missionTitle: 'Make online commerce more approachable.',
    missionText: 'Our mission is to bring the essential parts of running an online store into one clear experience, helping business owners spend less energy juggling tools and more energy serving their customers.',
    visionLabel: 'OUR VISION', visionTitle: 'A more connected way for businesses to grow.',
    visionText: 'We imagine a commerce experience where businesses of different sizes can present their products, manage everyday operations, and take their next steps with confidence.',
    valuesLabel: 'WHAT GUIDES US', valuesTitle: 'Principles behind the platform.',
    values: [
      ['Clarity over complexity', 'Useful tools should be understandable. We aim to make everyday store tasks easier to navigate.'],
      ['Built around real work', 'From products to orders, the experience starts with the practical needs of running a store.'],
      ['Room to grow', 'A flexible foundation should support a business as its needs and ambitions evolve.'],
      ['Open to the world', 'Commerce crosses borders. We’re designing with multiple languages and diverse markets in mind.']
    ],
    closingTitle: 'A better store experience starts with a clearer foundation.',
    closingText: 'SelyaCart is being developed step by step. We’ll share more as the platform takes shape.',
    explore: 'Explore pricing', home: 'Visit homepage',
    footer: 'A clearer way to build and manage your online store.'
  },
  fa: {
    back: 'بازگشت به صفحه اصلی', pricing: 'قیمت‌ها', eyebrow: 'درباره سلیاکارت',
    title: 'تجارت آنلاین باید', accent: 'ساده‌تر شکل بگیرد.',
    intro: 'سلیاکارت را با یک ایده روشن توسعه می‌دهیم: ساخت و مدیریت فروشگاه آنلاین باید تجربه‌ای یکپارچه‌تر، قابل‌فهم‌تر و کم‌پیچیدگی‌تر باشد.',
    missionLabel: 'ماموریت ما', missionTitle: 'ساده‌تر کردن تجربه تجارت آنلاین.',
    missionText: 'هدف ما کنار هم قرار دادن بخش‌های ضروری مدیریت فروشگاه آنلاین در تجربه‌ای روشن و منظم است؛ تا صاحبان کسب‌وکار انرژی کمتری صرف کار با ابزارهای پراکنده کنند و بیشتر بر مشتریان خود تمرکز داشته باشند.',
    visionLabel: 'چشم‌انداز ما', visionTitle: 'مسیر یکپارچه‌تر برای رشد کسب‌وکارها.',
    visionText: 'تصور ما تجربه‌ای از تجارت آنلاین است که در آن کسب‌وکارها با اندازه‌های مختلف بتوانند محصولاتشان را معرفی کنند، کارهای روزمره را مدیریت کنند و با اطمینان قدم بعدی را بردارند.',
    valuesLabel: 'اصولی که راهنمای ما هستند', valuesTitle: 'نگاه ما به ساخت پلتفرم.',
    values: [
      ['شفافیت به‌جای پیچیدگی', 'ابزارهای کاربردی باید قابل‌فهم باشند. می‌خواهیم کارهای روزمره فروشگاه ساده‌تر مدیریت شوند.'],
      ['تمرکز بر نیاز واقعی', 'از محصولات تا سفارش‌ها، تجربه را بر پایه نیازهای عملی مدیریت فروشگاه طراحی می‌کنیم.'],
      ['آمادگی برای رشد', 'زیرساختی منعطف باید همراه با تغییر نیازها و اهداف کسب‌وکار توسعه پیدا کند.'],
      ['نگاه جهانی', 'تجارت مرز نمی‌شناسد. طراحی ما با توجه به زبان‌ها و بازارهای متنوع انجام می‌شود.']
    ],
    closingTitle: 'تجربه بهتر فروشگاه، از زیرساختی روشن‌تر آغاز می‌شود.',
    closingText: 'سلیاکارت مرحله‌به‌مرحله در حال توسعه است و هم‌زمان با پیشرفت پلتفرم، جزئیات بیشتری را به اشتراک می‌گذاریم.',
    explore: 'مشاهده قیمت‌ها', home: 'صفحه اصلی',
    footer: 'راهی روشن‌تر برای ساخت و مدیریت فروشگاه آنلاین.'
  },
  ar: {
    back: 'العودة إلى الرئيسية', pricing: 'الأسعار', eyebrow: 'عن SELYACART',
    title: 'ينبغي أن تكون التجارة', accent: 'أسهل في بنائها.',
    intro: 'نطوّر SelyaCart انطلاقاً من فكرة واضحة: يجب أن يكون إنشاء المتجر الإلكتروني وإدارته أكثر ترابطاً وسهولة وأقل تعقيداً.',
    missionLabel: 'مهمتنا', missionTitle: 'جعل التجارة الإلكترونية أكثر سهولة.',
    missionText: 'مهمتنا هي جمع العناصر الأساسية لإدارة المتجر الإلكتروني في تجربة واضحة، لمساعدة أصحاب الأعمال على تقليل الوقت الذي يقضونه بين الأدوات والتركيز أكثر على خدمة عملائهم.',
    visionLabel: 'رؤيتنا', visionTitle: 'طريقة أكثر ترابطاً لنمو الأعمال.',
    visionText: 'نتطلع إلى تجربة تجارة إلكترونية تمكّن الأعمال بمختلف أحجامها من عرض منتجاتها وإدارة عملياتها اليومية والتقدم بثقة نحو خطواتها التالية.',
    valuesLabel: 'ما يوجّهنا', valuesTitle: 'المبادئ التي نبني عليها المنصة.',
    values: [
      ['الوضوح بدل التعقيد', 'ينبغي أن تكون الأدوات المفيدة سهلة الفهم، ونسعى إلى تبسيط مهام المتجر اليومية.'],
      ['التركيز على العمل الفعلي', 'من المنتجات إلى الطلبات، تنطلق التجربة من الاحتياجات العملية لإدارة المتجر.'],
      ['مساحة للنمو', 'ينبغي أن تدعم البنية المرنة الأعمال مع تطور احتياجاتها وطموحاتها.'],
      ['منفتحون على العالم', 'التجارة تتجاوز الحدود؛ لذلك نراعي تعدد اللغات وتنوع الأسواق.']
    ],
    closingTitle: 'تجربة متجر أفضل تبدأ بأساس أوضح.',
    closingText: 'يجري تطوير SelyaCart خطوة بخطوة، وسنشارك المزيد مع تطور المنصة.',
    explore: 'استكشف الأسعار', home: 'الرئيسية',
    footer: 'طريقة أوضح لإنشاء متجرك الإلكتروني وإدارته.'
  },
  ku: {
    back: 'گەڕانەوە بۆ سەرەتا', pricing: 'نرخەکان', eyebrow: 'دەربارەی سلیاکارت',
    title: 'بازرگانی ئۆنلاین دەبێت', accent: 'ئاسانتر بێت.',
    intro: 'ئێمە سلیاکارت بە بیرۆکەیەکی ڕوونەوە پەرە پێدەدەین: دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین دەبێت یەکگرتووتر، ئاسانتر و کەم ئاڵۆزتر بێت.',
    missionLabel: 'ئەرکی ئێمە', missionTitle: 'ئاسانترکردنی ئەزموونی بازرگانی ئۆنلاین.',
    missionText: 'ئامانجمان کۆکردنەوەی بەشە سەرەکییەکانی بەڕێوەبردنی فرۆشگای ئۆنلاینە لە ئەزموونێکی ڕووندا؛ بۆ ئەوەی خاوەن کاروبار کاتی کەمتر بە ئامرازە جیاوازەکان بەسەر ببەن و زیاتر سەرنج بدەنە کڕیارەکانیان.',
    visionLabel: 'بینینی ئێمە', visionTitle: 'ڕێگایەکی یەکگرتووتر بۆ گەشەی کاروبار.',
    visionText: 'خەونی ئێمە ئەزموونێکی بازرگانییە کە کاروبارەکانی هەموو قەبارەیەک بتوانن بەرهەمەکانیان پیشان بدەن، کارە ڕۆژانەکان بەڕێوەببەن و بە دڵنیایی هەنگاوی داهاتوو بنێن.',
    valuesLabel: 'ئەو بنەمایانەی ڕێنماییمان دەکەن', valuesTitle: 'بنەماکانی دروستکردنی پلاتفۆرم.',
    values: [
      ['ڕوونی لەبری ئاڵۆزی', 'ئامرازە بەسوودەکان دەبێت ئاسان تێبگەین. هەوڵ دەدەین کارە ڕۆژانەکانی فرۆشگا ئاسانتر بکەین.'],
      ['سەرنج لەسەر کاری ڕاستەقینە', 'لە بەرهەمەوە تا داواکاری، ئەزموونەکە لەسەر پێداویستییە کردارییەکانی فرۆشگا بنیات دەنرێت.'],
      ['شوێن بۆ گەشە', 'بناغەیەکی نەرم دەبێت لەگەڵ گۆڕانی پێداویستی و ئامانجەکانی کاروبار گەشە بکات.'],
      ['کراوە بۆ جیهان', 'بازرگانی سنوور ناناسێت؛ بۆیە زمانە جیاوازەکان و بازاڕەکان لەبەرچاو دەگرین.']
    ],
    closingTitle: 'ئەزموونێکی باشتر بۆ فرۆشگا لە بناغەیەکی ڕوونترەوە دەست پێدەکات.',
    closingText: 'سلیاکارت هەنگاو بە هەنگاو پەرەی پێدەدرێت و لەگەڵ پێشکەوتنی پلاتفۆرم زانیاری زیاتر بڵاو دەکەینەوە.',
    explore: 'نرخەکان ببینە', home: 'سەرەتا',
    footer: 'ڕێگایەکی ڕوونتر بۆ دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین.'
  }
} as const;

type Locale = keyof typeof content;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale = (requestedLocale in content ? requestedLocale : 'en') as Locale;
  const t = content[locale];
  const rtl = locale !== 'en';

  return (
    <main className={rtl ? 'about-page rtl' : 'about-page'} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="about-header">
        <div className="container about-nav">
          <Link className="brand" href={`/${locale}`}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link>
          <div className="about-nav-links">
            <Link href={`/${locale}`}>{t.back}</Link>
            <Link href={`/${locale}/pricing`}>{t.pricing}</Link>
            <div className="language-switch" aria-label="Choose language">
              {(['en', 'fa', 'ar', 'ku'] as const).map((l) => <Link key={l} href={`/${l}/about`} aria-current={locale === l ? 'page' : undefined}>{l.toUpperCase()}</Link>)}
            </div>
          </div>
        </div>
      </header>

      <section className="about-hero container">
        <div className="about-hero-copy">
          <span className="section-eyebrow"><Sparkles size={14} /> {t.eyebrow}</span>
          <h1>{t.title} <span>{t.accent}</span></h1>
          <p>{t.intro}</p>
          <Link className="about-back-link" href={`/${locale}`}><ArrowLeft size={16} /> {t.back}</Link>
        </div>
        <div className="about-hero-art" aria-hidden="true">
          <div className="about-art-glow" />
          <div className="about-art-card about-art-main"><Logo /><strong>SelyaCart</strong><span>Commerce, connected.</span></div>
          <div className="about-art-orbit about-art-orbit-one" />
          <div className="about-art-orbit about-art-orbit-two" />
          <span className="about-art-node about-art-node-one"><Layers3 size={21} /></span>
          <span className="about-art-node about-art-node-two"><Globe2 size={21} /></span>
          <span className="about-art-node about-art-node-three"><ShieldCheck size={21} /></span>
        </div>
      </section>

      <section className="about-purpose">
        <div className="container about-purpose-grid">
          <article className="about-purpose-card"><span className="about-purpose-icon"><Target size={22} /></span><span className="section-eyebrow">{t.missionLabel}</span><h2>{t.missionTitle}</h2><p>{t.missionText}</p></article>
          <article className="about-purpose-card about-purpose-vision"><span className="about-purpose-icon"><Compass size={22} /></span><span className="section-eyebrow">{t.visionLabel}</span><h2>{t.visionTitle}</h2><p>{t.visionText}</p></article>
        </div>
      </section>

      <section className="container about-values">
        <div className="section-heading"><span className="section-eyebrow">{t.valuesLabel}</span><h2>{t.valuesTitle}</h2></div>
        <div className="about-values-grid">
          {t.values.map(([title, description], index) => {
            const icons = [Sparkles, HeartHandshake, Layers3, Globe2];
            const Icon = icons[index];
            return <article className="about-value-card" key={title}><span className="about-value-number">0{index + 1}</span><span className="about-value-icon"><Icon size={20} /></span><h3>{title}</h3><p>{description}</p></article>;
          })}
        </div>
      </section>

      <section className="container about-closing">
        <div className="about-closing-panel"><span className="section-eyebrow">{t.eyebrow}</span><h2>{t.closingTitle}</h2><p>{t.closingText}</p><div><Link className="button button-light" href={`/${locale}/pricing`}>{t.explore}<ArrowRight size={16} /></Link><Link className="about-closing-home" href={`/${locale}`}>{t.home}</Link></div></div>
      </section>

      <footer className="about-footer"><div className="container"><Link className="brand" href={`/${locale}`}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link><p>{t.footer}</p><span>© {new Date().getFullYear()} SelyaCart.</span></div></footer>
    </main>
  );
}
