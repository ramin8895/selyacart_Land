'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import Logo from '@/components/Logo';

type Locale = 'en' | 'fa' | 'ar' | 'ku';

const text = {
  en: {
    back: 'Back to SelyaCart', eyebrow: 'SIMPLE, TRANSPARENT PRICING', title: 'The right plan for', accent: 'every stage of growth.',
    sub: 'Start free, build your store, and upgrade when your business is ready.',
    monthly: 'Monthly', yearly: 'Yearly', save: 'Save up to 20%', popular: 'MOST POPULAR',
    fee: 'SelyaCart transaction fee', products: 'products', staff: 'staff accounts',
    features: ['Storefront and product pages', 'Product and inventory management', 'Order management', 'Sales overview'],
    support: ['Community support', 'Email support', 'Priority support', 'Priority support'],
    cta: 'Get started', contact: 'Talk to sales', custom: 'Custom',
    faq: 'Pricing, made clear.', questions: [
      ['Can I sell on the Free plan?', 'Yes. Free is designed for a real storefront and order intake, with a 10-product limit and a 2% SelyaCart transaction fee.'],
      ['What does the transaction fee cover?', 'The SelyaCart fee is a percentage of eligible order value. Payment provider processing fees, such as Stripe or PayPal, are separate.'],
      ['Can I change plans later?', 'Yes. You can change plans as your store needs evolve. Applicable billing and fee changes are shown before confirmation.'],
      ['Are taxes included?', 'Prices are in USD before applicable taxes. Taxes are calculated according to your billing location at checkout.']
    ],
    note: 'Payment provider processing fees and applicable taxes are not included.',
    annual: 'Yearly plans are billed once per year. The displayed monthly amount is the annual total divided by 12.',
    feeNote: 'SelyaCart fees apply to eligible orders; payment processing fees are separate.',
    planNames: ['Free', 'Starter', 'Growth', 'Business', 'Enterprise'],
    descriptions: ['Everything to open your first store.', 'For new businesses building momentum.', 'For growing stores ready for more.', 'For established teams scaling operations.', 'Flexible solutions for complex needs.'],
    supportLabel: 'Support', limit: ['Up to 10', 'Up to 100', 'Up to 1,000', 'Unlimited', 'Custom limits'],
    staffLimit: ['1', '2', '5', 'Unlimited', 'Unlimited'],
    feeRate: ['2%', '1%', '0.5%', '0%', 'Custom'],
    price: [0, 12, 29, 79], annualPrice: [0, 10, 24, 65],
    footer: 'A clearer way to build and manage your online store.'
  },
  fa: {
    back: 'بازگشت به سلیاکارت', eyebrow: 'قیمت‌گذاری شفاف و ساده', title: 'پلن مناسب برای', accent: 'هر مرحله از رشد شما.',
    sub: 'رایگان شروع کنید، فروشگاهتان را بسازید و هر زمان آماده بودید ارتقا دهید.',
    monthly: 'ماهانه', yearly: 'سالانه', save: 'تا ۲۰٪ صرفه‌جویی', popular: 'محبوب‌ترین',
    fee: 'کارمزد تراکنش سلیاکارت', products: 'محصول', staff: 'حساب کارمند',
    features: ['فروشگاه و صفحات محصول', 'مدیریت محصول و موجودی', 'مدیریت سفارش‌ها', 'نمای کلی فروش'],
    support: ['پشتیبانی انجمن', 'پشتیبانی ایمیلی', 'پشتیبانی اولویت‌دار', 'پشتیبانی اولویت‌دار'],
    cta: 'شروع کنید', contact: 'ارتباط با فروش', custom: 'توافقی',
    faq: 'پاسخ پرسش‌های قیمت‌گذاری.', questions: [
      ['آیا در پلن رایگان امکان فروش واقعی وجود دارد؟', 'بله. پلن رایگان برای فروشگاه واقعی و دریافت سفارش طراحی شده است؛ با محدودیت ۱۰ محصول و ۲٪ کارمزد سلیاکارت.'],
      ['کارمزد تراکنش شامل چه چیزی است؟', 'کارمزد سلیاکارت درصدی از مبلغ سفارش‌های مشمول است. کارمزد پردازش درگاه‌هایی مانند Stripe یا PayPal جداگانه دریافت می‌شود.'],
      ['آیا بعداً می‌توانم پلن را تغییر دهم؟', 'بله. با تغییر نیاز فروشگاه می‌توانید پلن را تغییر دهید. جزئیات هزینه و کارمزد پیش از تأیید نمایش داده می‌شود.'],
      ['آیا مالیات در قیمت‌ها لحاظ شده است؟', 'قیمت‌ها به دلار آمریکا و پیش از مالیات‌های احتمالی نمایش داده می‌شوند. مالیات بر اساس کشور صورتحساب محاسبه می‌شود.']
    ],
    note: 'کارمزد درگاه پرداخت و مالیات‌های احتمالی جداگانه محاسبه می‌شوند.',
    annual: 'پلن سالانه یک‌جا برای یک سال دریافت می‌شود؛ مبلغ ماهانه معادل تقسیم هزینه سالانه بر ۱۲ است.',
    feeNote: 'کارمزد سلیاکارت برای سفارش‌های مشمول است؛ کارمزد درگاه جداست.',
    planNames: ['رایگان', 'استارتر', 'گروث', 'بیزینس', 'سازمانی'],
    descriptions: ['امکانات لازم برای اولین فروشگاه.', 'برای کسب‌وکارهای تازه‌کار.', 'برای فروشگاه‌های در حال رشد.', 'برای تیم‌ها و کسب‌وکارهای بزرگ‌تر.', 'راهکار منعطف برای نیازهای پیچیده.'],
    supportLabel: 'پشتیبانی', limit: ['تا ۱۰', 'تا ۱۰۰', 'تا ۱٬۰۰۰', 'نامحدود', 'توافقی'],
    staffLimit: ['۱', '۲', '۵', 'نامحدود', 'نامحدود'],
    feeRate: ['۲٪', '۱٪', '۰٫۵٪', '۰٪', 'توافقی'],
    price: [0, 12, 29, 79], annualPrice: [0, 10, 24, 65],
    footer: 'راهی روشن‌تر برای ساخت و مدیریت فروشگاه آنلاین.'
  },
  ar: {
    back: 'العودة إلى SelyaCart', eyebrow: 'أسعار واضحة وبسيطة', title: 'الخطة المناسبة', accent: 'لكل مرحلة من النمو.',
    sub: 'ابدأ مجاناً، أنشئ متجرك، وقم بالترقية عندما يكون عملك مستعداً.',
    monthly: 'شهري', yearly: 'سنوي', save: 'وفّر حتى 20%', popular: 'الأكثر شعبية',
    fee: 'رسوم معاملات SelyaCart', products: 'منتج', staff: 'حساب موظف',
    features: ['واجهة المتجر وصفحات المنتجات', 'إدارة المنتجات والمخزون', 'إدارة الطلبات', 'ملخص المبيعات'],
    support: ['دعم المجتمع', 'دعم عبر البريد', 'دعم بأولوية', 'دعم بأولوية'],
    cta: 'ابدأ الآن', contact: 'تواصل مع المبيعات', custom: 'حسب الاتفاق',
    faq: 'تفاصيل الأسعار بوضوح.', questions: [
      ['هل يمكنني البيع في الخطة المجانية؟', 'نعم. تتيح الخطة المجانية متجراً حقيقياً واستقبال الطلبات، بحد 10 منتجات ورسوم معاملات 2%.'],
      ['ماذا تغطي رسوم المعاملات؟', 'رسوم SelyaCart نسبة من قيمة الطلبات المؤهلة. رسوم معالجة الدفع مثل Stripe أو PayPal منفصلة.'],
      ['هل يمكنني تغيير خطتي لاحقاً؟', 'نعم، يمكنك تغيير خطتك مع تطور احتياجات متجرك. ستظهر تفاصيل الرسوم قبل التأكيد.'],
      ['هل تشمل الأسعار الضرائب؟', 'الأسعار بالدولار الأمريكي ولا تشمل الضرائب المطبقة، وتُحسب الضرائب وفق موقع الفوترة.']
    ],
    note: 'رسوم معالجة الدفع والضرائب المطبقة غير مشمولة.',
    annual: 'تُدفع الخطة السنوية مرة واحدة سنوياً؛ والمبلغ الشهري المعروض متوسط التكلفة السنوية.',
    feeNote: 'تُطبق رسوم SelyaCart على الطلبات المؤهلة. رسوم معالجة الدفع منفصلة.',
    planNames: ['مجاني', 'المبتدئ', 'النمو', 'الأعمال', 'المؤسسات'],
    descriptions: ['كل ما تحتاجه لافتتاح متجرك الأول.', 'للأعمال الجديدة.', 'للمتاجر المتنامية.', 'للفرق التي توسّع عملياتها.', 'حلول مرنة للاحتياجات المعقدة.'],
    supportLabel: 'الدعم', limit: ['حتى 10', 'حتى 100', 'حتى 1,000', 'غير محدود', 'حدود مخصصة'],
    staffLimit: ['1', '2', '5', 'غير محدود', 'غير محدود'],
    feeRate: ['2%', '1%', '0.5%', '0%', 'حسب الاتفاق'],
    price: [0, 12, 29, 79], annualPrice: [0, 10, 24, 65],
    footer: 'طريقة أوضح لإنشاء متجرك الإلكتروني وإدارته.'
  },
  ku: {
    back: 'گەڕانەوە بۆ SelyaCart', eyebrow: 'نرخدانانی ڕوون و سادە', title: 'پلانی گونجاو بۆ', accent: 'هەر قۆناغێکی گەشە.',
    sub: 'بەخۆڕایی دەست پێبکە و کاتێک ئامادە بوویت پلانت بەرز بکەرەوە.',
    monthly: 'مانگانە', yearly: 'ساڵانە', save: 'تا ٢٠٪ داشکاندن', popular: 'زۆرترین هەڵبژێردراو',
    fee: 'کرێی مامەڵەی SelyaCart', products: 'بەرهەم', staff: 'هەژماری کارمەند',
    features: ['ڕووکار و پەڕەی بەرهەم', 'بەڕێوەبردنی بەرهەم و کۆگا', 'بەڕێوەبردنی داواکاری', 'پوختەی فرۆشتن'],
    support: ['پشتیوانی کۆمەڵگا', 'پشتیوانی ئیمەیڵ', 'پشتیوانی پێشینە', 'پشتیوانی پێشینە'],
    cta: 'دەست پێبکە', contact: 'پەیوەندی بە فرۆشتن', custom: 'بەپێی ڕێککەوتن',
    faq: 'نرخەکان بە ڕوونی.', questions: [
      ['ئایا لە پلانی بەخۆڕایی دەتوانم بفرۆشم؟', 'بەڵێ. پلانی بەخۆڕایی بۆ فرۆشگای ڕاستەقینە و وەرگرتنی داواکارییەکانە، بە سنووری ١٠ بەرهەم و ٢٪ کرێی مامەڵە.'],
      ['کرێی مامەڵە چی دەگرێتەوە؟', 'کرێی SelyaCart ڕێژەیەکە لە بەهای داواکارییە شایستەکان. کرێی پرۆسێسکردنی پارەدان جیاوازە.'],
      ['دەتوانم دواتر پلانەکەم بگۆڕم؟', 'بەڵێ. دەتوانیت لەگەڵ گۆڕانی پێداویستییەکانت پلانەکەت بگۆڕیت.'],
      ['ئایا باج لە نرخەکاندا هەژمار کراوە؟', 'نرخەکان بە دۆلاری ئەمریکی و پێش باج پیشان دەدرێن؛ باج بەپێی شوێنی پسوڵە هەژمار دەکرێت.']
    ],
    note: 'کرێی دابینکەری پارەدان و باجەکان جیاوازن.',
    annual: 'پلانی ساڵانە ساڵی جارێک پارەی بۆ وەردەگیرێت؛ نرخی مانگانە ناوەندی تێچووی ساڵانەیە.',
    feeNote: 'کرێی SelyaCart بۆ داواکارییە شایستەکانە؛ کرێی پارەدان جیاوازە.',
    planNames: ['بەخۆڕایی', 'ستارتر', 'گەشە', 'بیزنس', 'دامەزراوە'],
    descriptions: ['بۆ کردنەوەی یەکەم فرۆشگا.', 'بۆ کاروباری تازە.', 'بۆ فرۆشگای گەشەسەندوو.', 'بۆ تیمی گەورەتر.', 'چارەسەری نەرم بۆ پێداویستی ئاڵۆز.'],
    supportLabel: 'پشتیوانی', limit: ['تا ١٠', 'تا ١٠٠', 'تا ١٬٠٠٠', 'بێ سنوور', 'سنووری تایبەت'],
    staffLimit: ['١', '٢', '٥', 'بێ سنوور', 'بێ سنوور'],
    feeRate: ['٢٪', '١٪', '٠٫٥٪', '٠٪', 'بەپێی ڕێککەوتن'],
    price: [0, 12, 29, 79], annualPrice: [0, 10, 24, 65],
    footer: 'ڕێگایەکی ڕوونتر بۆ دروستکردن و بەڕێوەبردنی فرۆشگای ئۆنلاین.'
  }
} as const;

