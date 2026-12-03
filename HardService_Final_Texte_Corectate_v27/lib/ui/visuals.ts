/**
 * Textele din ilustrațiile site-ului (machete de anunțuri, grafice etc.), pe limbi.
 * Sunt exemple ilustrative, nu rezultate ale unor clienți reali.
 */
import type {Locale} from '@/lib/i18n';

export type VisualText = {
  example: string;
  searchQuery: string;
  sponsored: string;
  adDomain: string;
  adTitle: string;
  adText: string;
  adLinks: string[];
  brand: string;
  socialText: string;
  socialCta: string;
  socialLikes: string;
  resultsTitle: string;
  resultsBadge: string;
  leads: string;
  calls: string;
  orders: string;
  ttCaption: string;
  ttCta: string;
  siteHero: string;
  siteCta: string;
  siteCards: string[];
  trackTitle: string;
  trackEvents: string[];
  trackOk: string;
  seoTitle: string;
  seoClicks: string;
  seoImpressions: string;
  seoChecks: string[];
  seoSpeed: string;
  storeOrder: string;
  storeAwb: string;
  storeInvoice: string;
};

const RO: VisualText = {
  example: 'Exemplu ilustrativ',
  searchQuery: 'firmă curățenie birouri',
  sponsored: 'Sponsorizat',
  adDomain: 'firma-ta.ro',
  adTitle: 'Curățenie profesională pentru birouri | Ofertă în 24h',
  adText: 'Echipă verificată, program flexibil, contract lunar. Cere oferta acum.',
  adLinks: ['Prețuri', 'Servicii', 'Contact'],
  brand: 'Firma ta',
  socialText: 'Noua colecție a ajuns! Livrare rapidă în toată țara.',
  socialCta: 'Comandă acum',
  socialLikes: '1,2k aprecieri',
  resultsTitle: 'Cereri primite',
  resultsBadge: 'luna aceasta',
  leads: 'Formulare',
  calls: 'Apeluri',
  orders: 'Comenzi',
  ttCaption: 'Cum arată produsul în realitate 👀',
  ttCta: 'Comandă acum',
  siteHero: 'Servicii profesionale, la timp',
  siteCta: 'Cere ofertă',
  siteCards: ['Servicii', 'Prețuri', 'Contact'],
  trackTitle: 'Conversii măsurate',
  trackEvents: ['Formular trimis', 'Click pe telefon', 'Comandă finalizată'],
  trackOk: 'activ',
  seoTitle: 'Performanță în căutare',
  seoClicks: 'Click-uri',
  seoImpressions: 'Afișări',
  seoChecks: ['Pagini indexate', 'Sitemap trimis', 'Canonical corect', 'Viteză pe mobil'],
  seoSpeed: '94',
  storeOrder: 'Comandă nouă',
  storeAwb: 'AWB generat automat',
  storeInvoice: 'Factură emisă',
};

const EN: VisualText = {
  example: 'Illustrative example',
  searchQuery: 'office cleaning company',
  sponsored: 'Sponsored',
  adDomain: 'yourcompany.com',
  adTitle: 'Professional Office Cleaning | Quote in 24h',
  adText: 'Vetted team, flexible schedule, monthly contract. Request your quote now.',
  adLinks: ['Pricing', 'Services', 'Contact'],
  brand: 'Your Company',
  socialText: 'The new collection is here! Fast nationwide delivery.',
  socialCta: 'Shop now',
  socialLikes: '1.2k likes',
  resultsTitle: 'Enquiries received',
  resultsBadge: 'this month',
  leads: 'Forms',
  calls: 'Calls',
  orders: 'Orders',
  ttCaption: 'What the product really looks like 👀',
  ttCta: 'Shop now',
  siteHero: 'Professional services, on time',
  siteCta: 'Get a quote',
  siteCards: ['Services', 'Pricing', 'Contact'],
  trackTitle: 'Measured conversions',
  trackEvents: ['Form submitted', 'Phone click', 'Order completed'],
  trackOk: 'active',
  seoTitle: 'Search performance',
  seoClicks: 'Clicks',
  seoImpressions: 'Impressions',
  seoChecks: ['Pages indexed', 'Sitemap submitted', 'Correct canonical', 'Mobile speed'],
  seoSpeed: '94',
  storeOrder: 'New order',
  storeAwb: 'Shipping label created',
  storeInvoice: 'Invoice issued',
};

