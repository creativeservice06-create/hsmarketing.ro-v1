import type {Service} from '@/lib/site';

export const SERVICES: Service[] = [
  {
    slug: 'google-ads', name: 'Google Ads', eyebrow: 'PUBBLICITÀ SU GOOGLE',
    title: 'Gestione Google Ads per aziende: campagne PPC e ottimizzazione',
    short: 'Campagne sulla rete di ricerca e altri formati scelti in base agli obiettivi, ottimizzati per contatti e vendite.',
    description: 'Aiutiamo le aziende a raggiungere le persone che cercano attivamente i loro prodotti o servizi. Creiamo e ottimizziamo campagne, landing page e la misurazione delle richieste.',
    points: ['Campagne sulla rete di ricerca, Performance Max o altri formati adatti', 'Parole chiave e termini di ricerca verificati', 'Monitoraggio del budget e ottimizzazione continua', 'Misurazione di moduli, chiamate e ordini'],
    deliverables: ['Analisi degli obiettivi e dei servizi promossi', 'Struttura delle campagne e degli annunci', 'Configurazione e verifica delle conversioni', 'Ottimizzazione e report periodici'],
    priceNote: 'La gestione può partire da 200 RON / settimana con il pacchetto START; il budget pubblicitario si paga a parte.',
    brand: 'google',
    faq: [
      {question: 'Il budget di Google Ads è incluso nell’abbonamento?', answer: 'No. La tariffa di Hard Service riguarda la gestione, mentre il budget degli annunci si paga direttamente a Google.'},
      {question: 'Quanto tempo serve per vedere i primi risultati?', answer: 'Dipende dal settore, dalla concorrenza e dal budget. Le campagne possono generare traffico rapidamente, ma ottimizzarle per richieste pertinenti richiede dati e aggiustamenti.'},
      {question: 'Posso iniziare con un budget ridotto?', answer: 'Sì. Concordiamo un budget di test realistico per il servizio promosso, senza garantire un numero fisso di contatti.'},
    ],
  },
  {
    slug: 'facebook-instagram-ads', name: 'Facebook & Instagram Ads', eyebrow: 'META ADS',
    title: 'Pubblicità su Facebook e Instagram per aziende e negozi online',
    short: 'Lead Ads, traffico e campagne di vendita, con creatività adatte al tuo pubblico.',
    description: 'Gestiamo annunci su Facebook e Instagram orientati alla visibilità, alle richieste o alle vendite, in base al tipo di attività.',
    points: ['Campagne Lead Ads, traffico e conversioni', 'Testi, varianti degli annunci e test', 'Pubblici e remarketing dove pertinente', 'Meta Pixel ed eventi di conversione'],
    deliverables: ['Strategia di campagna', 'Configurazione e gestione degli annunci', 'Test delle varianti di messaggio', 'Report e ottimizzazione'],
    priceNote: 'Disponibile nei pacchetti di gestione; il budget Meta è separato dalla tariffa di Hard Service.',
    brand: 'meta',
    faq: [
      {question: 'Avete bisogno di accedere alla mia pagina Facebook?', answer: 'Sì, per la gestione servono le autorizzazioni appropriate in Meta Business Suite.'},
      {question: 'Si può fare pubblicità senza un sito web?', answer: 'Per alcuni obiettivi possiamo usare i moduli istantanei di Meta, ma un sito o una landing page può essere utile.'},
    ],
  },
  {
    slug: 'tiktok-ads', name: 'TikTok Ads', eyebrow: 'PUBBLICITÀ VIDEO',
    title: 'Pubblicità TikTok Ads: annunci video per aziende',
    short: 'Campagne video e test dei messaggi per il pubblico giusto.',
    description: 'Creiamo campagne TikTok collegate alla tua offerta, alle landing page e alla misurazione delle azioni importanti.',
    points: ['Strategia e struttura delle campagne', 'Consigli per i contenuti video', 'Targeting e ottimizzazione', 'TikTok Pixel e conversioni'],
    deliverables: ['Piano pubblicitario', 'Configurazione degli annunci', 'Implementazione del tracciamento, se necessario', 'Report della campagna'],
    priceNote: 'Il prezzo si stabilisce in base al numero di campagne e al volume di lavoro.',
    brand: 'tiktok',
    faq: [{question: 'Devo comparire di persona nei video?', answer: 'Non necessariamente. Possiamo pianificare annunci con dimostrazioni di prodotto, video già esistenti o altri formati adatti.'}],
  },
  {
    slug: 'creare-site', name: 'Realizzazione siti web', eyebrow: 'SITI WEB E LANDING PAGE',
    title: 'Realizzazione di siti vetrina e landing page professionali',
    short: 'Siti responsive, chiari e veloci che presentano bene l’offerta dell’azienda.',
    description: 'Realizziamo e ottimizziamo siti vetrina e landing page per aziende che vogliono un processo di contatto semplice.',
    points: ['Struttura chiara e design responsive', 'Pulsanti di chiamata e moduli', 'SEO tecnica di base', 'Integrazione della misurazione delle conversioni'],
    deliverables: ['Analisi e struttura delle pagine', 'Design e implementazione', 'Moduli e accessibilità', 'Verifica tecnica prima del lancio'],
    priceNote: 'I progetti di realizzazione siti ricevono un preventivo dedicato; non sono inclusi automaticamente in tutti gli abbonamenti.',
    brand: 'web',
    faq: [{question: 'Dominio e hosting sono inclusi?', answer: 'Dominio, hosting e altri costi esterni vengono discussi separatamente, prima dell’inizio del progetto.'}],
  },
  {
    slug: 'magazin-online', name: 'Negozi online', eyebrow: 'E-COMMERCE',
    title: 'Realizzazione di negozi online con pagine ottimizzate per la vendita',
    short: 'Catalogo, carrello e checkout, collegati al tracciamento delle campagne.',
    description: 'Sviluppiamo negozi online con una struttura facile da usare e gli elementi necessari per Google Ads, Meta Ads e la misurazione degli ordini.',
    points: ['Pagine prodotto e categorie', 'Carrello, checkout e organizzazione del catalogo', 'Integrazione del tracciamento e-commerce', 'Base tecnica per le campagne di prodotto'],
    deliverables: ['Architettura del negozio', 'Implementazione delle funzionalità', 'Verifica del processo d’ordine', 'Integrazione con gli strumenti richiesti'],
    priceNote: 'Preventivo personalizzato in base al numero di prodotti e alle integrazioni.',
    brand: 'shop',
    faq: [{question: 'Posso promuovere il negozio su Google e Meta?', answer: 'Sì, dopo aver configurato e validato i componenti necessari, inclusi il catalogo e la misurazione degli eventi pertinenti.'}],
  },
  {
    slug: 'tracking-conversii', name: 'Tracciamento conversioni', eyebrow: 'ANALYTICS E GTM',
    title: 'Configurazione di GA4, GTM e tracciamento delle conversioni per siti web',
    short: 'GA4, Google Tag Manager ed eventi misurati correttamente.',
    description: 'Verifichiamo e implementiamo la misurazione delle azioni importanti, così puoi prendere decisioni basate sui dati.',
    points: ['GA4 e Google Tag Manager', 'Eventi e conversioni per i moduli', 'Tracciamento dei clic sul numero di telefono', 'Misurazione degli ordini per l’e-commerce'],
    deliverables: ['Audit dell’implementazione esistente', 'Piano di misurazione', 'Configurazione degli eventi', 'Test e documentazione'],
    priceNote: 'Il prezzo dipende dalla complessità e dagli strumenti già in uso.',
    brand: 'analytics',
    faq: [{question: 'Il clic sul pulsante di chiamata equivale a una chiamata effettiva?', answer: 'No. Il clic è un evento distinto; le chiamate effettive richiedono soluzioni di misurazione aggiuntive, dove disponibili.'}],
  },
  {
    slug: 'seo-tehnic', name: 'SEO tecnica', eyebrow: 'SEO E STRUTTURA',
    title: 'Ottimizzazione SEO tecnica: indicizzazione, struttura e prestazioni web',
    short: 'Indicizzazione, struttura, prestazioni ed elementi tecnici essenziali.',
    description: 'Correggiamo i problemi di struttura e indicizzazione e verifichiamo i segnali tecnici del sito.',
    points: ['Indicizzazione e scansione', 'Canonical, sitemap e robots', 'Struttura semantica e link interni', 'Prestazioni ed esperienza da mobile'],
    deliverables: ['Audit tecnico', 'Elenco delle priorità', 'Interventi concordati', 'Verifica in Search Console'],
    priceNote: 'La SEO tecnica viene preventivata in base al numero di pagine e alla complessità.',
    brand: 'seo',
    faq: [{question: 'La SEO tecnica garantisce la prima pagina su Google?', answer: 'No. La SEO tecnica è una parte del processo; il posizionamento dipende anche da pertinenza, concorrenza, contenuti e altri segnali.'}],
  },
];

