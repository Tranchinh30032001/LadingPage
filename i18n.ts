import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from './i18n-config';

export default getRequestConfig(async ({ requestLocale }) => {
  // Validate that the incoming `locale` parameter is valid
  const locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    notFound();
  }

  // Load main messages
  const messages = (await import(`./messages/${locale}.json`)).default;

  // Load services messages
  const servicesMessages = (await import(`./messages/services-${locale}.json`)).default;

  return {
    locale,
    messages: {
      ...messages,
      services: servicesMessages
    },
  };
});
