import type { Locale } from '@/i18n-config';

// Type definition for message dictionary structure
export type Messages = typeof import('@/messages/en.json');

// Helper type for nested keys (e.g., "home.hero.title")
export type MessageKeys = keyof Messages;

// Locale parameter type for pages
export interface LocaleParams {
  params: Promise<{
    locale: Locale;
  }>;
}