export const PACKAGES = [
  {name: 'START', price: '200', intro: 'Per la presenza online e le prime campagne', featured: false, items: ['Gestione di Google Ads o Facebook Ads', 'Configurazione della struttura di campagna e dei pubblici', 'Ottimizzazione settimanale e monitoraggio', 'Report mensile con spiegazioni chiare', 'Supporto per piccole modifiche a pagine o messaggi']},
  {name: 'SILVER', price: '350', intro: 'Per le aziende che vogliono più contatti', featured: true, items: ['Gestione di Google Ads e/o Facebook Ads', 'Aggiornamenti e manutenzione del sito', 'Tracciamento conversioni e verifiche in GA4 / GTM', 'Ottimizzazione di landing page e moduli', 'Consigli mensili per campagne e contenuti']},
  {name: 'PROFESSIONAL', price: '400', intro: 'Per una gestione estesa e un supporto continuo', featured: false, items: ['Gestione di Google Ads + Facebook Ads', 'Modifiche e ottimizzazione del sito', 'Tracciamento avanzato e verifica delle conversioni', 'Strategia, assistenza telefonica e nuove idee', 'Preparazione di report e priorità di lavoro']},
];

export const FAQ = [
  {question: 'Cosa include l’abbonamento di gestione?', answer: 'Include le attività elencate nel pacchetto scelto. All’inizio stabiliamo con precisione il numero di campagne e il volume di lavoro.'},
  {question: 'Il budget pubblicitario è incluso nel prezzo?', answer: 'No. La tariffa indicata riguarda la gestione; il budget di Google, Meta o TikTok si paga separatamente alle piattaforme.'},
  {question: 'In quanto tempo arrivano i primi risultati?', answer: 'Dipende dal settore, dalla concorrenza, dal budget e dall’offerta. Alcune campagne portano traffico subito, ma ottenere e ottimizzare le richieste richiede tempo e dati.'},
  {question: 'Posso iniziare con un solo servizio?', answer: 'Sì. Puoi iniziare con Google Ads, Facebook Ads o un altro servizio, in base ai tuoi obiettivi e al pacchetto.'},
  {question: 'Il pacchetto si può modificare in seguito?', answer: 'Sì. Le modifiche vengono discusse in anticipo e definite in base al volume di lavoro.'},
  {question: 'Come misurate i risultati?', answer: 'Dove possibile configuriamo eventi per moduli, clic sul telefono e ordini, quindi analizziamo le prestazioni nelle piattaforme pertinenti.'},
  {question: 'È obbligatorio avere già un sito?', answer: 'No. Possiamo valutare la realizzazione di un sito o di una landing page prima di avviare la pubblicità.'},
];

