import type {Locale} from '@/lib/i18n';

/** Textele noului design (dec. 2026): bara de sus, titlul mare, rezultate, servicii, contact. */
export type StudioText = {
  topbar: [string, string, string];
  heroL1: string; heroL2: string; heroL3: string; heroSub: string;
  proofProjects: string; proofAccounts: string;
  resultsOverline: string; resultsTitle: string; resultsText: string;
  resultsKpi: string; resultsPeriod: string; resultsCost: string; resultsCostValue: string; resultsRoas: string; resultsConv: string; resultsNote: string;
  resultsRows: [string, string][];
  portfolioCard: string; portfolioCta: string;
  servicesSideLabel: string; servicesSideTitle: string; servicesSideCta: string;
  whyOverline: string; whyTitle: string; whyText: string;
  whyCards: {kicker: string; value: string; text: string}[];
  talkTitle: string; talkText: string; talkCall: string;
  servicesBar: string;
};

const T: Record<Locale, StudioText> = {
  ro: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ conturi de reclame administrate'],
    heroL1: 'Reclame care', heroL2: 'aduc clienți', heroL3: 'nu doar click-uri',
    heroSub: 'Google Ads, Meta Ads și TikTok Ads, plus site-ul și tracking-ul care le fac să funcționeze.',
    proofProjects: 'proiecte livrate', proofAccounts: 'conturi administrate',
    resultsOverline: 'CE URMĂRIM', resultsTitle: 'Cifre care contează pentru afacerea ta', resultsText: 'Nu raportăm click-uri de dragul lor. Urmărim apeluri, cereri de ofertă și vânzări, apoi optimizăm după ele.',
    resultsKpi: 'Cereri și apeluri pe lună', resultsPeriod: 'ultimele 6 luni', resultsCost: 'Cost / rezultat', resultsCostValue: '13,40 lei', resultsRoas: 'ROAS', resultsConv: 'Conversie', resultsNote: 'Reprezentare orientativă',
    resultsRows: [['Apeluri și formulare măsurate', 'GA4 · GTM'], ['Buget pe căutări relevante', 'Google Ads'], ['Audiențe și reclame testate', 'Meta · TikTok'], ['Raport explicat, nu doar exportat', 'lunar']],
    portfolioCard: 'Firmele care au lucrat cu noi', portfolioCta: 'Vezi proiectele',
    servicesSideLabel: 'Exemplu real', servicesSideTitle: 'Magazin online complet: comenzi, AWB și facturi automate.', servicesSideCta: 'Vezi chimag.ro',
    whyOverline: 'DE CE HARD SERVICE', whyTitle: 'De ce aleg firmele să lucreze cu noi', whyText: 'Lucrăm direct cu tine, fără intermediari, și îți explicăm ce facem cu bugetul.',
    whyCards: [
      {kicker: 'Parteneri oficiali', value: 'Google + Meta', text: 'Google Premier Partner și Meta Business Partner.'},
      {kicker: 'Administrare Ads', value: '50+', text: 'conturi de reclame administrate pe Google, Meta și TikTok.'},
      {kicker: 'Portofoliu', value: '20+', text: 'site-uri, magazine și proiecte livrate.'},
      {kicker: 'Transparență', value: '100%', text: 'Conturile, paginile și datele rămân ale firmei tale.'},
    ],
    talkTitle: 'Vorbește direct cu noi', talkText: 'Răspundem în aceeași zi lucrătoare.', talkCall: 'Sună',
    servicesBar: 'Servicii',
  },
  en: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ ad accounts managed'],
    heroL1: 'Ads that', heroL2: 'bring customers', heroL3: 'not just clicks',
    heroSub: 'Google Ads, Meta Ads and TikTok Ads, plus the website and tracking that make them work.',
    proofProjects: 'projects delivered', proofAccounts: 'accounts managed',
    resultsOverline: 'WHAT WE TRACK', resultsTitle: 'Numbers that matter for your business', resultsText: 'We don\'t report clicks for their own sake. We track calls, quote requests and sales, then optimise for them.',
    resultsKpi: 'Calls and enquiries per month', resultsPeriod: 'last 6 months', resultsCost: 'Cost / result', resultsCostValue: '£2.40', resultsRoas: 'ROAS', resultsConv: 'Conversion', resultsNote: 'Indicative representation',
    resultsRows: [['Calls and forms measured', 'GA4 · GTM'], ['Budget on relevant searches', 'Google Ads'], ['Audiences and ads tested', 'Meta · TikTok'], ['Reports explained, not just exported', 'monthly']],
    portfolioCard: 'Companies that worked with us', portfolioCta: 'See the projects',
    servicesSideLabel: 'Real example', servicesSideTitle: 'A complete online store: orders, shipping labels and invoices on autopilot.', servicesSideCta: 'See chimag.ro',
    whyOverline: 'WHY HARD SERVICE', whyTitle: 'Why companies choose to work with us', whyText: 'You work directly with us, no middlemen, and we explain what we do with your budget.',
    whyCards: [
      {kicker: 'Official partners', value: 'Google + Meta', text: 'Google Premier Partner and Meta Business Partner.'},
      {kicker: 'Ads management', value: '50+', text: 'ad accounts managed on Google, Meta and TikTok.'},
      {kicker: 'Portfolio', value: '20+', text: 'websites, stores and projects delivered.'},
      {kicker: 'Transparency', value: '100%', text: 'Your accounts, pages and data stay with your company.'},
    ],
    talkTitle: 'Talk to us directly', talkText: 'We reply the same business day.', talkCall: 'Call',
    servicesBar: 'Services',
  },
  es: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ cuentas publicitarias gestionadas'],
    heroL1: 'Anuncios que', heroL2: 'traen clientes', heroL3: 'no solo clics',
    heroSub: 'Google Ads, Meta Ads y TikTok Ads, además de la web y la medición que los hacen funcionar.',
    proofProjects: 'proyectos entregados', proofAccounts: 'cuentas gestionadas',
    resultsOverline: 'QUÉ MEDIMOS', resultsTitle: 'Cifras que importan para tu negocio', resultsText: 'No informamos de clics por informar. Medimos llamadas, solicitudes y ventas, y optimizamos según ellas.',
    resultsKpi: 'Llamadas y solicitudes al mes', resultsPeriod: 'últimos 6 meses', resultsCost: 'Coste / resultado', resultsCostValue: '2,70 €', resultsRoas: 'ROAS', resultsConv: 'Conversión', resultsNote: 'Representación orientativa',
    resultsRows: [['Llamadas y formularios medidos', 'GA4 · GTM'], ['Presupuesto en búsquedas relevantes', 'Google Ads'], ['Audiencias y anuncios probados', 'Meta · TikTok'], ['Informe explicado, no solo exportado', 'mensual']],
    portfolioCard: 'Empresas que trabajaron con nosotros', portfolioCta: 'Ver proyectos',
    servicesSideLabel: 'Ejemplo real', servicesSideTitle: 'Tienda online completa: pedidos, etiquetas de envío y facturas automáticas.', servicesSideCta: 'Ver chimag.ro',
    whyOverline: 'POR QUÉ HARD SERVICE', whyTitle: 'Por qué las empresas eligen trabajar con nosotros', whyText: 'Trabajas directamente con nosotros, sin intermediarios, y te explicamos qué hacemos con tu presupuesto.',
    whyCards: [
      {kicker: 'Socios oficiales', value: 'Google + Meta', text: 'Google Premier Partner y Meta Business Partner.'},
      {kicker: 'Gestión de Ads', value: '50+', text: 'cuentas gestionadas en Google, Meta y TikTok.'},
      {kicker: 'Portafolio', value: '20+', text: 'webs, tiendas y proyectos entregados.'},
      {kicker: 'Transparencia', value: '100%', text: 'Las cuentas, páginas y datos siguen siendo de tu empresa.'},
    ],
    talkTitle: 'Habla directamente con nosotros', talkText: 'Respondemos el mismo día laborable.', talkCall: 'Llamar',
    servicesBar: 'Servicios',
  },
  it: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ account pubblicitari gestiti'],
    heroL1: 'Annunci che', heroL2: 'portano clienti', heroL3: 'non solo clic',
    heroSub: 'Google Ads, Meta Ads e TikTok Ads, più il sito e il tracciamento che li fanno funzionare.',
    proofProjects: 'progetti consegnati', proofAccounts: 'account gestiti',
    resultsOverline: 'COSA MISURIAMO', resultsTitle: 'Numeri che contano per la tua attività', resultsText: 'Non riportiamo clic fini a se stessi. Misuriamo chiamate, richieste e vendite, e ottimizziamo su quelle.',
    resultsKpi: 'Chiamate e richieste al mese', resultsPeriod: 'ultimi 6 mesi', resultsCost: 'Costo / risultato', resultsCostValue: '2,70 €', resultsRoas: 'ROAS', resultsConv: 'Conversione', resultsNote: 'Rappresentazione indicativa',
    resultsRows: [['Chiamate e moduli misurati', 'GA4 · GTM'], ['Budget su ricerche pertinenti', 'Google Ads'], ['Pubblici e annunci testati', 'Meta · TikTok'], ['Report spiegato, non solo esportato', 'mensile']],
    portfolioCard: 'Aziende che hanno lavorato con noi', portfolioCta: 'Vedi i progetti',
    servicesSideLabel: 'Esempio reale', servicesSideTitle: 'Negozio online completo: ordini, etichette di spedizione e fatture automatiche.', servicesSideCta: 'Vedi chimag.ro',
    whyOverline: 'PERCHÉ HARD SERVICE', whyTitle: 'Perché le aziende scelgono di lavorare con noi', whyText: 'Lavori direttamente con noi, senza intermediari, e ti spieghiamo cosa facciamo con il budget.',
    whyCards: [
      {kicker: 'Partner ufficiali', value: 'Google + Meta', text: 'Google Premier Partner e Meta Business Partner.'},
      {kicker: 'Gestione Ads', value: '50+', text: 'account gestiti su Google, Meta e TikTok.'},
      {kicker: 'Portfolio', value: '20+', text: 'siti, negozi e progetti consegnati.'},
      {kicker: 'Trasparenza', value: '100%', text: 'Account, pagine e dati restano della tua azienda.'},
    ],
    talkTitle: 'Parla direttamente con noi', talkText: 'Rispondiamo nello stesso giorno lavorativo.', talkCall: 'Chiama',
    servicesBar: 'Servizi',
  },
  ru: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ рекламных аккаунтов в управлении'],
    heroL1: 'Реклама,', heroL2: 'которая приводит клиентов', heroL3: 'а не только клики',
    heroSub: 'Google Ads, Meta Ads и TikTok Ads, а также сайт и аналитика, благодаря которым всё работает.',
    proofProjects: 'реализованных проектов', proofAccounts: 'аккаунтов в управлении',
    resultsOverline: 'ЧТО МЫ ОТСЛЕЖИВАЕМ', resultsTitle: 'Цифры, важные для вашего бизнеса', resultsText: 'Мы не отчитываемся кликами ради кликов. Отслеживаем звонки, заявки и продажи и оптимизируем по ним.',
    resultsKpi: 'Звонки и заявки в месяц', resultsPeriod: 'последние 6 месяцев', resultsCost: 'Цена результата', resultsCostValue: '260 ₽', resultsRoas: 'ROAS', resultsConv: 'Конверсия', resultsNote: 'Ориентировочное представление',
    resultsRows: [['Звонки и формы измеряются', 'GA4 · GTM'], ['Бюджет на релевантные запросы', 'Google Ads'], ['Аудитории и объявления тестируются', 'Meta · TikTok'], ['Отчёт с объяснениями', 'ежемесячно']],
    portfolioCard: 'Компании, которые работали с нами', portfolioCta: 'Смотреть проекты',
    servicesSideLabel: 'Реальный пример', servicesSideTitle: 'Полный интернет-магазин: заказы, накладные и счета автоматически.', servicesSideCta: 'Смотреть chimag.ro',
    whyOverline: 'ПОЧЕМУ HARD SERVICE', whyTitle: 'Почему компании выбирают нас', whyText: 'Вы работаете напрямую с нами, без посредников, и мы объясняем, что делаем с бюджетом.',
    whyCards: [
      {kicker: 'Официальные партнёры', value: 'Google + Meta', text: 'Google Premier Partner и Meta Business Partner.'},
      {kicker: 'Управление рекламой', value: '50+', text: 'аккаунтов в Google, Meta и TikTok.'},
      {kicker: 'Портфолио', value: '20+', text: 'сайтов, магазинов и проектов.'},
      {kicker: 'Прозрачность', value: '100%', text: 'Аккаунты, страницы и данные остаются за вашей компанией.'},
    ],
    talkTitle: 'Свяжитесь с нами напрямую', talkText: 'Отвечаем в тот же рабочий день.', talkCall: 'Позвонить',
    servicesBar: 'Услуги',
  },
};

export function getStudioText(locale: Locale): StudioText {
  return T[locale] ?? T.ro;
}
