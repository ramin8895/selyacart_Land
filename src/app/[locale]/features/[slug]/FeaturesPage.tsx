import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Check, CreditCard, PackageCheck, ShoppingBag, Sparkles } from 'lucide-react';
import Logo from '@/components/Logo';
import './features.css';

export const featureSlugs = ['inventory-management', 'order-management', 'product-management', 'online-payments'] as const;
export type FeatureSlug = (typeof featureSlugs)[number];
type Locale = 'en' | 'fa' | 'ar' | 'ku';

const content = {
  en: {
    nav: 'Features', home: 'Home', pricing: 'Pricing', cta: 'Explore pricing', related: 'Explore other features',
    pages: {
      'inventory-management': {
        eyebrow: 'INVENTORY MANAGEMENT', title: 'Know what is in stock. Stay ready for every order.',
        intro: 'Keep product quantities up to date and give customers a clearer view of what is available. SelyaCart helps bring everyday inventory tasks into your store workflow.',
        points: [
          ['Update stock quantities', 'Record and edit the available quantity for each product.'],
          ['Automatic stock reduction', 'When an order is placed, the relevant product stock is reduced automatically.'],
          ['Automatic out-of-stock status', 'When a product runs out, its availability is updated so customers can see it is out of stock.'],
          ['Low-stock alerts', 'Get notified when product quantities are running low, so you can plan a restock.'],
        ],
        closing: 'A clearer view of your product availability.', closingText: 'Keep stock information connected to the orders coming into your store.',
        faqs: [['Does stock update when an order is placed?', 'Yes. The ordered product quantity is automatically deducted from available stock.'], ['Can I set or edit stock manually?', 'Yes. You can record and update the available quantity for each product.']],
      },
      'order-management': {
        eyebrow: 'ORDER MANAGEMENT', title: 'Keep every store order moving in the right direction.',
        intro: 'Manage incoming orders from one workspace. Review order details, update progress, organize shipping information, and find the orders you need.',
        points: [
          ['View and manage orders', 'See the orders placed in your store and manage their details.'],
          ['Update order statuses', 'Move orders through statuses such as Pending, Processing, Shipped, and Completed.'],
          ['Manage shipping details', 'Record and update the shipping information associated with an order.'],
          ['Search and filter', 'Find orders more easily using search and filters.'],
          ['Cancellations and refunds', 'Manage order cancellations and refunds as part of your order workflow.'],
        ],
        closing: 'A more organized order workflow.', closingText: 'Bring order status, shipping details, and follow-up actions together.',
        faqs: [['Can I change an order status?', 'Yes. You can update an order through statuses such as Pending, Processing, Shipped, and Completed.'], ['Can I manage cancellations and refunds?', 'Yes. Order cancellation and refund management are included in the order workflow.']],
      },
      'product-management': {
        eyebrow: 'PRODUCT MANAGEMENT', title: 'Keep your product catalog organized.',
        intro: 'Manage the product information customers see in your online store. Keep product details and pricing organized alongside your day-to-day store operations.',
        points: [
          ['Manage product information', 'Add and update the information used to present products in your store.'],
          ['Keep pricing organized', 'Manage the prices associated with your products.'],
          ['Work alongside inventory', 'Keep product records connected to the stock quantities managed in your store.'],
        ],
        closing: 'A clearer home for your store catalog.', closingText: 'Keep the essential information about the products you sell organized in one place.',
        faqs: [['Can I update product information?', 'Yes. Product information can be managed and updated in your store workspace.'], ['Is product management connected to inventory?', 'Product records work alongside the inventory tools used to track available stock.']],
      },
      'online-payments': {
        eyebrow: 'ONLINE PAYMENTS', title: 'Connect the payment gateway your business uses.',
        intro: 'SelyaCart supports connecting your store to a third-party payment gateway. Use a supported provider to accept online payments through your own store.',
        points: [
          ['Connect a third-party gateway', 'Connect a supported payment provider to your SelyaCart store.'],
          ['Use your preferred provider', 'Choose from the payment gateway options supported for your market.'],
          ['Keep store operations together', 'Manage your online store and orders in SelyaCart while payment processing is handled by your connected provider.'],
        ],
        closing: 'Your store, connected to payment services.', closingText: 'Payment gateway availability depends on the providers supported in your market.',
        faqs: [['Is SelyaCart itself a payment processor?', 'No. SelyaCart lets sellers connect a supported third-party payment gateway. Payment processing is handled by that provider.'], ['Are payment provider fees included in SelyaCart pricing?', 'Payment provider processing fees are separate from SelyaCart transaction fees.']],
      },
    },
  },
  fa: {
    nav: 'امکانات', home: 'صفحه اصلی', pricing: 'قیمت‌ها', cta: 'مشاهده قیمت‌ها', related: 'سایر امکانات',
    pages: {
      'inventory-management': {
        eyebrow: 'مدیریت موجودی', title: 'از موجودی محصولات باخبر باشید و برای هر سفارش آماده بمانید.',
        intro: 'موجودی محصولات را به‌روز نگه دارید تا وضعیت قابل‌فروش بودن آن‌ها برای مشتریان روشن باشد. سلیاکارت کارهای روزمره مدیریت موجودی را در فرایند فروشگاه شما قرار می‌دهد.',
        points: [
          ['ثبت و ویرایش موجودی', 'تعداد موجود هر محصول را ثبت و ویرایش کنید.'],
          ['کاهش خودکار موجودی', 'با ثبت سفارش، تعداد محصول سفارش‌داده‌شده به‌صورت خودکار از موجودی کم می‌شود.'],
          ['ناموجود شدن خودکار', 'با اتمام موجودی، وضعیت محصول به‌صورت خودکار ناموجود می‌شود.'],
          ['هشدار کمبود موجودی', 'هنگامی که موجودی محصول رو به اتمام است، هشدار دریافت کنید و برای تأمین دوباره برنامه‌ریزی کنید.'],
        ],
        closing: 'نمایی روشن‌تر از موجودی محصولات.', closingText: 'اطلاعات موجودی را با سفارش‌هایی که در فروشگاه ثبت می‌شوند هماهنگ نگه دارید.',
        faqs: [['آیا با ثبت سفارش موجودی تغییر می‌کند؟', 'بله. تعداد محصول سفارش‌داده‌شده به‌صورت خودکار از موجودی قابل‌فروش کم می‌شود.'], ['آیا می‌توانم موجودی را دستی ویرایش کنم؟', 'بله. می‌توانید تعداد موجود هر محصول را ثبت و به‌روزرسانی کنید.']],
      },
      'order-management': {
        eyebrow: 'مدیریت سفارش‌ها', title: 'همه سفارش‌های فروشگاه را منظم و قابل‌پیگیری مدیریت کنید.',
        intro: 'سفارش‌های دریافتی را در یک فضای کاری مدیریت کنید؛ جزئیات را ببینید، وضعیت را تغییر دهید، اطلاعات ارسال را ثبت کنید و سفارش موردنظر را پیدا کنید.',
        points: [
          ['مشاهده و مدیریت سفارش‌ها', 'سفارش‌های ثبت‌شده در فروشگاه را مشاهده و اطلاعات آن‌ها را مدیریت کنید.'],
          ['تغییر وضعیت سفارش', 'وضعیت سفارش را بین حالت‌هایی مانند در انتظار، در حال پردازش، ارسال‌شده و تکمیل‌شده تغییر دهید.'],
          ['مدیریت اطلاعات ارسال', 'اطلاعات ارسال مربوط به هر سفارش را ثبت و به‌روزرسانی کنید.'],
          ['جست‌وجو و فیلتر', 'با جست‌وجو و فیلتر، سفارش موردنظر را سریع‌تر پیدا کنید.'],
          ['لغو سفارش و بازپرداخت', 'لغو سفارش و مدیریت بازپرداخت را در فرایند مدیریت سفارش انجام دهید.'],
        ],
        closing: 'فرایندی منظم‌تر برای مدیریت سفارش‌ها.', closingText: 'وضعیت سفارش، اطلاعات ارسال و اقدامات پیگیری را کنار هم داشته باشید.',
        faqs: [['آیا می‌توانم وضعیت سفارش را تغییر دهم؟', 'بله. می‌توانید وضعیت سفارش را در مراحل مختلف مانند در انتظار، پردازش، ارسال و تکمیل تغییر دهید.'], ['آیا امکان مدیریت لغو و بازپرداخت وجود دارد؟', 'بله. مدیریت لغو سفارش و بازپرداخت بخشی از فرایند سفارش است.']],
      },
      'product-management': {
        eyebrow: 'مدیریت محصولات', title: 'کاتالوگ محصولات فروشگاهتان را منظم نگه دارید.',
        intro: 'اطلاعاتی را که مشتریان در فروشگاه اینترنتی می‌بینند مدیریت کنید. مشخصات و قیمت محصولات را در کنار امور روزمره فروشگاه مرتب نگه دارید.',
        points: [
          ['مدیریت اطلاعات محصول', 'اطلاعات موردنیاز برای معرفی محصولات در فروشگاه را ثبت و به‌روزرسانی کنید.'],
          ['مدیریت قیمت محصولات', 'قیمت‌های مربوط به محصولات خود را مدیریت کنید.'],
          ['هماهنگی با موجودی', 'اطلاعات محصولات را در کنار ابزارهای مدیریت تعداد موجودی نگه دارید.'],
        ],
        closing: 'جایی منظم برای کاتالوگ فروشگاه.', closingText: 'اطلاعات اصلی محصولاتی را که می‌فروشید در یک مکان مدیریت کنید.',
        faqs: [['آیا می‌توانم اطلاعات محصول را ویرایش کنم؟', 'بله. اطلاعات محصولات در فضای کاری فروشگاه قابل مدیریت و به‌روزرسانی است.'], ['آیا مدیریت محصول به موجودی متصل است؟', 'اطلاعات محصولات در کنار ابزارهایی قرار دارد که موجودی قابل‌فروش را مدیریت می‌کنند.']],
      },
      'online-payments': {
        eyebrow: 'پرداخت آنلاین', title: 'درگاه پرداخت مورد استفاده کسب‌وکارتان را متصل کنید.',
        intro: 'در سلیاکارت می‌توانید فروشگاه خود را به یک درگاه پرداخت شخص ثالث متصل کنید و از ارائه‌دهنده پشتیبانی‌شده برای دریافت پرداخت آنلاین استفاده کنید.',
        points: [
          ['اتصال درگاه شخص ثالث', 'ارائه‌دهنده پرداخت پشتیبانی‌شده را به فروشگاه سلیاکارت خود متصل کنید.'],
          ['استفاده از ارائه‌دهنده مناسب', 'از میان گزینه‌های درگاه پرداخت پشتیبانی‌شده در بازار خود انتخاب کنید.'],
          ['مدیریت یکپارچه امور فروشگاه', 'فروشگاه و سفارش‌ها را در سلیاکارت مدیریت کنید؛ پردازش پرداخت بر عهده ارائه‌دهنده متصل‌شده است.'],
        ],
        closing: 'فروشگاه شما، متصل به خدمات پرداخت.', closingText: 'دسترسی به درگاه پرداخت به ارائه‌دهندگان پشتیبانی‌شده در بازار شما بستگی دارد.',
        faqs: [['آیا خود سلیاکارت پردازشگر پرداخت است؟', 'خیر. سلیاکارت امکان اتصال فروشنده به درگاه پرداخت شخص ثالث پشتیبانی‌شده را فراهم می‌کند و پردازش پرداخت توسط همان ارائه‌دهنده انجام می‌شود.'], ['آیا کارمزد درگاه در قیمت سلیاکارت لحاظ شده است؟', 'کارمزد پردازش ارائه‌دهنده پرداخت جدا از کارمزد تراکنش سلیاکارت است.']],
      },
    },
  },
  ar: {
    nav: 'المزايا', home: 'الرئيسية', pricing: 'الأسعار', cta: 'استكشف الأسعار', related: 'اكتشف مزايا أخرى',
    pages: {
      'inventory-management': {
        eyebrow: 'إدارة المخزون', title: 'اعرف ما هو متوفر وكن مستعداً لكل طلب.',
        intro: 'حافظ على تحديث كميات المنتجات ووضّح للعملاء ما هو متاح. تساعدك SelyaCart على تنظيم مهام المخزون اليومية ضمن سير عمل متجرك.',
        points: [
          ['تحديث كميات المخزون', 'سجّل الكمية المتاحة لكل منتج وعدّلها.'],
          ['خصم المخزون تلقائياً', 'عند تسجيل طلب، تُخصم كمية المنتج المطلوبة تلقائياً من المخزون.'],
          ['تحديث حالة نفاد المخزون', 'عند نفاد المنتج، تتغير حالة توفره تلقائياً ليظهر للعملاء أنه غير متوفر.'],
          ['تنبيهات انخفاض المخزون', 'تلقَّ تنبيهاً عندما تقترب كمية المنتج من النفاد لتخطط لإعادة التوفير.'],
        ],
        closing: 'رؤية أوضح لتوفر منتجاتك.', closingText: 'اربط معلومات المخزون بالطلبات الواردة إلى متجرك.',
        faqs: [['هل يتغير المخزون عند تسجيل طلب؟', 'نعم. تُخصم كمية المنتج المطلوبة تلقائياً من المخزون المتاح.'], ['هل يمكنني تعديل المخزون يدوياً؟', 'نعم. يمكنك تسجيل الكمية المتاحة لكل منتج وتحديثها.']],
      },
      'order-management': {
        eyebrow: 'إدارة الطلبات', title: 'تابع طلبات متجرك ونظّم كل خطوة.',
        intro: 'أدر الطلبات الواردة من مساحة عمل واحدة. راجع التفاصيل وحدّث الحالة ونظّم معلومات الشحن واعثر على الطلبات التي تحتاج إليها.',
        points: [
          ['عرض الطلبات وإدارتها', 'اطّلع على الطلبات المسجلة في متجرك وأدر تفاصيلها.'],
          ['تحديث حالات الطلبات', 'انقل الطلبات بين حالات مثل قيد الانتظار والمعالجة والشحن والإكمال.'],
          ['إدارة معلومات الشحن', 'سجّل معلومات الشحن المرتبطة بالطلب وحدّثها.'],
          ['البحث والتصفية', 'اعثر على الطلبات بسهولة أكبر باستخدام البحث والفلاتر.'],
          ['الإلغاء والاسترداد', 'أدر إلغاء الطلبات وعمليات استرداد الأموال ضمن سير عمل الطلبات.'],
        ],
        closing: 'سير عمل أكثر تنظيماً للطلبات.', closingText: 'اجمع حالة الطلب ومعلومات الشحن وإجراءات المتابعة في مكان واحد.',
        faqs: [['هل يمكنني تغيير حالة الطلب؟', 'نعم. يمكنك تحديث حالة الطلب بين مراحل مثل الانتظار والمعالجة والشحن والإكمال.'], ['هل يمكنني إدارة الإلغاء والاسترداد؟', 'نعم. إدارة إلغاء الطلب والاسترداد جزء من سير عمل الطلبات.']],
      },
      'product-management': {
        eyebrow: 'إدارة المنتجات', title: 'حافظ على تنظيم كتالوج منتجات متجرك.',
        intro: 'أدر معلومات المنتجات التي يراها العملاء في متجرك الإلكتروني، ونظّم تفاصيل المنتجات وأسعارها إلى جانب عمليات المتجر اليومية.',
        points: [
          ['إدارة معلومات المنتجات', 'أضف وحدّث المعلومات المستخدمة لعرض المنتجات في متجرك.'],
          ['تنظيم الأسعار', 'أدر الأسعار المرتبطة بمنتجاتك.'],
          ['العمل مع المخزون', 'اربط سجلات المنتجات بأدوات إدارة كميات المخزون المتاحة في متجرك.'],
        ],
        closing: 'مكان أوضح لكتالوج متجرك.', closingText: 'نظّم المعلومات الأساسية للمنتجات التي تبيعها في مكان واحد.',
        faqs: [['هل يمكنني تحديث معلومات المنتج؟', 'نعم. يمكنك إدارة معلومات المنتجات وتحديثها من مساحة عمل متجرك.'], ['هل ترتبط إدارة المنتجات بالمخزون؟', 'تعمل سجلات المنتجات إلى جانب أدوات تتبع المخزون المتاح.']],
      },
      'online-payments': {
        eyebrow: 'المدفوعات عبر الإنترنت', title: 'اربط بوابة الدفع التي يستخدمها عملك.',
        intro: 'تتيح SelyaCart ربط متجرك ببوابة دفع خارجية. استخدم مزوداً مدعوماً لقبول المدفوعات عبر متجرك الإلكتروني.',
        points: [
          ['ربط بوابة دفع خارجية', 'اربط مزود دفع مدعوماً بمتجر SelyaCart الخاص بك.'],
          ['استخدم المزود المناسب', 'اختر من خيارات بوابات الدفع المدعومة في سوقك.'],
          ['إدارة عمليات المتجر معاً', 'أدر متجرك وطلباته في SelyaCart، بينما يتولى مزود الدفع المتصل معالجة المدفوعات.'],
        ],
        closing: 'متجرك متصل بخدمات الدفع.', closingText: 'يعتمد توفر بوابات الدفع على المزودين المدعومين في سوقك.',
        faqs: [['هل تعمل SelyaCart نفسها كمعالج دفع؟', 'لا. تتيح SelyaCart للبائع ربط بوابة دفع خارجية مدعومة، ويتولى المزود معالجة المدفوعات.'], ['هل تشمل أسعار SelyaCart رسوم مزود الدفع؟', 'رسوم معالجة مزود الدفع منفصلة عن رسوم معاملات SelyaCart.']],
      },
    },
  },
  ku: {
    nav: 'تایبەتمەندییەکان', home: 'سەرەتا', pricing: 'نرخەکان', cta: 'نرخەکان ببینە', related: 'تایبەتمەندییەکانی تر',
    pages: {
      'inventory-management': {
        eyebrow: 'بەڕێوەبردنی کۆگا', title: 'بزانە چی لە کۆگادایە و بۆ هەر داواکارییەک ئامادە بە.',
        intro: 'بڕی بەرهەمەکان بەڕۆژ ڕابگرە و بەردەستبوونیان بۆ کڕیاران ڕوون بکەرەوە. سلیاکارت کارە ڕۆژانەکانی کۆگا لەگەڵ پرۆسەی فرۆشگاکەت ڕێکدەخات.',
        points: [
          ['نوێکردنەوەی بڕی کۆگا', 'بڕی بەردەستی هەر بەرهەمێک تۆمار بکە و دەستکاری بکە.'],
          ['کەمکردنەوەی ئۆتۆماتیکی کۆگا', 'کاتێک داواکارییەک تۆمار دەکرێت، بڕی بەرهەمی داواکراو بە شێوەی ئۆتۆماتیکی کەم دەکرێتەوە.'],
          ['نیشاندانی نەمان لە کۆگا', 'کاتێک بەرهەمێک تەواو دەبێت، دۆخی بەردەستبوونی بە شێوەی ئۆتۆماتیکی دەگۆڕێت.'],
          ['ئاگادارکردنەوەی کەمی کۆگا', 'کاتێک بڕی بەرهەمێک کەم دەبێتەوە ئاگادار دەکرێیتەوە بۆ پلاندانانی دابینکردنەوە.'],
        ],
        closing: 'بینینێکی ڕوونتر لە بەردەستبوونی بەرهەمەکان.', closingText: 'زانیاری کۆگا لەگەڵ داواکارییەکانی فرۆشگاکەت هاوتا ڕابگرە.',
        faqs: [['ئایا لە کاتی تۆمارکردنی داواکاری کۆگا دەگۆڕێت؟', 'بەڵێ. بڕی بەرهەمی داواکراو بە شێوەی ئۆتۆماتیکی لە کۆگای بەردەست کەم دەکرێتەوە.'], ['دەتوانم کۆگا بە دەستی دەستکاری بکەم؟', 'بەڵێ. دەتوانیت بڕی بەردەستی هەر بەرهەمێک تۆمار و نوێ بکەیتەوە.']],
      },
      'order-management': {
        eyebrow: 'بەڕێوەبردنی داواکاری', title: 'هەموو داواکارییەکانی فرۆشگاکەت بە ڕێکوپێکی بەدواداچوون بکە.',
        intro: 'داواکارییە هاتووەکان لە یەک شوێن بەڕێوەببە. وردەکارییەکان ببینە، دۆخەکان بگۆڕە، زانیاری ناردن ڕێکبخە و داواکارییەکان بدۆزەرەوە.',
        points: [
          ['بینین و بەڕێوەبردنی داواکاری', 'داواکارییە تۆمارکراوەکانی فرۆشگاکەت ببینە و وردەکارییەکانیان بەڕێوەببە.'],
          ['گۆڕینی دۆخی داواکاری', 'دۆخی داواکاری بگۆڕە بۆ وەک چاوەڕوانی، پرۆسێسکردن، نێردراو و تەواوبوو.'],
          ['بەڕێوەبردنی زانیاری ناردن', 'زانیاری ناردنی پەیوەندیدار بە داواکاری تۆمار و نوێ بکەرەوە.'],
          ['گەڕان و فلتەر', 'بە گەڕان و فلتەر داواکارییەکان بە ئاسانی بدۆزەرەوە.'],
          ['هەڵوەشاندنەوە و گەڕاندنەوەی پارە', 'هەڵوەشاندنەوەی داواکاری و بەڕێوەبردنی گەڕاندنەوەی پارە ئەنجام بدە.'],
        ],
        closing: 'پرۆسەیەکی ڕێکوپێکتر بۆ داواکارییەکان.', closingText: 'دۆخی داواکاری و زانیاری ناردن و هەنگاوەکانی دواتر لە یەک شوێن کۆبکەرەوە.',
        faqs: [['دەتوانم دۆخی داواکاری بگۆڕم؟', 'بەڵێ. دەتوانیت دۆخی داواکاری لە نێوان قۆناغەکانی چاوەڕوانی، پرۆسێسکردن، ناردن و تەواوبوون بگۆڕیت.'], ['دەتوانم هەڵوەشاندنەوە و گەڕاندنەوە بەڕێوەببەم؟', 'بەڵێ. ئەمانە بەشێکن لە پرۆسەی بەڕێوەبردنی داواکاری.']],
      },
      'product-management': {
        eyebrow: 'بەڕێوەبردنی بەرهەم', title: 'کاتەلۆگی بەرهەمەکانی فرۆشگاکەت ڕێکبخە.',
        intro: 'زانیاری ئەو بەرهەمانە بەڕێوەببە کە کڕیاران لە فرۆشگای ئۆنلاین دەیبینن. وردەکاری و نرخی بەرهەمەکان لەگەڵ کارە ڕۆژانەکانی فرۆشگا ڕێکبخە.',
        points: [
          ['بەڕێوەبردنی زانیاری بەرهەم', 'زانیاری پێویست بۆ ناساندنی بەرهەمەکان تۆمار و نوێ بکەرەوە.'],
          ['ڕێکخستنی نرخ', 'نرخە پەیوەندیدارەکانی بەرهەمەکانت بەڕێوەببە.'],
          ['هاوکاری لەگەڵ کۆگا', 'تۆماری بەرهەمەکان لەگەڵ ئامرازەکانی بەڕێوەبردنی بڕی کۆگا هاوتا ڕابگرە.'],
        ],
        closing: 'شوێنێکی ڕێکوپێک بۆ کاتەلۆگی فرۆشگاکەت.', closingText: 'زانیاری سەرەکی بەرهەمەکانت لە یەک شوێن ڕێکبخە.',
        faqs: [['دەتوانم زانیاری بەرهەم نوێ بکەمەوە؟', 'بەڵێ. زانیاری بەرهەمەکان لە شوێنی کاری فرۆشگاکەت بەڕێوەدەبرێن و نوێ دەکرێنەوە.'], ['ئایا بەڕێوەبردنی بەرهەم بە کۆگا پەیوەستە؟', 'تۆماری بەرهەمەکان لەگەڵ ئامرازەکانی بەدواداچوونی کۆگای بەردەست کار دەکەن.']],
      },
      'online-payments': {
        eyebrow: 'پارەدانی ئۆنلاین', title: 'دەروازەی پارەدانی کاروبارەکەت ببەستەوە.',
        intro: 'سلیاکارت پشتگیری لە بەستنەوەی فرۆشگاکەت بە دەروازەی پارەدانی لایەنی سێیەم دەکات. دابینکەرێکی پشتگیریکراو بەکاربهێنە بۆ وەرگرتنی پارەی ئۆنلاین.',
        points: [
          ['بەستنەوەی دەروازەی لایەنی سێیەم', 'دابینکەری پارەدانی پشتگیریکراو بە فرۆشگای سلیاکارتەوە ببەستە.'],
          ['هەڵبژاردنی دابینکەری گونجاو', 'لە نێوان دەروازە پارەدانە پشتگیریکراوەکانی بازاڕەکەت هەڵبژێرە.'],
          ['بەڕێوەبردنی کارەکانی فرۆشگا', 'فرۆشگا و داواکارییەکان لە سلیاکارت بەڕێوەببە؛ پرۆسێسکردنی پارەدان لەلایەن دابینکەری پەیوەستکراوەوە ئەنجام دەدرێت.'],
        ],
        closing: 'فرۆشگاکەت بە خزمەتگوزاری پارەدانەوە بەستراوەتەوە.', closingText: 'بەردەستبوونی دەروازەکان بە دابینکەرە پشتگیریکراوەکانی بازاڕەکەتەوە پەیوەستە.',
        faqs: [['ئایا سلیاکارت خۆی پرۆسێسکەری پارەدانە؟', 'نەخێر. سلیاکارت ڕێگە بە فرۆشیار دەدات دەروازەی پارەدانی لایەنی سێیەمی پشتگیریکراو ببەستێتەوە؛ دابینکەرەکە پارەدان پرۆسێس دەکات.'], ['ئایا کرێی دابینکەری پارەدان لە نرخەکانی سلیاکارتدایە؟', 'کرێی پرۆسێسکردنی پارەدان جیاوازە لە کرێی مامەڵەی سلیاکارت.']],
      },
    },
  },
} as const;

