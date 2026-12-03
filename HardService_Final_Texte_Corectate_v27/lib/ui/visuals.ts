import type {Locale} from '@/lib/i18n';

/** Textele scurte de sub capturile de ecran din prima pagină și din paginile de servicii. */
export type VisualText = {
  real: string;        // captură reală din platformă
  demo: string;        // reprezentare orientativă, cu date demonstrative
  heroCaption: string;
  admin: string;       // panou de administrare
  ourSite: string;     // site realizat de noi
};

const TEXT: Record<Locale, VisualText> = {
  ro: {real: 'Captură reală', demo: 'Reprezentare orientativă', heroCaption: 'Campanii administrate de noi: apeluri, cereri de ofertă, rezervări și vânzări', admin: 'Panou de administrare', ourSite: 'realizat de noi'},
  en: {real: 'Real screenshot', demo: 'Indicative representation', heroCaption: 'Campaigns we manage: calls, quote requests, bookings and sales', admin: 'Admin panel', ourSite: 'built by us'},
  es: {real: 'Captura real', demo: 'Representación orientativa', heroCaption: 'Campañas que gestionamos: llamadas, solicitudes de presupuesto, reservas y ventas', admin: 'Panel de administración', ourSite: 'creado por nosotros'},
  it: {real: 'Screenshot reale', demo: 'Rappresentazione indicativa', heroCaption: 'Campagne che gestiamo: chiamate, richieste di preventivo, prenotazioni e vendite', admin: 'Pannello di amministrazione', ourSite: 'realizzato da noi'},
  ru: {real: 'Реальный скриншот', demo: 'Ориентировочное представление', heroCaption: 'Кампании, которые мы ведём: звонки, заявки, бронирования и продажи', admin: 'Панель администратора', ourSite: 'создан нами'},
};

export function getVisualText(locale: Locale): VisualText {
  return TEXT[locale] ?? TEXT.ro;
}
