import { defineRouting } from 'next-intl/routing';


export type Locale = 'en' | 'ar' | 'fr' | 'hi' | 'zh' | 'de' | 'es' | 'tr' | 'ru' | 'it' | 'pt';


export const locales = [
    'en',
    'ar',
    'fr',
    'hi',
    'zh',
    'de',
    'es',
    'tr',
    'ru',
    'it',
    'pt',] as const;

export const defaultLocale = 'en' as const;
export const localePrefix = 'always';


export const routing = defineRouting({ locales, defaultLocale, localePrefix });


export function isValidLocale(locale: string): locale is Locale {
    return (locales as readonly string[]).includes(locale);
}

export const routingConfig = {
    locales,
    defaultLocale,
    localePrefix,
} as const