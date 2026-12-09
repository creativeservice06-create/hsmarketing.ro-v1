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
  sh: {services: string; why: string; problems: string; process: string; pricing: string; faq: string; contact: string; results: string};
  resultsIntro: string;
  cases: {niche: string; tag: string; title: string; big: string; sub: string; id: string}[];
  formFree: string; formServicesLabel: string;
  faqPick: string; years: string;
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
      {kicker: 'Experiență', value: '10+', text: 'ani în marketing online, reclame și site-uri.'},
      {kicker: 'Administrare Ads', value: '50+', text: 'conturi de reclame administrate pe Google, Meta și TikTok.'},
      {kicker: 'Portofoliu', value: '20+', text: 'site-uri, magazine și proiecte livrate.'},
      {kicker: 'Transparență', value: '100%', text: 'Conturile, paginile și datele rămân ale firmei tale.'},
    ],
    talkTitle: 'Vorbește direct cu noi', talkText: 'Răspundem în aceeași zi lucrătoare.', talkCall: 'Sună',
    servicesBar: 'Servicii',
    sh: {"services": "Serviciile noastre", "why": "De ce să lucrezi cu noi", "problems": "Când click-urile nu aduc clienți", "process": "Cum lucrăm, pas cu pas", "pricing": "Prețuri transparente", "faq": "Întrebări frecvente", "contact": "Hai să discutăm despre afacerea ta", "results": "Rezultate pe nișa ta"},
    resultsIntro: "Câteva proiecte din domenii diferite. Alege-l pe cel mai apropiat de afacerea ta.",
    cases: [{"niche": "Transport persoane", "tag": "Servicii", "title": "Campanie Meta Ads pentru apeluri directe", "big": "778", "sub": "apeluri într-o lună", "id": "facebook-instagram-ads"}, {"niche": "Vila Rândunica", "tag": "Turism · Cazare", "title": "Site nou cu rezervări online, direct de la proprietar", "big": "Rezervări", "sub": "directe, fără platforme", "id": "creare-site"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Magazin online cu comenzi, AWB și facturi automate", "big": "100%", "sub": "automatizat", "id": "magazin-online"}, {"niche": "Servicii locale", "tag": "Lead generation", "title": "Cost per apel ținut sub control, lună de lună", "big": "16,81 lei", "sub": "cost per apel", "id": "google-ads"}],
    formFree: "Gratuit și fără obligații.", formServicesLabel: "Ce te interesează?",
    faqPick: 'Alege o întrebare', years: 'ani de experiență în marketing online',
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
      {kicker: 'Experience', value: '10+', text: 'years in online marketing, ads and websites.'},
      {kicker: 'Ads management', value: '50+', text: 'ad accounts managed on Google, Meta and TikTok.'},
      {kicker: 'Portfolio', value: '20+', text: 'websites, stores and projects delivered.'},
      {kicker: 'Transparency', value: '100%', text: 'Your accounts, pages and data stay with your company.'},
    ],
    talkTitle: 'Talk to us directly', talkText: 'We reply the same business day.', talkCall: 'Call',
    servicesBar: 'Services',
    sh: {"services": "Our services", "why": "Why work with us", "problems": "When clicks bring no customers", "process": "How we work, step by step", "pricing": "Transparent pricing", "faq": "Frequently asked questions", "contact": "Let’s talk about your business", "results": "Results in your niche"},
    resultsIntro: "A few projects from different industries. Pick the one closest to your business.",
    cases: [{"niche": "Passenger transport", "tag": "Services", "title": "Meta Ads campaign for direct calls", "big": "778", "sub": "calls in one month", "id": "facebook-instagram-ads"}, {"niche": "Vila Rândunica", "tag": "Tourism · Lodging", "title": "New website with online bookings, straight from the owner", "big": "Bookings", "sub": "direct, no platforms", "id": "creare-site"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Online store with automatic orders, shipping labels and invoices", "big": "100%", "sub": "automated", "id": "magazin-online"}, {"niche": "Local services", "tag": "Lead generation", "title": "Cost per call kept under control, month after month", "big": "£3", "sub": "cost per call", "id": "google-ads"}],
    formFree: "Free and with no obligation.", formServicesLabel: "What are you interested in?",
    faqPick: 'Pick a question', years: 'years of online marketing experience',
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
      {kicker: 'Experiencia', value: '10+', text: 'años en marketing online, anuncios y webs.'},
      {kicker: 'Gestión de Ads', value: '50+', text: 'cuentas gestionadas en Google, Meta y TikTok.'},
      {kicker: 'Portafolio', value: '20+', text: 'webs, tiendas y proyectos entregados.'},
      {kicker: 'Transparencia', value: '100%', text: 'Las cuentas, páginas y datos siguen siendo de tu empresa.'},
    ],
    talkTitle: 'Habla directamente con nosotros', talkText: 'Respondemos el mismo día laborable.', talkCall: 'Llamar',
    servicesBar: 'Servicios',
    sh: {"services": "Nuestros servicios", "why": "Por qué trabajar con nosotros", "problems": "Cuando los clics no traen clientes", "process": "Cómo trabajamos, paso a paso", "pricing": "Precios transparentes", "faq": "Preguntas frecuentes", "contact": "Hablemos de tu negocio", "results": "Resultados en tu sector"},
    resultsIntro: "Algunos proyectos de distintos sectores. Elige el más parecido a tu negocio.",
    cases: [{"niche": "Transporte de pasajeros", "tag": "Servicios", "title": "Campaña de Meta Ads para llamadas directas", "big": "778", "sub": "llamadas en un mes", "id": "facebook-instagram-ads"}, {"niche": "Vila Rândunica", "tag": "Turismo · Alojamiento", "title": "Web nueva con reservas online, directas con el propietario", "big": "Reservas", "sub": "directas, sin plataformas", "id": "creare-site"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Tienda online con pedidos, envíos y facturas automáticos", "big": "100%", "sub": "automatizada", "id": "magazin-online"}, {"niche": "Servicios locales", "tag": "Captación de leads", "title": "Coste por llamada bajo control, mes a mes", "big": "3,40 €", "sub": "coste por llamada", "id": "google-ads"}],
    formFree: "Gratis y sin compromiso.", formServicesLabel: "¿Qué te interesa?",
    faqPick: 'Elige una pregunta', years: 'años de experiencia en marketing online',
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
      {kicker: 'Esperienza', value: '10+', text: 'anni di marketing online, annunci e siti.'},
      {kicker: 'Gestione Ads', value: '50+', text: 'account gestiti su Google, Meta e TikTok.'},
      {kicker: 'Portfolio', value: '20+', text: 'siti, negozi e progetti consegnati.'},
      {kicker: 'Trasparenza', value: '100%', text: 'Account, pagine e dati restano della tua azienda.'},
    ],
    talkTitle: 'Parla direttamente con noi', talkText: 'Rispondiamo nello stesso giorno lavorativo.', talkCall: 'Chiama',
    servicesBar: 'Servizi',
    sh: {"services": "I nostri servizi", "why": "Perché lavorare con noi", "problems": "Quando i clic non portano clienti", "process": "Come lavoriamo, passo dopo passo", "pricing": "Prezzi trasparenti", "faq": "Domande frequenti", "contact": "Parliamo della tua attività", "results": "Risultati nel tuo settore"},
    resultsIntro: "Alcuni progetti di settori diversi. Scegli quello più vicino alla tua attività.",
    cases: [{"niche": "Trasporto passeggeri", "tag": "Servizi", "title": "Campagna Meta Ads per chiamate dirette", "big": "778", "sub": "chiamate in un mese", "id": "facebook-instagram-ads"}, {"niche": "Vila Rândunica", "tag": "Turismo · Alloggio", "title": "Nuovo sito con prenotazioni online, direttamente dal proprietario", "big": "Prenotazioni", "sub": "dirette, senza portali", "id": "creare-site"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Negozio online con ordini, spedizioni e fatture automatici", "big": "100%", "sub": "automatizzato", "id": "magazin-online"}, {"niche": "Servizi locali", "tag": "Lead generation", "title": "Costo per chiamata sotto controllo, mese dopo mese", "big": "3,40 €", "sub": "costo per chiamata", "id": "google-ads"}],
    formFree: "Gratis e senza impegno.", formServicesLabel: "Cosa ti interessa?",
    faqPick: 'Scegli una domanda', years: 'anni di esperienza nel marketing online',
  },
  ru: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '50+ рекламных аккаунтов в управлении'],
    heroL1: 'Реклама,', heroL2: 'которая продаёт', heroL3: 'а не только клики',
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
      {kicker: 'Опыт', value: '10+', text: 'лет в интернет-маркетинге, рекламе и сайтах.'},
      {kicker: 'Управление рекламой', value: '50+', text: 'аккаунтов в Google, Meta и TikTok.'},
      {kicker: 'Портфолио', value: '20+', text: 'сайтов, магазинов и проектов.'},
      {kicker: 'Прозрачность', value: '100%', text: 'Аккаунты, страницы и данные остаются за вашей компанией.'},
    ],
    talkTitle: 'Свяжитесь с нами напрямую', talkText: 'Отвечаем в тот же рабочий день.', talkCall: 'Позвонить',
    servicesBar: 'Услуги',
    sh: {"services": "Наши услуги", "why": "Почему с нами", "problems": "Когда клики не приводят клиентов", "process": "Как мы работаем", "pricing": "Прозрачные цены", "faq": "Частые вопросы", "contact": "Давайте обсудим ваш бизнес", "results": "Результаты в вашей нише"},
    resultsIntro: "Несколько проектов из разных сфер. Выберите самый близкий к вашему бизнесу.",
    cases: [{"niche": "Пассажирские перевозки", "tag": "Услуги", "title": "Кампания Meta Ads на прямые звонки", "big": "778", "sub": "звонков за месяц", "id": "facebook-instagram-ads"}, {"niche": "Vila Rândunica", "tag": "Туризм · Жильё", "title": "Новый сайт с онлайн-бронированием напрямую у владельца", "big": "Брони", "sub": "напрямую, без площадок", "id": "creare-site"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Интернет-магазин с автоматическими заказами, накладными и счетами", "big": "100%", "sub": "автоматизация", "id": "magazin-online"}, {"niche": "Локальные услуги", "tag": "Лидогенерация", "title": "Цена звонка под контролем, месяц за месяцем", "big": "330 ₽", "sub": "цена звонка", "id": "google-ads"}],
    formFree: "Бесплатно и без обязательств.", formServicesLabel: "Что вас интересует?",
    faqPick: 'Выберите вопрос', years: 'лет опыта в интернет-маркетинге',
  },
};

export function getStudioText(locale: Locale): StudioText {
  return T[locale] ?? T.ro;
}
