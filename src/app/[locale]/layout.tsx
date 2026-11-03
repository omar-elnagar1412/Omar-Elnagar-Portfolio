import React from "react";
import type { Metadata } from "next";
import { locales, type Locale } from '@/i18n/routing';

import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/provider/theme-Provider";
import "./globals.css";
import { getLocale , getMessages, getTranslations  } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

interface Props {
   children: React.ReactNode;
  params:{locale:Locale}
}
export async  function generateMetadata ( {params}: Props ):Promise<Metadata> { 
  const {locale} = await params
  const [t] = await Promise.all([getTranslations({locale})])
  
return {
  
  title: t('ignoZwRUd24w52yQlKUlx'),
  description:
    t('tT4iFs26SrCzXSjYDzfDM'),
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Omar Elnagar",
    "Travolic",
    "Web Developer",
  ],
  authors: [{ name: "Omar Elnagar" }],
  creator: "Omar Elnagar",
  openGraph: {
    title: t('ignoZwRUd24w52yQlKUlx'),
    description:
      t('tT4iFs26SrCzXSjYDzfDM'),
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: t('ignoZwRUd24w52yQlKUlx'),
    description:
      t('tT4iFs26SrCzXSjYDzfDM'),
  },
  robots: {
    index: true,
    follow: true,
  },
};
}
export async function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale()
  const messages = await getMessages()
  const dir = locale === 'ar' ? 'rtl' : 'ltr'
  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={` h-full`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider
        locale={locale}
        messages={messages}
        >

        
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
