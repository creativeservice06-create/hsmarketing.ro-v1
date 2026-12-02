import type {Detail} from '@/lib/serviceDetails';
import type {ServicePlaybook} from '@/lib/servicePlaybook';

export const SERVICE_DETAILS: Record<string, Detail> = {
  'google-ads': {
    proposition: 'Fatti trovare quando le persone cercano esattamente ciò che vendi.',
    intro: 'Una campagna Google Ads efficace parte dall’intento di ricerca, non da un gran numero di parole chiave. Individuiamo i servizi con potenziale commerciale, creiamo gruppi di annunci e annunci pertinenti e analizziamo il percorso dalla ricerca al modulo, alla chiamata o all’ordine. Non promettiamo un costo fisso per ogni nuovo cliente: concorrenza, budget e landing page influenzano i risultati.',
    outcomes: [
      {title: 'Ricerche con intento', text: 'Campagne sulla rete di ricerca organizzate per servizio, località e tipo di richiesta. Monitoriamo le espressioni che portano clienti, ma anche i termini che consumano budget inutilmente.'},
      {title: 'Controllo dell’investimento', text: 'Analizziamo offerte, budget, dispositivi e programmazione degli annunci. Facciamo aggiustamenti in base ai dati disponibili, senza cambiamenti caotici ogni giorno.'},
      {title: 'Conversioni e dati', text: 'Configuriamo e verifichiamo eventi utili, come l’invio dei moduli o i clic sul telefono; dove possibile, colleghiamo le conversioni pertinenti a Google Ads.'},
    ],
    strategy: [
      {title: 'Partiamo dall’offerta', text: 'Chiariamo i servizi da promuovere, le zone servite, i punti di forza e il budget iniziale. Scegliamo le campagne adatte, senza forzare l’uso di tutti i formati.'},
      {title: 'Creiamo annunci pertinenti', text: 'Prepariamo titoli, descrizioni ed estensioni, testiamo varianti e le allineiamo al contenuto della pagina verso cui inviamo il traffico.'},
      {title: 'Impariamo dai risultati reali', text: 'Analizziamo termini di ricerca, costi, conversioni e qualità delle richieste, poi proponiamo modifiche documentate e nuovi test.'},
    ],
    audience: 'Servizi locali, aziende B2B, corsi e attività con una domanda attiva su Google. Per i negozi online valutiamo separatamente Shopping e Performance Max.',
    report: 'Report su traffico e costi, termini di ricerca, conversioni monitorate, osservazioni e azioni consigliate per il periodo successivo.',
    related: ['tracking-conversii', 'creare-site', 'seo-tehnic'],
  },
  'facebook-instagram-ads': {
    proposition: 'Raggiungi il pubblico giusto con messaggi e creatività che spiegano l’offerta.',
    intro: 'Meta Ads consente di promuoversi su Facebook e Instagram con annunci che compaiono nei feed e nei posizionamenti degli utenti. Per le aziende il vantaggio è poter testare messaggi, immagini e pubblici, non solo mostrare un annuncio. Scegliamo l’obiettivo in base all’esigenza reale: modulo, traffico verso il sito, visibilità o vendita.',
    outcomes: [
      {title: 'Contatti tramite moduli', text: 'Quando è opportuno usiamo i moduli istantanei di Meta e lavoriamo sulle domande che aiutano a chiarire l’interesse della persona prima del contatto.'},
      {title: 'Creatività adatte al pubblico', text: 'Sviluppiamo testi e direzioni creative per il servizio promosso. Testiamo messaggi, vantaggi e formati diversi senza trattare tutti i pubblici allo stesso modo.'},
      {title: 'Misurazione e remarketing', text: 'Verifichiamo il Meta Pixel e gli eventi pertinenti, nel rispetto dei requisiti di consenso. I pubblici di remarketing vengono usati quando c’è una base giuridica e un volume sufficiente.'},
    ],
    strategy: [
      {title: 'Definiamo l’obiettivo', text: 'Stabiliamo se è più adatta una campagna per contatti, traffico o vendite e analizziamo il tipo di persona che vuoi attirare.'},
      {title: 'Testiamo le creatività', text: 'Creiamo varianti di testo e immagine, puntando alla chiarezza dell’offerta e dell’azione desiderata. Un annuncio deve promettere esattamente ciò che offre la pagina.'},
      {title: 'Ottimizziamo in base alla qualità', text: 'Il costo per modulo è solo un indicatore. Discutiamo la qualità delle richieste e adattiamo le campagne in base ai dati reali disponibili.'},
    ],
    audience: 'Corsi, servizi, brand locali e negozi che possono presentare l’offerta in modo attraente con immagini, video o esempi d’uso.',
    report: 'Budget utilizzato, messaggi e annunci testati, richieste o vendite misurate, osservazioni sui pubblici e consigli per i prossimi contenuti.',
    related: ['creare-site', 'tracking-conversii', 'tiktok-ads'],
  },
  'tiktok-ads': {
    proposition: 'Pubblicità video adattata al ritmo e al comportamento del pubblico di TikTok.',
    intro: 'Su TikTok l’annuncio deve inserirsi in modo naturale nell’esperienza di visione dei video. Partiamo dall’offerta reale dell’azienda, definiamo messaggi brevi e proponiamo formati che si possono girare o realizzare con materiali esistenti. Gestiamo le campagne e verifichiamo se le visualizzazioni si trasformano in azioni pertinenti.',
    outcomes: [
      {title: 'Un concept adatto alla piattaforma', text: 'Proponiamo brevi sceneggiature, dimostrazioni, argomenti d’acquisto o presentazioni di servizi, senza imporre la presenza del titolare davanti alla telecamera.'},
      {title: 'Campagne e pubblici', text: 'Selezioniamo gli obiettivi, organizziamo gli annunci e analizziamo frequenza, risposta del pubblico ed eventuali segnali di affaticamento creativo.'},
      {title: 'Azioni misurabili', text: 'Colleghiamo gli annunci a una landing page pertinente e, dove necessario, configuriamo il TikTok Pixel per gli eventi di contatto e vendita.'},
    ],
    strategy: [
      {title: 'L’offerta in un messaggio semplice', text: 'Individuiamo cosa può interessare l’utente nei primi secondi e a quale domanda deve rispondere l’annuncio.'},
      {title: 'Varianti e test', text: 'Consigliamo diversi attacchi, inquadrature o inviti all’azione ed evitiamo di affidarci a un solo video.'},
      {title: 'Affiniamo la distribuzione', text: 'Monitoriamo costi, visualizzazioni pertinenti e conversioni disponibili, poi testiamo ottimizzazioni di creatività e pubblici.'},
    ],
    audience: 'Brand, corsi, servizi e negozi con prodotti o vantaggi che si possono mostrare visivamente in un formato breve.',
    report: 'Annunci e concept testati, prestazioni per creatività, costi, conversioni disponibili e consigli sui contenuti per il periodo successivo.',
    related: ['facebook-instagram-ads', 'tracking-conversii', 'creare-site'],
  },
  'creare-site': {
    proposition: 'Un sito chiaro, veloce e pronto per i contatti e la pubblicità.',
    intro: 'Il sito è il luogo in cui un annuncio deve mantenere la sua promessa. Realizziamo siti vetrina e landing page che spiegano il servizio in modo comprensibile per il cliente: cosa offri, a chi ti rivolgi, come lavori e come contattarti. Ci concentriamo su struttura, versione mobile ed elementi utili per SEO e conversioni.',
    outcomes: [
      {title: 'Un’architettura utile', text: 'Pianifichiamo pagine, menu e percorsi di navigazione, così l’utente trova rapidamente le informazioni importanti.'},
      {title: 'Design responsive', text: 'Realizziamo interfacce leggibili su smartphone e desktop, con una gerarchia corretta dei titoli, immagini adatte ed elementi di contatto visibili.'},
      {title: 'Una base per la pubblicità', text: 'Prepariamo le pagine per le campagne e per l’integrazione degli strumenti di analytics e conversione; verifichiamo i metadati essenziali e la velocità percepita.'},
    ],
    strategy: [
      {title: 'Struttura basata sugli obiettivi', text: 'Definiamo le pagine necessarie, i contenuti prioritari e le azioni da monitorare: chiamate, moduli o ordini.'},
      {title: 'Design e implementazione', text: 'Realizziamo e adattiamo i componenti, verifichiamo la navigazione e chiediamo un riscontro sui contenuti.'},
      {title: 'Lancio e manutenzione', text: 'Testiamo moduli, link, visualizzazione da mobile e indicizzabilità, poi possiamo garantire modifiche e assistenza successiva.'},
    ],
    audience: 'Aziende che avviano la propria presenza online, rinnovano il sito o hanno bisogno di pagine dedicate per le campagne pubblicitarie.',
    report: 'Elenco delle pagine e funzionalità consegnate, verifiche tecniche, elementi SEO implementati e consigli per ampliare i contenuti.',
    related: ['google-ads', 'tracking-conversii', 'seo-tehnic'],
  },
  'magazin-online': {
    proposition: 'Un negozio in cui l’acquirente trova il prodotto e completa l’ordine più facilmente.',
    intro: 'Un negozio online ha bisogno di più di immagini e di un carrello. Organizziamo il catalogo, la presentazione dei prodotti, la navigazione e i passaggi del checkout in modo che l’esperienza sia chiara. Prepariamo anche gli elementi necessari per la pubblicità e la misurazione degli ordini.',
    outcomes: [
      {title: 'Un catalogo ben organizzato', text: 'Categorie e pagine prodotto coerenti, informazioni essenziali facili da trovare e filtri utili, se adatti alle dimensioni del catalogo.'},
      {title: 'Un ordine più semplice', text: 'Analizziamo il carrello, i moduli di checkout e i metodi di pagamento e consegna per ridurre la confusione al momento dell’acquisto.'},
      {title: 'Dati per le campagne', text: 'Prepariamo gli eventi e-commerce e le integrazioni necessarie per Google, Meta o TikTok, in base alla piattaforma e ai requisiti del progetto.'},
    ],
    strategy: [
      {title: 'Definiamo la struttura del negozio', text: 'Partiamo dal tipo di prodotti, dalle categorie, dagli attributi, dalle varianti e dalle modalità di consegna e pagamento.'},
      {title: 'Implementiamo il percorso d’acquisto', text: 'Realizziamo le pagine, verifichiamo l’esperienza da mobile e testiamo il processo d’ordine dall’inizio alla conferma.'},
      {title: 'Prepariamo la crescita', text: 'Parliamo di catalogo, feed di prodotti, remarketing e delle modifiche necessarie man mano che l’offerta cresce.'},
    ],
    audience: 'Negozi nuovi, attività che passano dall’offline all’online e commercianti che devono rinnovare un’esperienza d’acquisto esistente.',
    report: 'Verifiche del checkout, configurazioni implementate, eventi di acquisto testati e passaggi di miglioramento per catalogo e pubblicità.',
    related: ['tracking-conversii', 'google-ads', 'facebook-instagram-ads'],
  },
  'tracking-conversii': {
    proposition: 'Capisci cosa succede dopo il clic, non solo quante persone hanno visto l’annuncio.',
    intro: 'Dati configurati correttamente aiutano a distinguere tra visitatori e azioni di valore. Installiamo o verifichiamo Google Analytics 4 e Google Tag Manager e stabiliamo quali eventi vale la pena monitorare. Per le campagne possiamo configurare conversioni pertinenti, testate in condizioni reali e nel rispetto della soluzione di consenso del sito.',
    outcomes: [
      {title: 'Piano di misurazione', text: 'Definiamo cosa significa una richiesta utile per l’azienda: modulo inviato, clic sul telefono, acquisto o un’altra azione specifica.'},
      {title: 'Implementazioni testate', text: 'Verifichiamo che gli eventi si attivino e vengano trasmessi agli strumenti necessari, riducendo il rischio di dati duplicati.'},
      {title: 'Interpretazione corretta', text: 'Spieghiamo i limiti della misurazione e la differenza tra un clic sul numero di telefono e una chiamata effettivamente avvenuta.'},
    ],
    strategy: [
      {title: 'Verifichiamo l’installazione', text: 'Controlliamo tag, eventi, account e il modo in cui viene gestito il consenso.'},
      {title: 'Configuriamo le conversioni', text: 'Implementiamo e testiamo gli eventi, i loro nomi e i collegamenti con le piattaforme pubblicitarie.'},
      {title: 'Documentiamo il risultato', text: 'Prepariamo un elenco chiaro degli eventi attivi e del loro significato, così i report possono essere usati per ottimizzare.'},
    ],
    audience: 'Aziende che investono in pubblicità, siti con moduli e negozi online che hanno bisogno di una misurazione coerente delle conversioni.',
    report: 'Eventi configurati, verifiche, possibili limiti di attribuzione e consigli per migliorare la qualità dei dati.',
    related: ['google-ads', 'facebook-instagram-ads', 'tiktok-ads'],
  },
  'seo-tehnic': {
    proposition: 'Aiutiamo i motori di ricerca a esplorare e comprendere meglio le pagine.',
    intro: 'La SEO tecnica è una base solida per i contenuti e i servizi presentati. Verifichiamo indicizzazione, struttura degli URL, metadati, link interni ed esperienza da mobile. Correggiamo i blocchi individuati e diamo priorità alle modifiche sensate per quel sito, senza promettere la prima posizione su Google.',
    outcomes: [
      {title: 'Indicizzazione e struttura', text: 'Analizziamo Google Search Console, la sitemap XML, il robots.txt, i canonical e quali pagine dovrebbero o non dovrebbero essere indicizzate.'},
      {title: 'SEO on-page', text: 'Verifichiamo title, description, gerarchia delle intestazioni, testi alternativi importanti e link interni tra le pagine.'},
      {title: 'Esperienza e prestazioni', text: 'Cerchiamo problemi che incidono su mobile, velocità percepita o navigazione, poi proponiamo correzioni in ordine di impatto.'},
    ],
    strategy: [
      {title: 'Valutiamo la situazione attuale', text: 'Analizziamo le pagine principali, i segnali disponibili ed eventuali errori di indicizzazione.'},
      {title: 'Stabiliamo le priorità', text: 'Separiamo i problemi critici dalle ottimizzazioni utili e discutiamo cosa si può implementare in modo realistico.'},
      {title: 'Ricontrolliamo', text: 'Dopo le modifiche verifichiamo il funzionamento, l’accesso dei crawler e i dati disponibili in Search Console.'},
    ],
    audience: 'Siti vetrina, aziende con più pagine di servizio e negozi online che vogliono una base tecnica più pulita per la ricerca organica.',
    report: 'Risultati tecnici, interventi effettuati, pagine interessate e passi consigliati per contenuti e sviluppi successivi.',
    related: ['creare-site', 'tracking-conversii', 'google-ads'],
  },
};

