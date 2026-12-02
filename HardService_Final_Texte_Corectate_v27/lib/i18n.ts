/**
 * Configurarea limbilor site-ului.
 * - Româna rămâne limba principală, la URL-urile existente (fără prefix).
 * - Engleza, spaniola și italiana sunt publicate sub /en/, /es/ și /it/,
 *   cu URL-uri traduse pentru paginile de servicii și paginile statice.
 */
import type {Metadata} from 'next';
import {SITE} from '@/lib/site';

export const LOCALES = ['ro', 'en', 'es', 'it', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ro';

export const LOCALE_META: Record<Locale, {label: string; name: string; og: string; schema: string}> = {
  ro: {label: 'RO', name: 'Română', og: 'ro_RO', schema: 'ro-RO'},
  en: {label: 'EN', name: 'English', og: 'en_GB', schema: 'en'},
  es: {label: 'ES', name: 'Español', og: 'es_ES', schema: 'es'},
  it: {label: 'IT', name: 'Italiano', og: 'it_IT', schema: 'it'},
  ru: {label: 'RU', name: 'Русский', og: 'ru_RU', schema: 'ru'},
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const SERVICE_IDS = [
  'google-ads',
  'facebook-instagram-ads',
  'tiktok-ads',
  'creare-site',
  'magazin-online',
  'tracking-conversii',
  'seo-tehnic',
] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

/** URL-ul fiecărui serviciu în fiecare limbă. Cheia este slug-ul românesc existent. */
export const SERVICE_SLUGS: Record<Locale, Record<ServiceId, string>> = {
  ro: {
    'google-ads': 'google-ads',
    'facebook-instagram-ads': 'facebook-instagram-ads',
    'tiktok-ads': 'tiktok-ads',
    'creare-site': 'creare-site',
    'magazin-online': 'magazin-online',
    'tracking-conversii': 'tracking-conversii',
    'seo-tehnic': 'seo-tehnic',
  },
  en: {
    'google-ads': 'google-ads',
    'facebook-instagram-ads': 'facebook-instagram-ads',
    'tiktok-ads': 'tiktok-ads',
    'creare-site': 'website-design',
    'magazin-online': 'online-store',
    'tracking-conversii': 'conversion-tracking',
    'seo-tehnic': 'technical-seo',
  },
  es: {
    'google-ads': 'google-ads',
    'facebook-instagram-ads': 'facebook-instagram-ads',
    'tiktok-ads': 'tiktok-ads',
    'creare-site': 'diseno-web',
    'magazin-online': 'tienda-online',
    'tracking-conversii': 'seguimiento-conversiones',
    'seo-tehnic': 'seo-tecnico',
  },
  it: {
    'google-ads': 'google-ads',
    'facebook-instagram-ads': 'facebook-instagram-ads',
    'tiktok-ads': 'tiktok-ads',
    'creare-site': 'realizzazione-siti-web',
    'magazin-online': 'negozio-online',
    'tracking-conversii': 'tracciamento-conversioni',
    'seo-tehnic': 'seo-tecnico',
  },
  ru: {
    'google-ads': 'google-ads',
    'facebook-instagram-ads': 'facebook-instagram-ads',
    'tiktok-ads': 'tiktok-ads',
    'creare-site': 'sozdanie-saytov',
    'magazin-online': 'internet-magazin',
    'tracking-conversii': 'otslezhivanie-konversiy',
    'seo-tehnic': 'tehnicheskoe-seo',
  },
};

export type PageKey = 'home' | 'contact' | 'privacy' | 'cookies';
type StaticPageKey = Exclude<PageKey, 'home'>;

export const PAGE_SLUGS: Record<Locale, Record<StaticPageKey, string>> = {
  ro: {contact: 'contact', privacy: 'politica-confidentialitate', cookies: 'politica-cookie-uri'},
  en: {contact: 'contact', privacy: 'privacy-policy', cookies: 'cookie-policy'},
  es: {contact: 'contacto', privacy: 'politica-de-privacidad', cookies: 'politica-de-cookies'},
  it: {contact: 'contatti', privacy: 'informativa-privacy', cookies: 'informativa-cookie'},
  ru: {contact: 'kontakty', privacy: 'politika-konfidencialnosti', cookies: 'politika-cookie'},
};

export type RouteRef = {kind: 'page'; key: PageKey} | {kind: 'service'; id: ServiceId};

const prefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`);

/** Pagina principală, opțional cu o ancoră: homePath('en', '#faq') → /en/#faq */
export function homePath(locale: Locale, hash = '') {
  return `${prefix(locale)}/${hash}`;
}

export function pagePath(locale: Locale, key: PageKey, hash = '') {
  if (key === 'home') return homePath(locale, hash);
  return `${prefix(locale)}/${PAGE_SLUGS[locale][key]}/${hash}`;
}

export function servicePath(locale: Locale, id: string, hash = '') {
  const slug = SERVICE_SLUGS[locale][id as ServiceId] ?? id;
  return `${prefix(locale)}/${slug}/${hash}`;
}

export function routePath(locale: Locale, ref: RouteRef) {
  return ref.kind === 'page' ? pagePath(locale, ref.key) : servicePath(locale, ref.id);
}

export function serviceIdFromSlug(locale: Locale, slug: string): ServiceId | undefined {
  return SERVICE_IDS.find(id => SERVICE_SLUGS[locale][id] === slug);
}

export function localeFromPath(pathname: string | null | undefined): Locale {
  const first = (pathname || '/').split('/').filter(Boolean)[0] || '';
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** Recunoaște pagina curentă, pentru comutatorul de limbă. */
export function parsePath(pathname: string | null | undefined): {locale: Locale; ref: RouteRef | null} {
  const locale = localeFromPath(pathname);
  const parts = (pathname || '/').split('/').filter(Boolean);
  const rest = locale === DEFAULT_LOCALE ? parts : parts.slice(1);
  if (rest.length === 0) return {locale, ref: {kind: 'page', key: 'home'}};
  if (rest.length > 1) return {locale, ref: null};
  const slug = decodeURIComponent(rest[0]);
  const page = (Object.keys(PAGE_SLUGS[locale]) as StaticPageKey[]).find(key => PAGE_SLUGS[locale][key] === slug);
  if (page) return {locale, ref: {kind: 'page', key: page}};
  const id = serviceIdFromSlug(locale, slug);
  if (id) return {locale, ref: {kind: 'service', id}};
  return {locale, ref: null};
}

/** Adresa echivalentă a paginii curente în altă limbă (sau pagina principală, dacă nu există). */
export function switchLocalePath(pathname: string | null | undefined, target: Locale) {
  const {ref} = parsePath(pathname);
  return ref ? routePath(target, ref) : homePath(target);
}

/** hreflang pentru metadata: toate versiunile paginii + x-default (româna). */
export function languageAlternates(ref: RouteRef): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) languages[locale] = `${SITE.url}${routePath(locale, ref)}`;
  languages['x-default'] = `${SITE.url}${routePath(DEFAULT_LOCALE, ref)}`;
  return languages;
}

/** Metadata completă pentru paginile în engleză, spaniolă și italiană. */
export function localizedMetadata({
  locale,
  ref,
  title,
  description,
  image = '/og-hard-service-v3.jpg',
  imageAlt,
}: {
  locale: Locale;
  ref: RouteRef;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const path = routePath(locale, ref);
  return {
    title: {absolute: title},
    description,
    alternates: {canonical: path, languages: languageAlternates(ref)},
    openGraph: {
      type: 'website',
      locale: LOCALE_META[locale].og,
      alternateLocale: LOCALES.filter(l => l !== locale).map(l => LOCALE_META[l].og),
      siteName: SITE.name,
      url: `${SITE.url}${path}`,
      title,
      description,
      images: [{url: image, width: 1200, height: 630, alt: imageAlt || title}],
    },
    twitter: {card: 'summary_large_image', images: [image]},
  };
}
