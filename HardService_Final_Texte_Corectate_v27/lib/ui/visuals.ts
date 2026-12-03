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
  ro: {real: 'Captură reală', demo: 'Exemplu orientativ, date demonstrative', heroCaption: 'Capturi reale: Meta Ads Manager și magazinul chimag.ro, realizat și promovat de noi', admin: 'Panou de administrare', ourSite: 'realizat de noi'},
  en: {real: 'Real screenshot', demo: 'Indicative example, sample data', heroCaption: 'Real screenshots: Meta Ads Manager and the chimag.ro store we built and promote', admin: 'Admin panel', ourSite: 'built by us'},
  es: {real: 'Captura real', demo: 'Ejemplo orientativo, datos de muestra', heroCaption: 'Capturas reales: Meta Ads Manager y la tienda chimag.ro, creada y promocionada por nosotros', admin: 'Panel de administración', ourSite: 'creado por nosotros'},
  it: {real: 'Screenshot reale', demo: 'Esempio indicativo, dati dimostrativi', heroCaption: 'Screenshot reali: Meta Ads Manager e il negozio chimag.ro, realizzato e promosso da noi', admin: 'Pannello di amministrazione', ourSite: 'realizzato da noi'},
  ru: {real: 'Реальный скриншот', demo: 'Ориентировочный пример, демонстрационные данные', heroCaption: 'Реальные скриншоты: Meta Ads Manager и магазин chimag.ro, который мы создали и продвигаем', admin: 'Панель администратора', ourSite: 'создан нами'},
};

export function getVisualText(locale: Locale): VisualText {
  return TEXT[locale] ?? TEXT.ro;
}