const ES: VisualText = {
  example: 'Ejemplo ilustrativo',
  searchQuery: 'empresa limpieza oficinas',
  sponsored: 'Patrocinado',
  adDomain: 'tuempresa.es',
  adTitle: 'Limpieza profesional de oficinas | Presupuesto en 24h',
  adText: 'Equipo verificado, horario flexible, contrato mensual. Pide tu presupuesto.',
  adLinks: ['Precios', 'Servicios', 'Contacto'],
  brand: 'Tu empresa',
  socialText: '¡Ya llegó la nueva colección! Envío rápido a todo el país.',
  socialCta: 'Comprar ahora',
  socialLikes: '1,2 mil me gusta',
  resultsTitle: 'Solicitudes recibidas',
  resultsBadge: 'este mes',
  leads: 'Formularios',
  calls: 'Llamadas',
  orders: 'Pedidos',
  ttCaption: 'Así es el producto en realidad 👀',
  ttCta: 'Comprar ahora',
  siteHero: 'Servicios profesionales, a tiempo',
  siteCta: 'Pedir presupuesto',
  siteCards: ['Servicios', 'Precios', 'Contacto'],
  trackTitle: 'Conversiones medidas',
  trackEvents: ['Formulario enviado', 'Clic en el teléfono', 'Pedido completado'],
  trackOk: 'activo',
  seoTitle: 'Rendimiento en búsqueda',
  seoClicks: 'Clics',
  seoImpressions: 'Impresiones',
  seoChecks: ['Páginas indexadas', 'Sitemap enviado', 'Canonical correcto', 'Velocidad móvil'],
  seoSpeed: '94',
  storeOrder: 'Nuevo pedido',
  storeAwb: 'Etiqueta de envío creada',
  storeInvoice: 'Factura emitida',
};

const IT: VisualText = {
  example: 'Esempio illustrativo',
  searchQuery: 'impresa pulizie uffici',
  sponsored: 'Sponsorizzato',
  adDomain: 'tuaazienda.it',
  adTitle: 'Pulizie professionali per uffici | Preventivo in 24h',
  adText: 'Squadra verificata, orari flessibili, contratto mensile. Richiedi il preventivo.',
  adLinks: ['Prezzi', 'Servizi', 'Contatti'],
  brand: 'La tua azienda',
  socialText: 'È arrivata la nuova collezione! Consegna rapida in tutta Italia.',
  socialCta: 'Acquista ora',
  socialLikes: '1,2k mi piace',
  resultsTitle: 'Richieste ricevute',
  resultsBadge: 'questo mese',
  leads: 'Moduli',
  calls: 'Chiamate',
  orders: 'Ordini',
  ttCaption: 'Ecco com’è davvero il prodotto 👀',
  ttCta: 'Acquista ora',
  siteHero: 'Servizi professionali, puntuali',
  siteCta: 'Richiedi preventivo',
  siteCards: ['Servizi', 'Prezzi', 'Contatti'],
  trackTitle: 'Conversioni misurate',
  trackEvents: ['Modulo inviato', 'Clic sul telefono', 'Ordine completato'],
  trackOk: 'attivo',
  seoTitle: 'Prestazioni nella ricerca',
  seoClicks: 'Clic',
  seoImpressions: 'Impressioni',
  seoChecks: ['Pagine indicizzate', 'Sitemap inviata', 'Canonical corretto', 'Velocità mobile'],
  seoSpeed: '94',
  storeOrder: 'Nuovo ordine',
  storeAwb: 'Lettera di vettura creata',
  storeInvoice: 'Fattura emessa',
};

const RU: VisualText = {
  example: 'Иллюстративный пример',
  searchQuery: 'уборка офисов компания',
  sponsored: 'Реклама',
  adDomain: 'vasha-kompaniya.com',
  adTitle: 'Профессиональная уборка офисов | Предложение за 24 ч',
  adText: 'Проверенная команда, гибкий график, договор на месяц. Запросите цену.',
  adLinks: ['Цены', 'Услуги', 'Контакты'],
  brand: 'Ваша компания',
  socialText: 'Новая коллекция уже здесь! Быстрая доставка по всей стране.',
  socialCta: 'Купить',
  socialLikes: '1,2 тыс. отметок',
  resultsTitle: 'Полученные заявки',
  resultsBadge: 'за месяц',
  leads: 'Формы',
  calls: 'Звонки',
  orders: 'Заказы',
  ttCaption: 'Как товар выглядит на самом деле 👀',
  ttCta: 'Купить',
  siteHero: 'Профессиональные услуги в срок',
  siteCta: 'Запросить цену',
  siteCards: ['Услуги', 'Цены', 'Контакты'],
  trackTitle: 'Измеряемые конверсии',
  trackEvents: ['Форма отправлена', 'Клик по телефону', 'Заказ оформлен'],
  trackOk: 'активно',
  seoTitle: 'Эффективность в поиске',
  seoClicks: 'Клики',
  seoImpressions: 'Показы',
  seoChecks: ['Страницы в индексе', 'Sitemap отправлен', 'Верный canonical', 'Скорость на мобильных'],
  seoSpeed: '94',
  storeOrder: 'Новый заказ',
  storeAwb: 'Накладная создана',
  storeInvoice: 'Счёт выставлен',
};

const ALL: Record<Locale, VisualText> = {ro: RO, en: EN, es: ES, it: IT, ru: RU};

export function getVisualText(locale: Locale): VisualText {
  return ALL[locale];
}
