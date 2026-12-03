import type {Locale} from '@/lib/i18n';

/** Textele scurte de sub capturile de ecran din prima pagină și din paginile de servicii. */
export type VisualText = {
  real: string;        // captură reală din platformă
  demo: string;        // reprezentare orientativă, cu date demonstrative
  heroCaption: string;
  admin: string;       // panou de administrare
  ourSite: string;     // site realizat de noi
  hero: HeroText;
};

/** Panoul orientativ de pe prima pagină (rezultate + schiță de flux). */
export type HeroText = {
  title: string; period: string; live: string;
  k1: string; k2: string; k2v: string; k3: string; k4: string;
  noteA: string; noteB: string;
  channels: string; organic: string;
  funnel: string; f1: string; f2: string; f3: string;
  toast1: string; toast1s: string; toast2: string; toast2s: string;
  flow: [string, string, string, string];
};

const TEXT: Record<Locale, VisualText> = {
  ro: {real: 'Captură reală', demo: 'Reprezentare orientativă', heroCaption: 'Campanii administrate de noi: apeluri, cereri de ofertă, rezervări și vânzări', admin: 'Panou de administrare', ourSite: 'realizat de noi', hero: {title: "Rezultate campanii", period: "Ultimele 30 de zile", live: "Live", k1: "Apeluri și cereri", k2: "Cost per rezultat", k2v: "13,40 lei", k3: "ROAS magazine", k4: "Rată de conversie", noteA: "Campanie nouă", noteB: "Optimizare", channels: "Rezultate pe canale", organic: "Organic", funnel: "Pâlnie de conversie", f1: "Vizitatori", f2: "Lead-uri", f3: "Clienți", toast1: "Apel nou", toast1s: "Google Ads · acum 2 min", toast2: "Cerere de ofertă", toast2s: "Meta Ads · acum 5 min", flow: ["Reclamă", "Site", "Tracking", "Client"]}},
  en: {real: 'Real screenshot', demo: 'Indicative representation', heroCaption: 'Campaigns we manage: calls, quote requests, bookings and sales', admin: 'Admin panel', ourSite: 'built by us', hero: {title: "Campaign results", period: "Last 30 days", live: "Live", k1: "Calls & enquiries", k2: "Cost per result", k2v: "£2.40", k3: "Store ROAS", k4: "Conversion rate", noteA: "New campaign", noteB: "Optimisation", channels: "Results by channel", organic: "Organic", funnel: "Conversion funnel", f1: "Visitors", f2: "Leads", f3: "Customers", toast1: "New call", toast1s: "Google Ads · 2 min ago", toast2: "Quote request", toast2s: "Meta Ads · 5 min ago", flow: ["Ad", "Website", "Tracking", "Customer"]}},
  es: {real: 'Captura real', demo: 'Representación orientativa', heroCaption: 'Campañas que gestionamos: llamadas, solicitudes de presupuesto, reservas y ventas', admin: 'Panel de administración', ourSite: 'creado por nosotros', hero: {title: "Resultados de campañas", period: "Últimos 30 días", live: "En vivo", k1: "Llamadas y solicitudes", k2: "Coste por resultado", k2v: "2,70 €", k3: "ROAS tiendas", k4: "Tasa de conversión", noteA: "Nueva campaña", noteB: "Optimización", channels: "Resultados por canal", organic: "Orgánico", funnel: "Embudo de conversión", f1: "Visitantes", f2: "Leads", f3: "Clientes", toast1: "Nueva llamada", toast1s: "Google Ads · hace 2 min", toast2: "Solicitud de presupuesto", toast2s: "Meta Ads · hace 5 min", flow: ["Anuncio", "Web", "Medición", "Cliente"]}},
  it: {real: 'Screenshot reale', demo: 'Rappresentazione indicativa', heroCaption: 'Campagne che gestiamo: chiamate, richieste di preventivo, prenotazioni e vendite', admin: 'Pannello di amministrazione', ourSite: 'realizzato da noi', hero: {title: "Risultati delle campagne", period: "Ultimi 30 giorni", live: "Live", k1: "Chiamate e richieste", k2: "Costo per risultato", k2v: "2,70 €", k3: "ROAS negozi", k4: "Tasso di conversione", noteA: "Nuova campagna", noteB: "Ottimizzazione", channels: "Risultati per canale", organic: "Organico", funnel: "Funnel di conversione", f1: "Visitatori", f2: "Lead", f3: "Clienti", toast1: "Nuova chiamata", toast1s: "Google Ads · 2 min fa", toast2: "Richiesta di preventivo", toast2s: "Meta Ads · 5 min fa", flow: ["Annuncio", "Sito", "Tracciamento", "Cliente"]}},
  ru: {real: 'Реальный скриншот', demo: 'Ориентировочное представление', heroCaption: 'Кампании, которые мы ведём: звонки, заявки, бронирования и продажи', admin: 'Панель администратора', ourSite: 'создан нами', hero: {title: "Результаты кампаний", period: "Последние 30 дней", live: "Онлайн", k1: "Звонки и заявки", k2: "Цена результата", k2v: "260 ₽", k3: "ROAS магазинов", k4: "Конверсия", noteA: "Новая кампания", noteB: "Оптимизация", channels: "Результаты по каналам", organic: "Органика", funnel: "Воронка конверсии", f1: "Посетители", f2: "Лиды", f3: "Клиенты", toast1: "Новый звонок", toast1s: "Google Ads · 2 мин назад", toast2: "Заявка на расчёт", toast2s: "Meta Ads · 5 мин назад", flow: ["Реклама", "Сайт", "Аналитика", "Клиент"]}},
};

export function getVisualText(locale: Locale): VisualText {
  return TEXT[locale] ?? TEXT.ro;
}
