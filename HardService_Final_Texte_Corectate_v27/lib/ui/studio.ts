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
  cases: {niche: string; tag: string; title: string; big: string; sub: string; id: string; logo?: string}[];
  cases2: {kind: 'dark' | 'accent' | 'light' | 'photo'; niche: string; platform: string; title: string; big: string; bigLabel: string; stats: [string, string][]; id: string; img?: string; demo?: boolean}[];
  casesNote: string; casesCta: string; demoLabel: string; casesMore: string; casesMoreText: string;
  formFree: string; formServicesLabel: string;
  faqPick: string; years: string; formName: string;
  ft: {cta: string; call: string; phone: string; email: string; waText: string; waBtn: string; services: string; company: string; top: string; results: string; portfolio: string; pricing: string; faq: string; contact: string; terms: string};
};

const T: Record<Locale, StudioText> = {
  ro: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '80+ conturi de reclame administrate'],
    heroL1: 'Reclame care', heroL2: 'aduc clienți', heroL3: 'nu doar click-uri',
    heroSub: 'Agenție de marketing online: reclame Google Ads, Facebook, Instagram și TikTok, plus site‑uri și magazine online care te ajută să vinzi mai mult.',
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
      {kicker: 'Administrare Ads', value: '80+', text: 'conturi de reclame administrate pe Google, Meta și TikTok.'},
      {kicker: 'Portofoliu', value: '50+', text: 'site-uri, magazine și proiecte livrate.'},
      {kicker: 'Transparență', value: '100%', text: 'Conturile, paginile și datele rămân ale firmei tale.'},
    ],
    talkTitle: 'Vorbește direct cu noi', talkText: 'Răspundem în aceeași zi lucrătoare.', talkCall: 'Sună',
    servicesBar: 'Servicii',
    sh: {"services": "Serviciile noastre", "why": "De ce să lucrezi cu noi", "problems": "Când click-urile nu aduc clienți", "process": "Cum lucrăm, pas cu pas", "pricing": "Prețuri transparente", "faq": "Întrebări frecvente", "contact": "Hai să discutăm despre afacerea ta", "results": "Rezultate pe nișa ta"},
    resultsIntro: "Câteva proiecte din domenii diferite. Alege-l pe cel mai apropiat de afacerea ta.",
    cases: [{"niche": "Transport persoane", "tag": "Meta Ads", "title": "Telefonul sună zilnic, cu clienți gata să rezerve", "big": "+50", "sub": "apeluri pe zi", "id": "facebook-instagram-ads"}, {"niche": "Instalatori NonStop", "tag": "Urgențe 24/7", "title": "La o țeavă spartă, clientul sună primul anunț din Google. Acolo trebuie să fii tu", "big": "Primul", "sub": "în rezultate, la urgențe", "id": "google-ads", "logo": "https://www.google.com/s2/favicons?domain=instalatori-nonstop.ro&sz=256"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Un magazin care vinde și procesează comenzile singur", "big": "100%", "sub": "automatizat", "id": "magazin-online", "logo": "/portfolio/chimag-logo.png"}, {"niche": "Vila Rândunica", "tag": "Turism", "title": "Rezervări direct pe site, fără comisioane la platforme", "big": "24/7", "sub": "rezervări directe", "id": "creare-site", "logo": "/portfolio/vila-randunica.png"}, {"niche": "Fire Stop", "tag": "Servicii B2B", "title": "Cereri de ofertă de la firme care caută exact serviciul tău", "big": "Google", "sub": "campanii pe căutări", "id": "google-ads", "logo": "/portfolio/fire-stop.png"}, {"niche": "Enjoy Driving", "tag": "Educație", "title": "Vinzi cursuri și vouchere online, oricând, din orice oraș", "big": "Online", "sub": "vânzare directă pe site", "id": "magazin-online", "logo": "/portfolio/enjoy-driving-logo.png"}],
    formFree: "Gratuit și fără obligații.", formServicesLabel: "Ce te interesează?",
    ft: {"cta": "Vreau ofertă gratuită", "call": "Sună-ne", "phone": "Telefon", "email": "Email", "waText": "Discută direct cu un membru al echipei noastre.", "waBtn": "Scrie-ne pe WhatsApp", "services": "Servicii", "company": "Companie", "top": "Înapoi sus", "results": "Rezultate", "portfolio": "Portofoliu", "pricing": "Prețuri", "faq": "Întrebări frecvente", "contact": "Contact", "terms": "Termeni și condiții"},
    formName: 'Nume', faqPick: 'Alege o întrebare', years: 'ani de experiență în marketing online',
    cases2: [{"kind": "dark", "niche": "Transport persoane", "platform": "Meta Ads", "title": "Campanie pentru apeluri directe către dispecerat", "big": "778", "bigLabel": "apeluri într-o lună", "stats": [["Cost / apel", "16,81 lei"], ["Perioadă", "30 de zile"], ["Obiectiv", "Apeluri"]], "id": "facebook-instagram-ads"}, {"kind": "accent", "niche": "Servicii locale", "platform": "Google Ads", "title": "Cereri de ofertă din căutări cu intenție clară", "big": "9,40 lei", "bigLabel": "cost per lead", "stats": [["Lead-uri / lună", "412"], ["Rată conversie", "8,8%"], ["CTR", "9,8%"]], "id": "google-ads", "demo": true}, {"kind": "photo", "niche": "chimag.ro", "platform": "Magazin online", "title": "Comenzi, AWB și facturi care se fac singure", "big": "100%", "bigLabel": "automatizat", "stats": [["Plăți", "card + ramburs"], ["Livrare", "AWB automat"], ["Facturi", "automate"]], "id": "magazin-online", "img": "/chimag/mobil-produs.webp"}, {"kind": "photo", "niche": "Vila Rândunica", "platform": "Site + rezervări", "title": "Rezervări directe, fără comisioanele platformelor", "big": "24/7", "bigLabel": "rezervări online", "stats": [["Calendar", "disponibilitate live"], ["Limbi", "5 limbi"], ["Avans", "50% la confirmare"]], "id": "creare-site", "img": "/platforme/vila-mobil-casa.webp"}],
    casesNote: "Cifre din campanii și proiecte administrate de noi; unde scrie „orientativ”, valorile sunt rotunjite. Rezultatele depind de nișă, ofertă și buget.", casesCta: "Vezi detalii", demoLabel: "Orientativ",
    casesMore: "Vezi tot portofoliul", casesMoreText: "Mai multe proiecte, site-uri și magazine",
  },
  en: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '80+ ad accounts managed'],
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
      {kicker: 'Ads management', value: '80+', text: 'ad accounts managed on Google, Meta and TikTok.'},
      {kicker: 'Portfolio', value: '50+', text: 'websites, stores and projects delivered.'},
      {kicker: 'Transparency', value: '100%', text: 'Your accounts, pages and data stay with your company.'},
    ],
    talkTitle: 'Talk to us directly', talkText: 'We reply the same business day.', talkCall: 'Call',
    servicesBar: 'Services',
    sh: {"services": "Our services", "why": "Why work with us", "problems": "When clicks bring no customers", "process": "How we work, step by step", "pricing": "Transparent pricing", "faq": "Frequently asked questions", "contact": "Let’s talk about your business", "results": "Results in your niche"},
    resultsIntro: "A few projects from different industries. Pick the one closest to your business.",
    cases: [{"niche": "Passenger transport", "tag": "Meta Ads", "title": "The phone rings every day with customers ready to book", "big": "50+", "sub": "calls per day", "id": "facebook-instagram-ads"}, {"niche": "Instalatori NonStop", "tag": "24/7 emergencies", "title": "When a pipe bursts, people call the first ad on Google. That should be you", "big": "First", "sub": "in results, for emergencies", "id": "google-ads", "logo": "https://www.google.com/s2/favicons?domain=instalatori-nonstop.ro&sz=256"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "A store that sells and processes orders on its own", "big": "100%", "sub": "automated", "id": "magazin-online", "logo": "/portfolio/chimag-logo.png"}, {"niche": "Vila Rândunica", "tag": "Tourism", "title": "Bookings straight on your site, no platform commissions", "big": "24/7", "sub": "direct bookings", "id": "creare-site", "logo": "/portfolio/vila-randunica.png"}, {"niche": "Fire Stop", "tag": "B2B services", "title": "Quote requests from companies looking for exactly your service", "big": "Google", "sub": "search campaigns", "id": "google-ads", "logo": "/portfolio/fire-stop.png"}, {"niche": "Enjoy Driving", "tag": "Education", "title": "Sell courses and vouchers online, anytime, anywhere", "big": "Online", "sub": "direct sales on site", "id": "magazin-online", "logo": "/portfolio/enjoy-driving-logo.png"}],
    formFree: "Free and with no obligation.", formServicesLabel: "What are you interested in?",
    ft: {"cta": "Get a free quote", "call": "Call us", "phone": "Phone", "email": "Email", "waText": "Talk directly to a member of our team.", "waBtn": "Message us on WhatsApp", "services": "Services", "company": "Company", "top": "Back to top", "results": "Results", "portfolio": "Portfolio", "pricing": "Pricing", "faq": "FAQ", "contact": "Contact", "terms": "Terms and conditions"},
    formName: 'Name', faqPick: 'Pick a question', years: 'years of online marketing experience',
    cases2: [{"kind": "dark", "niche": "Passenger transport", "platform": "Meta Ads", "title": "Campaign for direct calls to the dispatch line", "big": "778", "bigLabel": "calls in one month", "stats": [["Cost / call", "£3"], ["Period", "30 days"], ["Goal", "Calls"]], "id": "facebook-instagram-ads"}, {"kind": "accent", "niche": "Local services", "platform": "Google Ads", "title": "Quote requests from high-intent searches", "big": "£1.70", "bigLabel": "cost per lead", "stats": [["Leads / month", "412"], ["Conversion rate", "8.8%"], ["CTR", "9.8%"]], "id": "google-ads", "demo": true}, {"kind": "photo", "niche": "chimag.ro", "platform": "Online store", "title": "Orders, shipping labels and invoices on autopilot", "big": "100%", "bigLabel": "automated", "stats": [["Payments", "card + cash on delivery"], ["Shipping", "automatic labels"], ["Invoices", "automatic"]], "id": "magazin-online", "img": "/chimag/mobil-produs.webp"}, {"kind": "photo", "niche": "Vila Rândunica", "platform": "Website + bookings", "title": "Direct bookings, no platform commissions", "big": "24/7", "bigLabel": "online bookings", "stats": [["Calendar", "live availability"], ["Languages", "5 languages"], ["Deposit", "50% on confirmation"]], "id": "creare-site", "img": "/platforme/vila-mobil-casa.webp"}],
    casesNote: "Figures from campaigns and projects we manage; where it says “indicative”, values are rounded. Results depend on niche, offer and budget.", casesCta: "See details", demoLabel: "Indicative",
    casesMore: "See the full portfolio", casesMoreText: "More projects, websites and stores",
  },
  es: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '80+ cuentas publicitarias gestionadas'],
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
      {kicker: 'Gestión de Ads', value: '80+', text: 'cuentas gestionadas en Google, Meta y TikTok.'},
      {kicker: 'Portafolio', value: '50+', text: 'webs, tiendas y proyectos entregados.'},
      {kicker: 'Transparencia', value: '100%', text: 'Las cuentas, páginas y datos siguen siendo de tu empresa.'},
    ],
    talkTitle: 'Habla directamente con nosotros', talkText: 'Respondemos el mismo día laborable.', talkCall: 'Llamar',
    servicesBar: 'Servicios',
    sh: {"services": "Nuestros servicios", "why": "Por qué trabajar con nosotros", "problems": "Cuando los clics no traen clientes", "process": "Cómo trabajamos, paso a paso", "pricing": "Precios transparentes", "faq": "Preguntas frecuentes", "contact": "Hablemos de tu negocio", "results": "Resultados en tu sector"},
    resultsIntro: "Algunos proyectos de distintos sectores. Elige el más parecido a tu negocio.",
    cases: [{"niche": "Transporte de pasajeros", "tag": "Meta Ads", "title": "El teléfono suena cada día con clientes listos para reservar", "big": "+50", "sub": "llamadas al día", "id": "facebook-instagram-ads"}, {"niche": "Instalatori NonStop", "tag": "Urgencias 24/7", "title": "Con una tubería rota, el cliente llama al primer anuncio de Google. Ahí debes estar tú", "big": "Primero", "sub": "en resultados, en urgencias", "id": "google-ads", "logo": "https://www.google.com/s2/favicons?domain=instalatori-nonstop.ro&sz=256"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Una tienda que vende y procesa los pedidos sola", "big": "100%", "sub": "automatizada", "id": "magazin-online", "logo": "/portfolio/chimag-logo.png"}, {"niche": "Vila Rândunica", "tag": "Turismo", "title": "Reservas directas en tu web, sin comisiones de plataformas", "big": "24/7", "sub": "reservas directas", "id": "creare-site", "logo": "/portfolio/vila-randunica.png"}, {"niche": "Fire Stop", "tag": "Servicios B2B", "title": "Solicitudes de empresas que buscan justo tu servicio", "big": "Google", "sub": "campañas de búsqueda", "id": "google-ads", "logo": "/portfolio/fire-stop.png"}, {"niche": "Enjoy Driving", "tag": "Educación", "title": "Vende cursos y bonos online, a cualquier hora y desde cualquier lugar", "big": "Online", "sub": "venta directa en la web", "id": "magazin-online", "logo": "/portfolio/enjoy-driving-logo.png"}],
    formFree: "Gratis y sin compromiso.", formServicesLabel: "¿Qué te interesa?",
    ft: {"cta": "Quiero una oferta gratis", "call": "Llámanos", "phone": "Teléfono", "email": "Email", "waText": "Habla directamente con un miembro de nuestro equipo.", "waBtn": "Escríbenos por WhatsApp", "services": "Servicios", "company": "Empresa", "top": "Volver arriba", "results": "Resultados", "portfolio": "Portfolio", "pricing": "Precios", "faq": "Preguntas frecuentes", "contact": "Contacto", "terms": "Términos y condiciones"},
    formName: 'Nombre', faqPick: 'Elige una pregunta', years: 'años de experiencia en marketing online',
    cases2: [{"kind": "dark", "niche": "Transporte de pasajeros", "platform": "Meta Ads", "title": "Campaña de llamadas directas a la centralita", "big": "778", "bigLabel": "llamadas en un mes", "stats": [["Coste / llamada", "3,40 €"], ["Periodo", "30 días"], ["Objetivo", "Llamadas"]], "id": "facebook-instagram-ads"}, {"kind": "accent", "niche": "Servicios locales", "platform": "Google Ads", "title": "Solicitudes de presupuesto de búsquedas con intención", "big": "1,90 €", "bigLabel": "coste por lead", "stats": [["Leads / mes", "412"], ["Conversión", "8,8%"], ["CTR", "9,8%"]], "id": "google-ads", "demo": true}, {"kind": "photo", "niche": "chimag.ro", "platform": "Tienda online", "title": "Pedidos, envíos y facturas que se hacen solos", "big": "100%", "bigLabel": "automatizado", "stats": [["Pagos", "tarjeta + contra reembolso"], ["Envío", "etiqueta automática"], ["Facturas", "automáticas"]], "id": "magazin-online", "img": "/chimag/mobil-produs.webp"}, {"kind": "photo", "niche": "Vila Rândunica", "platform": "Web + reservas", "title": "Reservas directas, sin comisiones de plataformas", "big": "24/7", "bigLabel": "reservas online", "stats": [["Calendario", "disponibilidad en vivo"], ["Idiomas", "5 idiomas"], ["Anticipo", "50% al confirmar"]], "id": "creare-site", "img": "/platforme/vila-mobil-casa.webp"}],
    casesNote: "Cifras de campañas y proyectos que gestionamos; donde dice «orientativo», los valores están redondeados. Los resultados dependen del sector, la oferta y el presupuesto.", casesCta: "Ver detalles", demoLabel: "Orientativo",
    casesMore: "Ver todo el portafolio", casesMoreText: "Más proyectos, webs y tiendas",
  },
  it: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '80+ account pubblicitari gestiti'],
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
      {kicker: 'Gestione Ads', value: '80+', text: 'account gestiti su Google, Meta e TikTok.'},
      {kicker: 'Portfolio', value: '50+', text: 'siti, negozi e progetti consegnati.'},
      {kicker: 'Trasparenza', value: '100%', text: 'Account, pagine e dati restano della tua azienda.'},
    ],
    talkTitle: 'Parla direttamente con noi', talkText: 'Rispondiamo nello stesso giorno lavorativo.', talkCall: 'Chiama',
    servicesBar: 'Servizi',
    sh: {"services": "I nostri servizi", "why": "Perché lavorare con noi", "problems": "Quando i clic non portano clienti", "process": "Come lavoriamo, passo dopo passo", "pricing": "Prezzi trasparenti", "faq": "Domande frequenti", "contact": "Parliamo della tua attività", "results": "Risultati nel tuo settore"},
    resultsIntro: "Alcuni progetti di settori diversi. Scegli quello più vicino alla tua attività.",
    cases: [{"niche": "Trasporto passeggeri", "tag": "Meta Ads", "title": "Il telefono squilla ogni giorno con clienti pronti a prenotare", "big": "+50", "sub": "chiamate al giorno", "id": "facebook-instagram-ads"}, {"niche": "Instalatori NonStop", "tag": "Urgenze 24/7", "title": "Con un tubo rotto, il cliente chiama il primo annuncio su Google. Lì devi esserci tu", "big": "Primo", "sub": "nei risultati, per le urgenze", "id": "google-ads", "logo": "https://www.google.com/s2/favicons?domain=instalatori-nonstop.ro&sz=256"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Un negozio che vende ed elabora gli ordini da solo", "big": "100%", "sub": "automatizzato", "id": "magazin-online", "logo": "/portfolio/chimag-logo.png"}, {"niche": "Vila Rândunica", "tag": "Turismo", "title": "Prenotazioni dirette sul sito, senza commissioni dei portali", "big": "24/7", "sub": "prenotazioni dirette", "id": "creare-site", "logo": "/portfolio/vila-randunica.png"}, {"niche": "Fire Stop", "tag": "Servizi B2B", "title": "Richieste da aziende che cercano proprio il tuo servizio", "big": "Google", "sub": "campagne di ricerca", "id": "google-ads", "logo": "/portfolio/fire-stop.png"}, {"niche": "Enjoy Driving", "tag": "Formazione", "title": "Vendi corsi e voucher online, sempre e ovunque", "big": "Online", "sub": "vendita diretta sul sito", "id": "magazin-online", "logo": "/portfolio/enjoy-driving-logo.png"}],
    formFree: "Gratis e senza impegno.", formServicesLabel: "Cosa ti interessa?",
    ft: {"cta": "Voglio un preventivo gratuito", "call": "Chiamaci", "phone": "Telefono", "email": "Email", "waText": "Parla direttamente con un membro del nostro team.", "waBtn": "Scrivici su WhatsApp", "services": "Servizi", "company": "Azienda", "top": "Torna su", "results": "Risultati", "portfolio": "Portfolio", "pricing": "Prezzi", "faq": "Domande frequenti", "contact": "Contatti", "terms": "Termini e condizioni"},
    formName: 'Nome', faqPick: 'Scegli una domanda', years: 'anni di esperienza nel marketing online',
    cases2: [{"kind": "dark", "niche": "Trasporto passeggeri", "platform": "Meta Ads", "title": "Campagna per chiamate dirette al centralino", "big": "778", "bigLabel": "chiamate in un mese", "stats": [["Costo / chiamata", "3,40 €"], ["Periodo", "30 giorni"], ["Obiettivo", "Chiamate"]], "id": "facebook-instagram-ads"}, {"kind": "accent", "niche": "Servizi locali", "platform": "Google Ads", "title": "Richieste di preventivo da ricerche con intento", "big": "1,90 €", "bigLabel": "costo per lead", "stats": [["Lead / mese", "412"], ["Conversione", "8,8%"], ["CTR", "9,8%"]], "id": "google-ads", "demo": true}, {"kind": "photo", "niche": "chimag.ro", "platform": "Negozio online", "title": "Ordini, spedizioni e fatture che si fanno da soli", "big": "100%", "bigLabel": "automatizzato", "stats": [["Pagamenti", "carta + contrassegno"], ["Spedizione", "etichetta automatica"], ["Fatture", "automatiche"]], "id": "magazin-online", "img": "/chimag/mobil-produs.webp"}, {"kind": "photo", "niche": "Vila Rândunica", "platform": "Sito + prenotazioni", "title": "Prenotazioni dirette, senza commissioni dei portali", "big": "24/7", "bigLabel": "prenotazioni online", "stats": [["Calendario", "disponibilità live"], ["Lingue", "5 lingue"], ["Acconto", "50% alla conferma"]], "id": "creare-site", "img": "/platforme/vila-mobil-casa.webp"}],
    casesNote: "Dati da campagne e progetti che gestiamo; dove è indicato «indicativo», i valori sono arrotondati. I risultati dipendono da settore, offerta e budget.", casesCta: "Vedi dettagli", demoLabel: "Indicativo",
    casesMore: "Vedi tutto il portfolio", casesMoreText: "Altri progetti, siti e negozi",
  },
  ru: {
    topbar: ['Google Premier Partner', 'Meta Business Partner', '80+ рекламных аккаунтов в управлении'],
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
      {kicker: 'Управление рекламой', value: '80+', text: 'аккаунтов в Google, Meta и TikTok.'},
      {kicker: 'Портфолио', value: '50+', text: 'сайтов, магазинов и проектов.'},
      {kicker: 'Прозрачность', value: '100%', text: 'Аккаунты, страницы и данные остаются за вашей компанией.'},
    ],
    talkTitle: 'Свяжитесь с нами напрямую', talkText: 'Отвечаем в тот же рабочий день.', talkCall: 'Позвонить',
    servicesBar: 'Услуги',
    sh: {"services": "Наши услуги", "why": "Почему с нами", "problems": "Когда клики не приводят клиентов", "process": "Как мы работаем", "pricing": "Прозрачные цены", "faq": "Частые вопросы", "contact": "Давайте обсудим ваш бизнес", "results": "Результаты в вашей нише"},
    resultsIntro: "Несколько проектов из разных сфер. Выберите самый близкий к вашему бизнесу.",
    cases: [{"niche": "Пассажирские перевозки", "tag": "Meta Ads", "title": "Телефон звонит каждый день — клиенты готовы бронировать", "big": "50+", "sub": "звонков в день", "id": "facebook-instagram-ads"}, {"niche": "Instalatori NonStop", "tag": "Срочно 24/7", "title": "Когда прорвало трубу, звонят по первому объявлению в Google. Там должны быть вы", "big": "Первые", "sub": "в выдаче по срочным запросам", "id": "google-ads", "logo": "https://www.google.com/s2/favicons?domain=instalatori-nonstop.ro&sz=256"}, {"niche": "chimag.ro", "tag": "eCommerce", "title": "Магазин, который сам продаёт и обрабатывает заказы", "big": "100%", "sub": "автоматизация", "id": "magazin-online", "logo": "/portfolio/chimag-logo.png"}, {"niche": "Vila Rândunica", "tag": "Туризм", "title": "Бронирования прямо на сайте, без комиссий площадок", "big": "24/7", "sub": "прямые брони", "id": "creare-site", "logo": "/portfolio/vila-randunica.png"}, {"niche": "Fire Stop", "tag": "B2B-услуги", "title": "Заявки от компаний, которые ищут именно вашу услугу", "big": "Google", "sub": "поисковые кампании", "id": "google-ads", "logo": "/portfolio/fire-stop.png"}, {"niche": "Enjoy Driving", "tag": "Обучение", "title": "Продавайте курсы и сертификаты онлайн в любое время", "big": "Online", "sub": "прямые продажи на сайте", "id": "magazin-online", "logo": "/portfolio/enjoy-driving-logo.png"}],
    formFree: "Бесплатно и без обязательств.", formServicesLabel: "Что вас интересует?",
    ft: {"cta": "Хочу бесплатное предложение", "call": "Позвоните нам", "phone": "Телефон", "email": "Email", "waText": "Напишите напрямую сотруднику нашей команды.", "waBtn": "Написать в WhatsApp", "services": "Услуги", "company": "Компания", "top": "Наверх", "results": "Результаты", "portfolio": "Портфолио", "pricing": "Цены", "faq": "Вопросы", "contact": "Контакты", "terms": "Условия использования"},
    formName: 'Имя', faqPick: 'Выберите вопрос', years: 'лет опыта в интернет-маркетинге',
    cases2: [{"kind": "dark", "niche": "Пассажирские перевозки", "platform": "Meta Ads", "title": "Кампания на прямые звонки диспетчеру", "big": "778", "bigLabel": "звонков за месяц", "stats": [["Цена звонка", "330 ₽"], ["Период", "30 дней"], ["Цель", "Звонки"]], "id": "facebook-instagram-ads"}, {"kind": "accent", "niche": "Локальные услуги", "platform": "Google Ads", "title": "Заявки из поисковых запросов с намерением", "big": "180 ₽", "bigLabel": "цена лида", "stats": [["Лидов / мес.", "412"], ["Конверсия", "8,8%"], ["CTR", "9,8%"]], "id": "google-ads", "demo": true}, {"kind": "photo", "niche": "chimag.ro", "platform": "Интернет-магазин", "title": "Заказы, накладные и счета создаются сами", "big": "100%", "bigLabel": "автоматизация", "stats": [["Оплата", "карта + наложенный платёж"], ["Доставка", "накладная автоматически"], ["Счета", "автоматически"]], "id": "magazin-online", "img": "/chimag/mobil-produs.webp"}, {"kind": "photo", "niche": "Vila Rândunica", "platform": "Сайт + бронирование", "title": "Прямые брони без комиссий площадок", "big": "24/7", "bigLabel": "онлайн-бронирование", "stats": [["Календарь", "занятость онлайн"], ["Языки", "5 языков"], ["Предоплата", "50% при подтверждении"]], "id": "creare-site", "img": "/platforme/vila-mobil-casa.webp"}],
    casesNote: "Цифры из кампаний и проектов, которые мы ведём; где указано «ориентир», значения округлены. Результат зависит от ниши, предложения и бюджета.", casesCta: "Подробнее", demoLabel: "Ориентир",
    casesMore: "Всё портфолио", casesMoreText: "Другие проекты, сайты и магазины",
  },
};

export function getStudioText(locale: Locale): StudioText {
  return T[locale] ?? T.ro;
}
