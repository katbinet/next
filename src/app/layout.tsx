import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ClientLayout from "@/components/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Next.js & Tailwind CSS - شركة كاتبي للحلول الرقمية',
  description: 'اكتشف قوة Next.js و Tailwind CSS مع شركة كاتبي للحلول الرقمية. نقدم حلول تطوير ويب متطورة وسريعة باستخدام أحدث التقنيات.',
  keywords: 'Next.js, Tailwind CSS, React, تطوير الويب, JavaScript, TypeScript, CSS, Frontend, تطوير المواقع, شركة كاتبي, كاتبي للحلول الرقمية',
  authors: [{ name: 'شركة كاتبي للحلول الرقمية' }],
  creator: 'شركة كاتبي للحلول الرقمية',
  publisher: 'Katbi Digital Solutions',
  robots: 'index, follow',
  openGraph: {
    title: 'Next.js & Tailwind CSS - شركة كاتبي للحلول الرقمية',
    description: 'اكتشف قوة Next.js و Tailwind CSS مع شركة كاتبي للحلول الرقمية',
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next.js & Tailwind CSS - شركة كاتبي للحلول الرقمية',
    description: 'اكتشف قوة Next.js و Tailwind CSS مع شركة كاتبي للحلول الرقمية',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}