const icons = {
  'inventory-management': Boxes,
  'order-management': PackageCheck,
  'product-management': ShoppingBag,
  'online-payments': CreditCard,
};

export default function FeaturesPage({ locale, slug }: { locale: Locale; slug: FeatureSlug }) {
  const t = content[locale];
  const page = t.pages[slug];
  const rtl = locale !== 'en';
  const otherPages = featureSlugs.filter((item) => item !== slug);
  const Icon = icons[slug];
  const pageUrl = `https://selyacart.com/${locale}/features/${slug}`;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.intro,
    url: pageUrl,
    inLanguage: locale,
    isPartOf: { '@type': 'WebSite', name: 'SelyaCart', url: 'https://selyacart.com' },
    about: { '@type': 'Thing', name: page.eyebrow },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <main className={rtl ? 'site rtl features-page' : 'site features-page'} dir={rtl ? 'rtl' : 'ltr'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header className="site-header"><nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href={'/' + locale}><Logo /><span>Selya<span className="brand-accent">Cart</span></span></Link>
        <div className="features-nav"><Link href={'/' + locale}>{t.home}</Link><Link href={'/' + locale + '/pricing'}>{t.pricing}</Link></div>
      </nav></header>
      <section className="feature-hero container">
        <div className="feature-hero-copy">
          <div className="feature-breadcrumb"><Link href={'/' + locale}>{t.home}</Link><ArrowRight size={13} /><span>{t.nav}</span></div>
          <span className="section-eyebrow"><Sparkles size={14} />{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="feature-hero-actions"><Link className="button" href={'/' + locale + '/pricing'}>{t.cta}<ArrowUpRight size={16} /></Link><Link className="text-link" href={'/' + locale}>{t.home}<ArrowRight size={15} /></Link></div>
        </div>
        <div className="feature-hero-art"><div className="feature-art-glow" /><div className="feature-art-card"><span className="feature-art-icon"><Icon size={28} /></span><span className="feature-art-kicker">SELYACART</span><strong>{page.eyebrow}</strong><div className="feature-art-lines"><i /><i /><i /></div><div className="feature-art-check"><Check size={16} />{locale === 'fa' ? 'مدیریت در یک مکان' : locale === 'ar' ? 'الإدارة في مكان واحد' : locale === 'ku' ? 'بەڕێوەبردن لە یەک شوێن' : 'Managed in one place'}</div></div><div className="feature-art-orbit orbit-a" /><div className="feature-art-orbit orbit-b" /></div>
      </section>
      <section className="container feature-details">
        <div className="feature-section-heading"><span className="section-eyebrow">{page.eyebrow}</span><h2>{page.closing}</h2><p>{page.closingText}</p></div>
        <div className="feature-benefit-grid">{page.points.map(([title, description], index) => <article className="feature-benefit" key={title}><span className="feature-benefit-number">0{index + 1}</span><span className="feature-benefit-check"><Check size={16} /></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="feature-faq"><div className="container"><div className="feature-section-heading"><span className="section-eyebrow">FAQ</span><h2>{locale === 'fa' ? 'پاسخ پرسش‌های رایج' : locale === 'ar' ? 'إجابات عن الأسئلة الشائعة' : locale === 'ku' ? 'وەڵامی پرسیارە باوەکان' : 'Frequently asked questions'}</h2></div><div className="feature-faq-list">{page.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="container feature-related"><div><span className="section-eyebrow">{t.related}</span><h2>{locale === 'fa' ? 'ابزارهای بیشتر برای فروشگاه شما' : locale === 'ar' ? 'المزيد من الأدوات لمتجرك' : locale === 'ku' ? 'ئامرازی زیاتر بۆ فرۆشگاکەت' : 'More tools for your store'}</h2></div><div className="feature-related-links">{otherPages.map((item) => <Link key={item} href={'/' + locale + '/features/' + item}>{t.pages[item].eyebrow}<ArrowUpRight size={15} /></Link>)}</div></section>
      <section className="container feature-bottom-cta"><div><span className="section-eyebrow">SELYACART</span><h2>{locale === 'fa' ? 'فروشگاهتان را با سلیاکارت مدیریت کنید.' : locale === 'ar' ? 'أدر متجرك مع SelyaCart.' : locale === 'ku' ? 'فرۆشگاکەت بە سلیاکارت بەڕێوەببە.' : 'Bring your online store together with SelyaCart.'}</h2></div><Link className="button button-light" href={'/' + locale + '/pricing'}>{t.cta}<ArrowUpRight size={16} /></Link></section>
      <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} SelyaCart. {locale === 'fa' ? 'تمامی حقوق محفوظ است.' : locale === 'ar' ? 'جميع الحقوق محفوظة.' : locale === 'ku' ? 'هەموو مافەکان پارێزراون.' : 'All rights reserved.'}</span><Link href={'/' + locale}><ArrowLeft size={14} />{t.home}</Link></div></footer>
    </main>
  );
}
