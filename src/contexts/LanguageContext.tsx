'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.benefits': 'Benefits',
    'nav.features': 'Features',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Build Modern Websites with Next.js & Tailwind CSS',
    'hero.subtitle': 'Discover the power of combining Next.js and Tailwind CSS for creating fast, responsive, and beautiful web applications.',
    'hero.cta': 'Get Started',
    'hero.learn': 'Learn More',
    
    // Next.js Benefits
    'nextjs.title': 'Why Choose Next.js?',
    'nextjs.performance.title': 'Superior Performance',
    'nextjs.performance.desc': 'Built-in optimizations, automatic code splitting, and server-side rendering for lightning-fast websites.',
    'nextjs.seo.title': 'SEO Optimized',
    'nextjs.seo.desc': 'Server-side rendering and static generation ensure your content is crawlable and ranks well in search engines.',
    'nextjs.developer.title': 'Developer Experience',
    'nextjs.developer.desc': 'Hot reloading, TypeScript support, and excellent tooling make development a breeze.',
    'nextjs.deployment.title': 'Easy Deployment',
    'nextjs.deployment.desc': 'Deploy anywhere with zero configuration. Vercel, Netlify, or any hosting platform.',
    
    // Tailwind Benefits
    'tailwind.title': 'Why Choose Tailwind CSS?',
    'tailwind.utility.title': 'Utility-First Approach',
    'tailwind.utility.desc': 'Build custom designs without writing custom CSS. Compose beautiful interfaces with utility classes.',
    'tailwind.responsive.title': 'Responsive Design',
    'tailwind.responsive.desc': 'Mobile-first responsive design system with intuitive breakpoint prefixes.',
    'tailwind.customizable.title': 'Highly Customizable',
    'tailwind.customizable.desc': 'Customize every aspect of your design system with configuration files and CSS variables.',
    'tailwind.performance.title': 'Optimized Bundle',
    'tailwind.performance.desc': 'Automatic purging removes unused styles, resulting in minimal CSS bundle sizes.',
    
    // Comparison Section
    'comparison.title': 'Next.js vs Other Frameworks',
    'comparison.nextjs': 'Next.js',
    'comparison.react': 'React',
    'comparison.vue': 'Vue.js',
    'comparison.angular': 'Angular',
    'comparison.ssr': 'Server-Side Rendering',
    'comparison.ssg': 'Static Site Generation',
    'comparison.performance': 'Performance Optimization',
    'comparison.seo': 'SEO Ready',
    'comparison.deployment': 'Easy Deployment',
    'comparison.yes': 'Yes',
    'comparison.no': 'No',
    'comparison.limited': 'Limited',
    

    
    // Use Cases Section
    'usecases.title': 'Real-World Examples',
    'usecases.ecommerce.title': 'E-commerce Platforms',
    'usecases.ecommerce.desc': 'Build fast, SEO-optimized online stores with server-side rendering and dynamic routing.',
    'usecases.blog.title': 'Content Management',
    'usecases.blog.desc': 'Create blazing-fast blogs and CMS with static generation and incremental regeneration.',
    'usecases.dashboard.title': 'Admin Dashboards',
    'usecases.dashboard.desc': 'Develop responsive, interactive dashboards with real-time data and beautiful UI components.',
    'usecases.portfolio.title': 'Portfolio Websites',
    'usecases.portfolio.desc': 'Showcase your work with stunning, fast-loading portfolio sites that rank well in search engines.',
    
    // FAQ Section
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'What makes Next.js so powerful?',
    'faq.a1': 'Next.js offers enterprise-grade features like advanced SSR, automatic optimizations, and superior performance capabilities.',
    'faq.q2': 'Can I use Tailwind CSS with other frameworks?',
    'faq.a2': 'Absolutely! Tailwind CSS works with any framework including Vue, Angular, and vanilla HTML.',
    'faq.q3': 'What about browser support?',
    'faq.a3': 'Next.js supports all modern browsers and provides polyfills for older browsers when needed.',
    'contact.phone': 'Phone: 0505733543',
    'contact.email': 'Email: support@katbi.net',
    
    // Contact Section
    'contact.title': 'Get Started Today',
    'contact.subtitle': 'Ready to build amazing websites? Contact us for guidance and support.',

    
    // Footer
    'footer.built': 'Built with Next.js & Tailwind CSS',
    'footer.year': '2024',
    'footer.company': '© 2024 Katbi Digital Solutions. All rights reserved.',
    'footer.phone': 'Phone: 0505733543',
    'footer.email': 'Email: support@katbi.net'
  },
  ar: {
    // Navigation
    'nav.benefits': 'المزايا',
    'nav.features': 'الميزات',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'ابني مواقع ويب حديثة باستخدام Next.js و Tailwind CSS',
    'hero.subtitle': 'اكتشف قوة دمج Next.js و Tailwind CSS لإنشاء تطبيقات ويب سريعة ومتجاوبة وجميلة.',
    'hero.cta': 'ابدأ الآن',
    'hero.learn': 'تعلم المزيد',
    
    // Next.js Benefits
    'nextjs.title': 'لماذا تختار Next.js؟',
    'nextjs.performance.title': 'أداء متفوق',
    'nextjs.performance.desc': 'تحسينات مدمجة وتقسيم تلقائي للكود وعرض من جانب الخادم لمواقع ويب سريعة البرق.',
    'nextjs.seo.title': 'محسن لمحركات البحث',
    'nextjs.seo.desc': 'العرض من جانب الخادم والتوليد الثابت يضمنان أن المحتوى قابل للفهرسة ويحتل مرتبة جيدة في محركات البحث.',
    'nextjs.developer.title': 'تجربة المطور',
    'nextjs.developer.desc': 'إعادة التحميل السريع ودعم TypeScript والأدوات الممتازة تجعل التطوير سهلاً.',
    'nextjs.deployment.title': 'نشر سهل',
    'nextjs.deployment.desc': 'انشر في أي مكان بدون تكوين. Vercel أو Netlify أو أي منصة استضافة.',
    
    // Tailwind Benefits
    'tailwind.title': 'لماذا تختار Tailwind CSS؟',
    'tailwind.utility.title': 'نهج الأدوات المساعدة أولاً',
    'tailwind.utility.desc': 'ابني تصاميم مخصصة بدون كتابة CSS مخصص. اكتب واجهات جميلة باستخدام فئات الأدوات المساعدة.',
    'tailwind.responsive.title': 'تصميم متجاوب',
    'tailwind.responsive.desc': 'نظام تصميم متجاوب يعطي الأولوية للهاتف المحمول مع بادئات نقاط التوقف البديهية.',
    'tailwind.customizable.title': 'قابل للتخصيص بدرجة عالية',
    'tailwind.customizable.desc': 'خصص كل جانب من جوانب نظام التصميم الخاص بك باستخدام ملفات التكوين ومتغيرات CSS.',
    'tailwind.performance.title': 'حزمة محسنة',
    'tailwind.performance.desc': 'التطهير التلقائي يزيل الأنماط غير المستخدمة، مما يؤدي إلى أحجام حزم CSS صغيرة.',
    
    // Comparison Section
    'comparison.title': 'Next.js مقابل الأطر الأخرى',
    'comparison.nextjs': 'Next.js',
    'comparison.react': 'React',
    'comparison.vue': 'Vue.js',
    'comparison.angular': 'Angular',
    'comparison.ssr': 'العرض من جانب الخادم',
    'comparison.ssg': 'توليد المواقع الثابتة',
    'comparison.performance': 'تحسين الأداء',
    'comparison.seo': 'جاهز لمحركات البحث',
    'comparison.deployment': 'نشر سهل',
    'comparison.yes': 'نعم',
    'comparison.no': 'لا',
    'comparison.limited': 'محدود',
    

    
    // Use Cases Section
    'usecases.title': 'أمثلة من العالم الحقيقي',
    'usecases.ecommerce.title': 'منصات التجارة الإلكترونية',
    'usecases.ecommerce.desc': 'ابني متاجر إلكترونية سريعة ومحسنة لمحركات البحث مع العرض من جانب الخادم والتوجيه الديناميكي.',
    'usecases.blog.title': 'إدارة المحتوى',
    'usecases.blog.desc': 'أنشئ مدونات وأنظمة إدارة محتوى سريعة البرق مع التوليد الثابت والتجديد التدريجي.',
    'usecases.dashboard.title': 'لوحات تحكم الإدارة',
    'usecases.dashboard.desc': 'طور لوحات تحكم متجاوبة وتفاعلية مع بيانات في الوقت الفعلي ومكونات واجهة مستخدم جميلة.',
    'usecases.portfolio.title': 'مواقع المحافظ',
    'usecases.portfolio.desc': 'اعرض أعمالك بمواقع محافظ مذهلة وسريعة التحميل تحتل مرتبة جيدة في محركات البحث.',
    
    // FAQ Section
    'faq.title': 'الأسئلة الشائعة',
    'faq.q1': 'ما الذي يجعل Next.js قوياً جداً؟',
    'faq.a1': 'Next.js يوفر ميزات على مستوى المؤسسات مثل SSR المتقدم والتحسينات التلقائية وقدرات الأداء المتفوقة.',
    'faq.q2': 'هل يمكنني استخدام Tailwind CSS مع أطر أخرى؟',
    'faq.a2': 'بالطبع! Tailwind CSS يعمل مع أي إطار عمل بما في ذلك Vue و Angular و HTML العادي.',
    'faq.q3': 'ماذا عن دعم المتصفحات؟',
    'faq.a3': 'Next.js يدعم جميع المتصفحات الحديثة ويوفر polyfills للمتصفحات الأقدم عند الحاجة.',
    'contact.phone': 'الهاتف: 0505733543',
    'contact.email': 'البريد الإلكتروني: support@katbi.net',
    
    // Contact Section
    'contact.title': 'ابدأ اليوم',
    'contact.subtitle': 'مستعد لبناء مواقع ويب مذهلة؟ اتصل بنا للحصول على التوجيه والدعم.',

    
    // Footer
    'footer.built': 'مبني باستخدام Next.js و Tailwind CSS',
    'footer.year': '٢٠٢٤',
    'footer.company': '© ٢٠٢٤ شركة كاتبي للحلول الرقمية. جميع الحقوق محفوظة.',
    'footer.phone': 'الهاتف: 0505733543',
    'footer.email': 'البريد الإلكتروني: support@katbi.net'
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}