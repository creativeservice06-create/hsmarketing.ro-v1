/**
 * Numele serviciilor pe limbi, pentru componentele care rulează în browser (meniu, formular).
 * Se păstrează separat ca să nu încărcăm în browser tot conținutul paginilor de servicii.
 * Trebuie să corespundă câmpului `name` din lib/site.ts și lib/content/{en,es,it}/services.ts.
 */
import {SERVICES} from '@/lib/site';
import {SERVICE_IDS, type Locale, type ServiceId} from '@/lib/i18n';

const ro = Object.fromEntries(SERVICES.map(s => [s.slug, s.name])) as Record<ServiceId, string>;

const NAMES: Record<Locale, Record<ServiceId, string>> = {
  ro,
  en: {'google-ads': 'Google Ads', 'facebook-instagram-ads': 'Facebook & Instagram Ads', 'tiktok-ads': 'TikTok Ads', 'creare-site': 'Website design', 'magazin-online': 'Online stores', 'tracking-conversii': 'Conversion tracking', 'seo-tehnic': 'Technical SEO'},
  es: {'google-ads': 'Google Ads', 'facebook-instagram-ads': 'Facebook & Instagram Ads', 'tiktok-ads': 'TikTok Ads', 'creare-site': 'Diseño web', 'magazin-online': 'Tiendas online', 'tracking-conversii': 'Seguimiento de conversiones', 'seo-tehnic': 'SEO técnico'},
  ru: {'google-ads': 'Google Ads', 'facebook-instagram-ads': 'Реклама в Facebook и Instagram', 'tiktok-ads': 'TikTok Ads', 'creare-site': 'Создание сайтов', 'magazin-online': 'Интернет-магазины', 'tracking-conversii': 'Отслеживание конверсий', 'seo-tehnic': 'Техническое SEO'},
  it: {'google-ads': 'Google Ads', 'facebook-instagram-ads': 'Facebook & Instagram Ads', 'tiktok-ads': 'TikTok Ads', 'creare-site': 'Realizzazione siti web', 'magazin-online': 'Negozi online', 'tracking-conversii': 'Tracciamento conversioni', 'seo-tehnic': 'SEO tecnica'},
};

export function serviceList(locale: Locale): {slug: ServiceId; name: string}[] {
  return SERVICE_IDS.map(id => ({slug: id, name: NAMES[locale][id]}));
}