export const SERVICE_PLAYBOOK: Record<string, ServicePlaybook> = {
  'google-ads': {
    heading: 'Cosa ottimizziamo in un account Google Ads dopo il lancio?',
    intro: 'La struttura iniziale è solo il punto di partenza. Le decisioni successive si basano sui termini di ricerca reali, sulla pertinenza degli annunci e sulle richieste monitorate sul sito.',
    decisions: [
      {title: 'Parole chiave e ricerche', explanation: 'Separiamo le espressioni con intento commerciale dalle ricerche informative. Verifichiamo i report dei termini e aggiungiamo esclusioni per il traffico non adatto.'},
      {title: 'Annunci e pagine', explanation: 'Allineiamo i messaggi degli annunci al servizio promosso, alla zona servita e alla landing page. Modifichiamo titoli, testi e pulsanti di contatto.'},
      {title: 'Budget e conversioni', explanation: 'Analizziamo i costi, la distribuzione del budget e le azioni misurate. Non trattiamo un semplice clic sul telefono come un contratto firmato.'},
    ],
    indicators: [
      {name: 'Termini di ricerca', meaning: 'Cosa hanno cercato le persone che hanno visto o cliccato l’annuncio.'},
      {name: 'Costo per conversione misurata', meaning: 'Il rapporto tra il budget speso e le azioni monitorate; richiede eventi configurati correttamente.'},
      {name: 'Qualità delle richieste', meaning: 'Il riscontro dell’azienda su chiamate, moduli e clienti reali.'},
    ],
    expectation: 'Performance Max, Search, Shopping o altri formati vengono scelti in base agli obiettivi e ai dati disponibili. Non attiviamo automaticamente tutti i tipi di campagna e non garantiamo un costo fisso per cliente.',
  },
  'facebook-instagram-ads': {
    heading: 'Come costruiamo annunci Facebook e Instagram che vale la pena testare?',
    intro: 'Meta Ads può generare interesse prima che qualcuno cerchi attivamente un servizio. Contano l’offerta, le creatività e il modo in cui filtriamo o verifichiamo le richieste.',
    decisions: [
      {title: 'Obiettivo e percorso di contatto', explanation: 'Scegliamo tra moduli istantanei, visite al sito o campagne di vendita in base al tipo di attività e ai dati che possiamo misurare.'},
      {title: 'Creatività e messaggi', explanation: 'Prepariamo varianti di testo e consigli per immagini o video per Feed, Stories o Reels. Testiamo un’idea chiara, senza cambiare tutto contemporaneamente.'},
      {title: 'Pubblici e verifiche', explanation: 'Rivediamo la pertinenza del pubblico, la frequenza degli annunci e il riscontro sulle richieste. Usiamo il remarketing solo quando ci sono dati e autorizzazioni adeguati.'},
    ],
    indicators: [
      {name: 'Costo per modulo', meaning: 'Il budget rapportato ai moduli inviati su Meta o sul sito.'},
      {name: 'Richieste qualificate', meaning: 'Le richieste in linea con la tua offerta, la tua zona e le tue condizioni, confermate dal tuo team.'},
      {name: 'Prestazioni delle creatività', meaning: 'Le differenze tra i messaggi e i formati pubblicitari testati.'},
    ],
    expectation: 'Meta Pixel e Conversions API possono richiedere implementazioni e configurazioni aggiuntive. I numeri della piattaforma non rappresentano automaticamente vendite o contatti validati.',
  },
  'tiktok-ads': {
    heading: 'Cosa conta in una campagna TikTok Ads ben preparata?',
    intro: 'Gli annunci video devono spiegare rapidamente cosa offri. Testare le creatività e la landing page è spesso più importante della semplice scelta di un pubblico.',
    decisions: [
      {title: 'La scelta del messaggio video', explanation: 'Definiamo la prima inquadratura, la dimostrazione del prodotto o del servizio e l’invito all’azione. Consigliamo varianti che il pubblico possa capire senza contesto.'},
      {title: 'Struttura della campagna', explanation: 'Organizziamo i test in base a budget, obiettivo e creatività disponibili. Non consigliamo TikTok a ogni azienda, se l’offerta non è adatta alla piattaforma.'},
      {title: 'La visita e l’evento monitorato', explanation: 'Verifichiamo che la pagina si carichi rapidamente da mobile e che il modulo, l’ordine o un’altra conversione si possano misurare con la configurazione tecnica esistente.'},
    ],
    indicators: [
      {name: 'Risposta al video', meaning: 'Visualizzazioni pertinenti e interazioni utili, interpretate nel contesto dell’obiettivo.'},
      {name: 'Visite e azioni', meaning: 'Traffico verso la landing page ed eventi monitorati correttamente.'},
      {name: 'Differenze tra creatività', meaning: 'Quali concept video hanno funzionato meglio nello stesso periodo di test.'},
    ],
    expectation: 'La produzione effettiva dei video e i diritti di utilizzo vengono definiti nell’offerta di collaborazione. Il numero di visualizzazioni non garantisce clienti.',
  },
  'creare-site': {
    heading: 'Come prepariamo un sito utile sia per i visitatori sia per la pubblicità?',
    intro: 'Un sito vetrina non è fatto solo di colori e animazioni. Le informazioni devono essere organizzate in modo che il cliente trovi il servizio, capisca l’offerta e possa chiedere dettagli.',
    decisions: [
      {title: 'Struttura e contenuti', explanation: 'Definiamo le pagine importanti, l’ordine delle informazioni e i link interni. Usiamo titoli che descrivono davvero il servizio, non formule vuote.'},
      {title: 'Esperienza da mobile', explanation: 'Testiamo menu, leggibilità, pulsanti di chiamata e moduli su schermi di diverse dimensioni. Evitiamo elementi visivi che rallentano il caricamento o rendono difficile il contatto.'},
      {title: 'Preparazione al lancio', explanation: 'Prima della pubblicazione verifichiamo metadati, indicizzabilità, versione HTTPS e gli elementi di misurazione concordati.'},
    ],
    indicators: [
      {name: 'Moduli funzionanti', meaning: 'Le richieste di contatto arrivano alla destinazione configurata e possono essere verificate.'},
      {name: 'Pagine accessibili', meaning: 'Navigazione corretta da mobile e desktop, senza elementi essenziali bloccati.'},
      {name: 'Visibilità tecnica', meaning: 'Sitemap, canonical, indicizzazione e prestazioni monitorate dopo la pubblicazione.'},
    ],
    expectation: 'Dominio, hosting, testi, foto professionali, integrazioni particolari e manutenzione vengono chiariti prima del preventivo. Il design da solo non garantisce posizioni su Google.',
  },
  'magazin-online': {
    heading: 'Cosa verifichiamo perché un negozio online possa ricevere e misurare gli ordini?',
    intro: 'Un negozio funzionante deve collegare il catalogo alla navigazione, al carrello, al checkout e agli eventi di acquisto. Diamo priorità all’esperienza dell’acquirente e alla correttezza dei dati.',
    decisions: [
      {title: 'Prodotti e categorie', explanation: 'Definiamo filtri, categorie e informazioni utili all’acquirente: prezzo, disponibilità, consegna, foto e opzioni pertinenti.'},
      {title: 'Il flusso dell’ordine', explanation: 'Testiamo l’aggiunta al carrello, i metodi di consegna e pagamento, i messaggi di errore e la conferma dell’ordine da mobile e desktop.'},
      {title: 'Dati per le campagne', explanation: 'Se necessario prepariamo feed di prodotti ed eventi e-commerce, poi verifichiamo che i valori degli ordini vengano trasmessi senza duplicazioni.'},
    ],
    indicators: [
      {name: 'Ordini completati', meaning: 'Verifica tecnica degli ordini confermati e dei problemi nel checkout.'},
      {name: 'L’evento purchase', meaning: 'Gli acquisti monitorati e il loro valore, solo se l’integrazione è configurata e testata.'},
      {name: 'Catalogo prodotti', meaning: 'La correttezza delle informazioni inviate alle integrazioni e alle piattaforme pubblicitarie.'},
    ],
    expectation: 'Numero di prodotti, metodi di pagamento, ERP, corrieri, app e abbonamenti esterni influiscono sul preventivo. Le integrazioni vengono definite prima dell’implementazione.',
  },
  'tracking-conversii': {
    heading: 'Come distinguiamo un evento registrato da un risultato reale?',
    intro: 'Il piano di misurazione stabilisce esattamente cosa chiamiamo conversione: modulo inviato, tocco sul numero di telefono o ordine confermato. Ogni azione ha un significato diverso.',
    decisions: [
      {title: 'Audit dei tag', explanation: 'Facciamo l’inventario di GA4, Google Tag Manager, degli eventi esistenti e di eventuali duplicazioni. Verifichiamo cosa si può misurare con la soluzione tecnica attuale.'},
      {title: 'Piano degli eventi', explanation: 'Definiamo nomi e condizioni per form_submit, contact_phone, begin_checkout, purchase e altre azioni pertinenti, senza chiamare vendita ogni clic.'},
      {title: 'Test e consenso', explanation: 'Convalidiamo gli eventi con gli strumenti di diagnostica e verifichiamo l’implementazione del consenso dove necessaria.'},
    ],
    indicators: [
      {name: 'Eventi corretti', meaning: 'Azioni che si attivano solo quando le condizioni stabilite sono soddisfatte.'},
      {name: 'Duplicazioni ed errori', meaning: 'Individuazione e correzione di attivazioni multiple o mancanti.'},
      {name: 'Importazione nelle piattaforme', meaning: 'Dati disponibili per ottimizzare Google Ads o altre campagne dopo la configurazione.'},
    ],
    expectation: 'La misurazione è influenzata da consenso, browser, blocco dei cookie e limiti di ogni piattaforma. Il clic sul telefono non dimostra che la chiamata sia stata accolta.',
  },
  'seo-tehnic': {
    heading: 'Cosa verifichiamo in un audit SEO tecnico orientato alla soluzione?',
    intro: 'Analizziamo se i motori di ricerca possono scoprire e interpretare correttamente le pagine importanti. Diamo priorità agli errori che incidono su scansione, indicizzazione ed esperienza degli utenti.',
    decisions: [
      {title: 'Scansione e indicizzazione', explanation: 'Verifichiamo pagine escluse, reindirizzamenti, codici HTTP, regole robots e sitemap, con Search Console e le ispezioni necessarie.'},
      {title: 'Segnali e struttura', explanation: 'Rivediamo title univoci, canonical, breadcrumb, link interni e struttura delle pagine di servizio.'},
      {title: 'Priorità di implementazione', explanation: 'Separiamo i problemi critici dai consigli secondari, poi ritestiamo le correzioni e monitoriamo i risultati nel tempo.'},
    ],
    indicators: [
      {name: 'Indicizzazione e copertura', meaning: 'Le pagine idonee e i motivi per cui alcune sono escluse da Google.'},
      {name: 'Impressioni e clic organici', meaning: 'Tendenze di Search Console, interpretate per pagina e per ricerca.'},
      {name: 'Esperienza ed errori', meaning: 'Problemi tecnici individuati e correzioni convalidate dopo l’intervento.'},
    ],
    expectation: 'La SEO tecnica è una delle componenti della visibilità organica. Non garantisce una determinata posizione su Google e non sostituisce automaticamente la strategia editoriale, i contenuti o l’autorevolezza del dominio.',
  },
};
