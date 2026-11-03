import deepmerge from 'deepmerge';
import * as rootParams from 'next/root-params';
import type { AbstractIntlMessages } from 'next-intl';
import { defaultLocale, routing, type Locale } from './routing';
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';

function sanitizeMessages(messages: Record<string, unknown>): AbstractIntlMessages {
    return Object.fromEntries(
        Object.entries(messages)
            .filter(([, value]) => value !== undefined && value !== null).map(([key, value]) => [
                key,
                isPlainObject(value)
                    ? sanitizeMessages(value)
                    : value
            ])
    ) as AbstractIntlMessages

}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return (
        value != null &&
        typeof value == 'object' &&
        !Array.isArray(value)
    )

}
const mergeOption: deepmerge.Options = {
    customMerge: () => {
        return (enValue, localeValue) => {
            // Merge nested objects recursively
            if (
                isPlainObject(enValue) &&
                isPlainObject(localeValue)
            )
                return deepmerge(enValue, localeValue, mergeOption)
            // Preserve English when the value shapes conflict
            if (
                isPlainObject(enValue) !==
                isPlainObject(localeValue)

            ) {
                return enValue
            }
            // If types are different, keep the English value
            if (
                Array.isArray(enValue) !==
                Array.isArray(localeValue)
            ) {
                return enValue
            }
            // If types are different, keep the English value
            if (typeof enValue !== typeof localeValue) {
                return enValue
            }
            // Otherwise, prefer the locale value
            return localeValue
        }
    }
}



export default getRequestConfig(async ({ locale }) => {

    let resolvedLocale = await locale;
    if (!resolvedLocale) {
        const routeLocale = await rootParams.locale();
        if (!hasLocale(routing.locales, routeLocale)) {
            notFound();
        }
        resolvedLocale = routeLocale;

    }
    if (!hasLocale(routing.locales, resolvedLocale)) {
        notFound()
    }
    const selectedLocale: Locale = resolvedLocale
    try {
        const englishMessages = (await (import(`../../messages/en.json`))).default
        const localeMessages =
            selectedLocale === defaultLocale
                ? {}
                : (await (import(`../../messages/${selectedLocale}.json`))).default

        const mergedMessages = deepmerge(englishMessages, localeMessages, mergeOption)
        const messages = sanitizeMessages(mergedMessages as Record<string, unknown>)
        return {
            messages,
            locale: selectedLocale
        }
    } catch (error) {
        console.error(`Failed to load ${selectedLocale}`, error);
        try {
            const enMessages = (await (import(`../../messages/en.json`))).default
            return {
                locale: defaultLocale,
                messages: sanitizeMessages(enMessages as Record<string, unknown>),
            }

        } catch (fallbackError) {
            console.error('Failed to load messages:', fallbackError);
            throw fallbackError;
            return {
                locale: defaultLocale,
                messages: {}
            }
        }
    }



});