export default function PricingPage({ locale }: { locale: Locale }) {
  const [annual, setAnnual] = useState(true);
  const t = text[locale];
  const rtl = locale !== 'en';

  return (
    <main className={rtl ? 'site rtl pricing-page' : 'site pricing-page'} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="site-header"><nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href={'/' + locale}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link>
        <Link className="pricing-back" href={'/' + locale}><ArrowLeft size={15} />{t.back}</Link>
      </nav></header>
      <section className="pricing-hero container">
        <span className="section-eyebrow"><Sparkles size={14} />{t.eyebrow}</span>
        <h1>{t.title} <span>{t.accent}</span></h1><p>{t.sub}</p>
        <div className="billing-switch" role="group" aria-label="Billing period">
          <button type="button" className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>{t.monthly}</button>
          <button type="button" className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>{t.yearly}<span>{t.save}</span></button>
        </div>
      </section>
      <section className="container pricing-plans" id="plans">
        <div className="pricing-grid">
          {t.planNames.map((name, i) => (
            <article className={'pricing-card ' + (i === 2 ? 'featured' : '')} key={name}>
              {i === 2 && <span className="popular-ribbon">{t.popular}</span>}
              <div className="pricing-card-head"><h2>{name}</h2><p>{t.descriptions[i]}</p></div>
              <div className="price-line"><strong>{i === 4 ? t.custom : '$' + (annual ? t.annualPrice[i] : t.price[i])}</strong>{i !== 4 && i !== 0 && <span>{locale === 'fa' ? 'در ماه' : locale === 'ku' ? '/ مانگ' : '/ month'}</span>}</div>
              {annual && i > 0 && i < 4 && <small className="billing-caption">{locale === 'fa' ? 'پرداخت سالانه' : locale === 'ku' ? 'پارەدانی ساڵانە' : 'Billed yearly'}</small>}
              <div className="fee-line"><span>{t.fee}</span><b>{t.feeRate[i]}</b></div>
              <Link className={i === 2 ? 'button pricing-cta' : 'button pricing-cta pricing-cta-secondary'} href={'/' + locale + '#get-started'}>{i === 4 ? t.contact : t.cta}<ArrowUpRight size={16} /></Link>
              <div className="plan-divider" />
              <ul className="plan-features">
                <li><Check size={16} /><span><b>{t.limit[i]}</b> {t.products}</span></li>
                <li><Check size={16} /><span>{t.staffLimit[i]} {t.staff}</span></li>
                {t.features.map((feature) => <li key={feature}><Check size={16} /><span>{feature}</span></li>)}
                <li><Check size={16} /><span>{t.support[i < 4 ? i : 3]}</span></li>
              </ul>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">{t.note} {t.annual}</p><p className="pricing-disclaimer">{t.feeNote}</p>
      </section>
      <section className="pricing-faq-section"><div className="container pricing-faq">
        <div className="section-heading"><span className="section-eyebrow">FAQ</span><h2>{t.faq}</h2></div>
        <div className="faq-list">{t.questions.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}<ChevronDown size={17} /></summary><p>{a}</p></details>)}</div>
      </div></section>
      <footer className="footer"><div className="container footer-main">
        <div className="footer-brand"><Link className="brand" href={'/' + locale}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link><p>{t.footer}</p></div>
        <div className="footer-links"><div><b>SelyaCart</b><Link href={'/' + locale}>{t.back}</Link></div><div><b>Plans</b><a href="#plans">{t.cta}</a></div></div>
      </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} SelyaCart. All rights reserved.</span><span>{t.note}</span></div></footer>
    </main>
  );
}
