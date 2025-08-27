'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import FAQItem from '@/components/FAQItem';
import Image from 'next/image';

export default function Home() {
  const { t, language } = useLanguage();

  const handleGetStarted = () => {
    // التمرير إلى قسم Next.js
    const nextjsSection = document.querySelector('#nextjs-section');
    if (nextjsSection) {
      nextjsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLearnMore = () => {
    // التمرير إلى قسم المقارنة
    const comparisonSection = document.querySelector('#comparison-section');
    if (comparisonSection) {
      comparisonSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={25}
            priority
          />
          <span className="text-2xl font-bold text-gray-800 dark:text-white">+</span>
          <div className="text-xl font-bold text-blue-600 dark:text-blue-400">Tailwind</div>
        </div>
        <LanguageSwitcher />
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight animate-fadeInDown">
          {t('hero.title')}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fadeInUp">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp" style={{animationDelay: '0.3s'}}>
          <button 
            onClick={handleGetStarted}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover-lift hover-glow cursor-pointer"
          >
            {t('hero.cta')}
          </button>
          <button 
            onClick={handleLearnMore}
            className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover-lift cursor-pointer"
          >
            {t('hero.learn')}
          </button>
        </div>
      </section>

      {/* Next.js Benefits */}
      <section id="nextjs-section" className="bg-white dark:bg-gray-800 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 gradient-text">
            {t('nextjs.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-all duration-200 hover-lift animate-fadeInUp">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('nextjs.performance.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('nextjs.performance.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('nextjs.seo.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('nextjs.seo.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('nextjs.developer.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('nextjs.developer.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('nextjs.deployment.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('nextjs.deployment.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tailwind CSS Benefits */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 gradient-text">
            {t('tailwind.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-200 hover-lift animate-fadeInUp">
              <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('tailwind.utility.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('tailwind.utility.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('tailwind.responsive.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('tailwind.responsive.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('tailwind.customizable.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('tailwind.customizable.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('tailwind.performance.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('tailwind.performance.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison-section" className="bg-white dark:bg-gray-800 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 gradient-text animate-fadeInDown">
             {t('comparison.title')}
           </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg hover-lift animate-fadeInUp">
              <thead className="bg-gray-100 dark:bg-gray-600">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center text-gray-900 dark:text-white font-semibold">{t('comparison.nextjs')}</th>
                  <th className="px-6 py-4 text-center text-gray-900 dark:text-white font-semibold">{t('comparison.react')}</th>
                  <th className="px-6 py-4 text-center text-gray-900 dark:text-white font-semibold">{t('comparison.vue')}</th>
                  <th className="px-6 py-4 text-center text-gray-900 dark:text-white font-semibold">{t('comparison.angular')}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{t('comparison.ssr')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{t('comparison.ssg')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                  <td className="px-6 py-4 text-center text-red-600 dark:text-red-400">✗ {t('comparison.no')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{t('comparison.performance')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{t('comparison.seo')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                  <td className="px-6 py-4 text-center text-red-600 dark:text-red-400">✗ {t('comparison.no')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{t('comparison.deployment')}</td>
                  <td className="px-6 py-4 text-center text-green-600 dark:text-green-400 font-semibold">✓ {t('comparison.yes')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                  <td className="px-6 py-4 text-center text-yellow-600 dark:text-yellow-400">{t('comparison.limited')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>



      {/* Use Cases Section */}
      <section className="bg-white dark:bg-gray-800 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            {t('usecases.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-all duration-200 hover:scale-105">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('usecases.ecommerce.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('usecases.ecommerce.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-all duration-200 hover:scale-105">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('usecases.blog.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('usecases.blog.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-all duration-200 hover:scale-105">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('usecases.dashboard.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('usecases.dashboard.desc')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-700 hover:shadow-lg transition-all duration-200 hover:scale-105">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6M8 8v6a2 2 0 002 2h4a2 2 0 002-2V8M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2M8 8H6a2 2 0 00-2 2v6a2 2 0 002 2h2m8-8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {t('usecases.portfolio.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('usecases.portfolio.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 gradient-text animate-fadeInDown">
            {t('faq.title')}
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <FAQItem question={t('faq.q1')} answer={t('faq.a1')} />
            <FAQItem question={t('faq.q2')} answer={t('faq.a2')} />
            <FAQItem question={t('faq.q3')} answer={t('faq.a3')} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 gradient-text animate-fadeInDown">
            {t('contact.title')}
          </h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              {t('contact.subtitle')}
            </p>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover-lift animate-fadeInUp">
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-lg text-gray-700 dark:text-gray-300">{t('contact.phone')}</span>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-lg text-gray-700 dark:text-gray-300">{t('contact.email')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4">
            <p className="text-gray-400">
              {t('footer.company')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8">
              <span className="text-gray-400">{t('footer.phone')}</span>
              <span className="text-gray-400">{t('footer.email')}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