export const SERVICE_SEO: Record<string, {title: string; description: string}> = {
  'google-ads': {title: 'Gestione Google Ads e campagne PPC', description: 'Gestione Google Ads per aziende: campagne sulla rete di ricerca, parole chiave, misurazione delle conversioni, ottimizzazione del budget e report. Richiedi un preventivo a Hard Service.'},
  'facebook-instagram-ads': {title: 'Pubblicità Facebook e Instagram Ads', description: 'Gestione Meta Ads: annunci su Facebook e Instagram, Lead Ads, test creativi, Pixel, remarketing e report per aziende.'},
  'tiktok-ads': {title: 'Gestione TikTok Ads per aziende', description: 'Pubblicità TikTok Ads con annunci video, configurazione delle campagne, TikTok Pixel, test dei contenuti e ottimizzazione in base ai risultati.'},
  'creare-site': {title: 'Realizzazione siti vetrina e landing page', description: 'Realizzazione di siti professionali responsive, pagine di servizio, landing page, SEO tecnica di base, moduli e tracciamento delle conversioni.'},
  'magazin-online': {title: 'Realizzazione negozi online ed e-commerce', description: 'Realizzazione di negozi online: categorie, pagine prodotto, carrello, checkout, integrazioni, SEO tecnica e tracciamento degli ordini con analytics.'},
  'tracking-conversii': {title: 'Configurazione GA4, GTM e tracciamento conversioni', description: 'Tracciamento delle conversioni con Google Analytics 4 e Tag Manager: moduli, clic sul numero di telefono, eventi e-commerce, test e report.'},
  'seo-tehnic': {title: 'Servizi di SEO tecnica: audit e indicizzazione', description: 'Audit SEO tecnico: sitemap, indicizzazione su Google, canonical, link interni, title SEO, struttura semantica e prestazioni da mobile.'},
};
