/** Ghiduri (articole) în română, scrise pe căutările reale din Google Search Console. */
export type Block = {h2: string; p?: string[]; list?: string[]};
export type Article = {
  slug: string;
  title: string;          // H1
  seoTitle: string;       // <title>
  description: string;    // meta description
  excerpt: string;        // text pe cardul din listă
  date: string;           // ISO
  readMin: number;
  service: string;        // slug-ul paginii de serviciu legate
  serviceLabel: string;
  intro: string;
  blocks: Block[];
  faq: {q: string; a: string}[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'cat-costa-promovarea-pe-facebook-si-instagram',
    title: 'Cât costă promovarea pe Facebook și Instagram pentru o firmă',
    seoTitle: 'Cât costă promovarea pe Facebook și Instagram în 2026',
    description: 'Ce plătești când faci reclame pe Facebook și Instagram: bugetul pentru reclame, administrarea și materialele. Cum alegi un buget de pornire și ce rezultate să aștepți.',
    excerpt: 'Bugetul de reclame, administrarea și materialele: ce plătești de fapt și cum alegi un buget de pornire realist.',
    date: '2026-12-14',
    readMin: 6,
    service: 'facebook-instagram-ads',
    serviceLabel: 'Promovare Facebook și Instagram',
    intro: 'Când întrebi „cât costă promovarea pe Instagram” primești de obicei un singur număr. În realitate sunt trei costuri diferite, iar dacă le amesteci e greu să compari ofertele. Mai jos le găsești explicate simplu, plus câteva sfaturi ca banii să ajungă la oameni care chiar pot deveni clienți.',
    blocks: [
      {h2: 'Cele trei costuri ale unei campanii', p: ['Orice promovare plătită pe Facebook și Instagram are trei părți. Merită să le vezi separat în orice ofertă primești.'], list: [
        'Bugetul de reclame: banii pe care îi plătești direct către Meta (compania care deține Facebook și Instagram). Îi alegi tu și îi poți opri oricând.',
        'Administrarea: munca celui care face reclamele, alege publicul, le urmărește și le îmbunătățește. La noi pornește de la 200 lei pe săptămână.',
        'Materialele: pozele și clipurile din reclame. Pot fi ale tale, făcute cu telefonul, sau pregătite special.',
      ]},
      {h2: 'De ce nu există un preț fix pentru o reclamă', p: [
        'Meta funcționează ca o licitație. Mai multe firme vor să apară în fața acelorași oameni, iar prețul depinde de câtă concurență ai, de publicul ales, de perioada din an și de cât de bună este reclama ta.',
        'O reclamă clară, care îi interesează pe oameni, ajunge de obicei mai ieftin la mai mulți oameni decât una neclară. De aceea, textul și imaginea contează la fel de mult ca bugetul.',
      ]},
      {h2: 'Cum alegi un buget de pornire', p: ['Nu începe cu un buget mare pe care nu-l poți susține. Mai util e un test de câteva săptămâni, din care să înveți ce funcționează.'], list: [
        'Stabilește ce vrei să primești: apeluri, mesaje, formulare completate sau comenzi pe site.',
        'Pornește cu un buget zilnic pe care îl poți ține cel puțin 3–4 săptămâni fără să te stresezi.',
        'Încearcă 2–3 variante de reclamă, nu una singură.',
        'După primele săptămâni păstrează ce aduce cereri și oprește restul.',
      ]},
      {h2: 'Ce rezultate să aștepți', p: [
        'Primele mesaje sau apeluri pot veni chiar din primele zile. Reclamele devin însă cu adevărat eficiente după ce vezi câteva săptămâni de date: ce public răspunde, ce mesaj merge, la ce ore te contactează oamenii.',
        'Oricine îți promite un număr fix de clienți înainte să știe ce vinzi și unde nu îți spune adevărul. Un partener bun îți explică ce e realist pentru domeniul tău și îți arată lunar ce a funcționat.',
      ]},
      {h2: 'Unde se pierd cei mai mulți bani', list: [
        'Butonul „Promovează” de pe pagină, folosit fără un obiectiv clar: aduce like-uri, nu clienți.',
        'Publicul prea larg sau prea îngust.',
        'Reclame care nu spun clar ce oferi și cât costă.',
        'Nimeni nu răspunde repede la mesaje și apeluri. O cerere la care răspunzi peste o zi e de multe ori pierdută.',
        'Lipsa măsurării: nu știi ce reclamă a adus clientul.',
      ]},
    ],
    faq: [
      {q: 'Bugetul pentru reclame e inclus în prețul administrării?', a: 'Nu. Administrarea plătește munca. Bugetul de reclame îl plătești direct către Meta, cu cardul tău, și îl vezi oricând în cont.'},
      {q: 'Pot face reclame doar pe Instagram?', a: 'Da. De multe ori merită să lași reclama să apară pe amândouă și să vezi unde merge mai bine, apoi să muți bugetul acolo.'},
      {q: 'Am nevoie de site ca să fac reclame?', a: 'Nu neapărat. Oamenii te pot suna, îți pot scrie pe WhatsApp sau pot completa un formular direct în Facebook. Un site ajută însă mult la încredere.'},
    ],
  },
  {
    slug: 'magazin-online-cat-costa-si-ce-trebuie-sa-aiba',
    title: 'Magazin online: cât costă și ce trebuie să aibă ca să vândă',
    seoTitle: 'Realizare magazin online: cât costă și ce trebuie să aibă',
    description: 'Ghid simplu pentru cine vrea un magazin online: ce costuri are, ce funcții trebuie să aibă ca să vândă din reclame și cum alegi între platforme lunare și un magazin propriu.',
    excerpt: 'Ce costuri are un magazin online, ce funcții contează cu adevărat și cum alegi între o platformă lunară și un magazin propriu.',
    date: '2026-12-14',
    readMin: 7,
    service: 'magazin-online',
    serviceLabel: 'Realizare magazin online',
    intro: 'Mulți încep să vândă din mesaje pe Facebook, Instagram sau OLX. La un moment dat comenzile devin greu de urmărit și apare întrebarea: îmi trebuie un magazin online? Mai jos găsești ce costuri are, ce trebuie să aibă un magazin ca să vândă și ce să întrebi înainte să alegi cine ți-l face.',
    blocks: [
      {h2: 'Ce costuri are un magazin online', list: [
        'Construcția magazinului: plată unică sau, la unele platforme, abonament lunar. Un magazin la cheie construit de noi pornește de la 2.000 lei, plată unică.',
        'Domeniul (adresa site-ului) și găzduirea: costuri mici, plătite anual sau lunar.',
        'Comisioanele pentru plata cu cardul, plătite procesatorului de plăți la fiecare tranzacție.',
        'Curierul sau depozitul de fulfillment, plătite la fiecare colet trimis.',
        'Reclamele, dacă vrei vânzări din prima lună. Un magazin nou nu are încă vizitatori.',
      ]},
      {h2: 'Ce trebuie să aibă un magazin ca să vândă', list: [
        'Să arate bine pe telefon. Cei mai mulți cumpărători, mai ales cei veniți din reclame, comandă de pe telefon.',
        'Pagini de produs clare: poze bune, beneficii, preț, livrare, recenzii și răspunsuri la întrebările frecvente.',
        'Comandă în câțiva pași, fără cont obligatoriu.',
        'Plată cu cardul și ramburs. Mulți clienți din România încă preferă rambursul.',
        'Livrare clară: cost, termen și prag de transport gratuit, dacă ai unul.',
        'Pagini legale complete (termeni, GDPR, cookie-uri, retur) și linkuri ANPC.',
      ]},
      {h2: 'Automatizările care îți economisesc ore în fiecare zi', p: ['Diferența dintre un magazin care te ajută și unul care te încarcă stă în ce se întâmplă după comandă.'], list: [
        'AWB-ul se generează automat la curier, sau comanda pleacă direct la depozitul de fulfillment.',
        'Factura se emite singură și se trimite clientului pe email.',
        'Statusul coletului se actualizează singur: expediat, livrat sau refuzat.',
        'Vezi într-un singur panou vânzările, rata de livrare și produsele care merg cel mai bine.',
      ]},
      {h2: 'Platformă cu abonament sau magazin propriu?', p: [
        'Platformele cu abonament lunar sunt rapide la început, dar plătești în fiecare lună și de multe ori în plus pentru aplicații. Un magazin propriu are un cost unic mai mare la început, iar funcțiile se pot adapta exact cum lucrezi tu.',
        'Întreabă-te cât vinzi acum, cât vrei să vinzi peste un an și cât timp pierzi zilnic cu comenzile. Răspunsurile îți arată ce variantă e mai potrivită.',
      ]},
      {h2: 'Pregătit pentru reclame din prima zi', p: [
        'Un magazin nou nu are vizitatori. De obicei, primele vânzări vin din reclame pe Facebook, Instagram, TikTok sau Google. De aceea magazinul trebuie să știe să numere vânzările din fiecare reclamă, prin pixelii Meta și TikTok și prin conversiile Google. Altfel plătești reclame fără să știi ce aduc.',
      ]},
    ],
    faq: [
      {q: 'În cât timp este gata un magazin online?', a: 'Depinde de numărul de produse și de integrări (curier, facturare, plăți). Termenul exact îl primești în ofertă, înainte să începem.'},
      {q: 'Pot adăuga singur produse după lansare?', a: 'Da. Panoul de administrare e în română și te învățăm cum să adaugi produse, prețuri și reduceri.'},
      {q: 'Pot vedea un magazin real făcut așa?', a: 'Da, chimag.ro este construit și administrat de noi, cu comenzi reale, plăți ramburs și card, AWB și facturi automate.'},
    ],
  },
  {
    slug: 'google-ads-pentru-firme-mici',
    title: 'Google Ads pentru firme mici: cum funcționează și cât costă',
    seoTitle: 'Google Ads pentru firme mici: cum funcționează și cât costă',
    description: 'Explicat simplu: cum funcționează reclamele Google Ads, cât costă, ce buget alegi la început și cum eviți banii pierduți pe căutări care nu aduc clienți.',
    excerpt: 'Cum apari în Google când clienții te caută, cum se plătește un click și cum eviți căutările care consumă bani degeaba.',
    date: '2026-12-14',
    readMin: 6,
    service: 'google-ads',
    serviceLabel: 'Servicii Google Ads',
    intro: 'Google Ads e cel mai direct mod de a ajunge la oameni care au nevoie de tine chiar acum: cineva scrie în Google ce caută, iar firma ta apare printre primele rezultate. Plătești doar când omul dă click pe reclamă. Iată cum funcționează și cum eviți greșelile care consumă bugetul.',
    blocks: [
      {h2: 'Cum funcționează, pe scurt', list: [
        'Alegi căutările la care vrei să apari, de exemplu „instalator urgent Arad” sau „transport colete Germania”.',
        'Scrii reclama: un titlu și un text scurt, cu ce oferi și de ce să te aleagă clientul.',
        'Stabilești un buget zilnic. Într-o zi Google poate cheltui ceva mai mult, dar pe o lună nu trece de bugetul zilnic înmulțit cu numărul de zile.',
        'Plătești doar când cineva dă click pe reclamă sau te sună din ea.',
      ]},
      {h2: 'Cât costă un click', p: [
        'Prețul unui click se stabilește printr-o licitație între firmele care vor să apară la aceeași căutare. În domeniile cu multă concurență un click costă mai mult, în cele de nișă mai puțin.',
        'Contează și calitatea reclamei: dacă reclama și pagina pe care ajunge omul răspund exact la ce a căutat, Google te favorizează și plătești de obicei mai puțin pentru aceeași poziție.',
      ]},
      {h2: 'Ce buget alegi la început', list: [
        'Pornește cu un buget pe care îl poți ține câteva săptămâni, ca să ai date din care să înveți.',
        'Concentrează bugetul pe serviciile care îți aduc cel mai mult profit și pe zonele în care lucrezi.',
        'Măsoară apelurile și formularele de la început. Altfel nu știi ce căutări aduc clienți.',
        'Administrarea campaniilor e separată de buget: la noi pornește de la 200 lei pe săptămână.',
      ]},
      {h2: 'Unde se pierd cei mai mulți bani', list: [
        'Căutări prea largi: apari la „locuri de muncă instalator” când tu vinzi reparații.',
        'Nicio listă de cuvinte excluse (gratuit, tutorial, angajare și altele).',
        'Toate reclamele duc pe prima pagină a site-ului, nu pe pagina serviciului căutat.',
        'Reclame care rulează noaptea sau în zone în care nu lucrezi.',
        'Nimeni nu verifică săptămânal ce căutări au declanșat reclamele.',
      ]},
      {h2: 'Pentru cine merge cel mai bine', p: [
        'Google Ads funcționează foarte bine pentru serviciile pe care oamenii le caută activ: urgențe (instalatori, deblocări, tractări), transport, servicii pentru firme, cursuri și magazine online. Dacă oamenii nu caută încă ce vinzi, reclamele pe Facebook, Instagram sau TikTok sunt de obicei un început mai bun.',
      ]},
    ],
    faq: [
      {q: 'Bugetul Google e inclus în abonament?', a: 'Nu. Bugetul de reclame îl plătești direct către Google, cu cardul tău, și îl vezi oricând în cont. Abonamentul plătește munca noastră.'},
      {q: 'Când apar primii clienți?', a: 'Reclamele pot aduce apeluri chiar din primele zile. Ca să devină cu adevărat eficiente, avem nevoie de câteva săptămâni în care vedem ce funcționează și ajustăm.'},
      {q: 'Garantați locul 1?', a: 'Nimeni nu poate garanta sincer o poziție fixă, pentru că ea se stabilește la fiecare căutare. Putem însă să facem reclamele și paginile cât mai relevante, ca să apari cât mai sus la căutările care contează.'},
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find(a => a.slug === slug);
