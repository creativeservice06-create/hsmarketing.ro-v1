export const SITE = {
  name: 'Hard Service Marketing',
  legalName: 'HARD SERVICE SRL',
  // adresa principală este cu www (domeniul fără www redirecționează aici); canonical, hreflang și sitemap trebuie să o folosească
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hsmarketing.ro').replace(/\/$/, '').replace('://hsmarketing.ro', '://www.hsmarketing.ro'),
  phone: '0740 231 358',
  phoneHref: 'tel:+40740231358',
  whatsapp: '40740231358',
  email: 'chirilasadrian@yahoo.com',
  cui: '5451133',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61572304261138',
    tiktok: 'https://www.tiktok.com/@hardservicesrl',
  },
};

export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  deliverables: string[];
  faq: { question: string; answer: string }[];
  priceNote: string;
  brand: 'google' | 'meta' | 'tiktok' | 'web' | 'shop' | 'analytics' | 'seo';
};

export const SERVICES: Service[] = [
  {
    slug: 'google-ads', name: 'Google Ads', eyebrow: 'RECLAME ÎN GOOGLE',
    title: 'Reclame Google Ads pentru firme: apari când clienții te caută',
    short: 'Apari primul în Google exact când cineva caută ce oferi tu.',
    description: 'Când cineva scrie în Google „instalator urgent” sau „piese auto”, poți fi printre primele rezultate. Noi facem reclamele și ne ocupăm de ele zilnic.',
    points: ['Reclame care apar la căutările clienților tăi', 'Oprim căutările care consumă bani degeaba', 'Verificăm bugetul și ajustăm în fiecare săptămână', 'Numărăm apelurile, formularele și comenzile primite'],
    deliverables: ['Discutăm ce vinzi și unde vrei clienți', 'Scriem și publicăm reclamele', 'Pregătim numărarea apelurilor și a cererilor', 'Îmbunătățim reclamele și îți explicăm rezultatele'],
    priceNote: 'Administrarea pornește de la 200 lei / săptămână în pachetul START. Banii pentru reclame îi plătești direct către Google.',
    brand: 'google',
    faq: [
      {question: 'Banii pentru reclame sunt incluși în abonament?', answer: 'Nu. Abonamentul plătește munca noastră. Bugetul reclamelor îl plătești direct către Google, cu cardul tău, și îl vezi oricând în cont.'},
      {question: 'Când apar primii clienți?', answer: 'Reclamele pot aduce apeluri chiar din primele zile. Ca să devină cu adevărat eficiente, avem nevoie de câteva săptămâni în care vedem ce funcționează și ajustăm.'},
      {question: 'Pot începe cu un buget mic?', answer: 'Da. Îți spunem sincer ce buget are sens pentru domeniul tău și pornim cu un test. Nu promitem un număr fix de clienți, dar îți arătăm clar ce primești pe banii investiți.'},
    ],
  },
  {
    slug: 'facebook-instagram-ads', name: 'Facebook & Instagram Ads', eyebrow: 'RECLAME PE FACEBOOK ȘI INSTAGRAM',
    title: 'Servicii Facebook Ads și publicitate pe Instagram pentru firme și magazine',
    short: 'Reclamele tale apar în telefonul oamenilor din zona și publicul potrivit.',
    description: 'Arătăm oferta ta oamenilor care pot deveni clienți, cu imagini și texte care se înțeleg din prima. Tu primești apeluri, mesaje sau comenzi.',
    points: ['Reclame care aduc apeluri, mesaje sau comenzi', 'Texte și imagini care explică simplu oferta', 'Arătăm reclama din nou celor care ți-au vizitat site-ul', 'Numărăm cererile primite din reclame'],
    deliverables: ['Stabilim ce vrei să obții și cui te adresezi', 'Pregătim și publicăm reclamele', 'Încercăm mai multe variante de mesaj', 'Păstrăm ce merge și îți explicăm rezultatele'],
    priceNote: 'Inclus în pachetele de administrare. Banii pentru reclame îi plătești direct către Meta (Facebook).',
    brand: 'meta',
    faq: [
      {question: 'Aveți nevoie de acces la pagina mea de Facebook?', answer: 'Da. Ne dai acces din Meta Business Suite, iar pagina și contul rămân ale tale. Te ajutăm noi cu pașii, durează câteva minute.'},
      {question: 'Pot face reclame fără site?', answer: 'Da. Oamenii te pot suna direct, îți pot scrie pe WhatsApp sau pot completa un formular chiar în Facebook. Un site ajută, dar nu e obligatoriu la început.'},
    ],
  },
  {
    slug: 'tiktok-ads', name: 'TikTok Ads', eyebrow: 'RECLAME VIDEO PE TIKTOK',
    title: 'Reclame TikTok pentru firme: clipuri scurte care aduc clienți',
    short: 'Clipuri scurte care îți arată produsul sau serviciul unui public nou.',
    description: 'Îți arătăm produsul sau serviciul în clipuri scurte și naturale, la oamenii potriviți, și urmărim ca vizionările să se transforme în clienți.',
    points: ['Idei de clipuri potrivite pentru TikTok', 'Reclame pentru publicul care te interesează', 'Încercăm mai multe clipuri și păstrăm ce merge', 'Numărăm vizitele și comenzile din reclame'],
    deliverables: ['Plan simplu de promovare', 'Publicarea și urmărirea reclamelor', 'Numărarea comenzilor, dacă ai site', 'Explicații clare despre rezultate'],
    priceNote: 'Prețul depinde de câte reclame și clipuri pregătim.',
    brand: 'tiktok',
    faq: [{question: 'Trebuie să apar eu în clipuri?', answer: 'Nu. Putem folosi clipuri cu produsul, cu lucrările voastre sau materiale pe care le ai deja. Îți spunem ce fel de clip are cele mai mari șanse.'}],
  },
  {
    slug: 'creare-site', name: 'Creare site-uri', eyebrow: 'SITE-URI DE PREZENTARE',
    title: 'Creare site de prezentare pentru firme: clar, rapid, ușor de folosit',
    short: 'Un site care arată bine pe telefon și îi face pe oameni să te contacteze.',
    description: 'Facem site-uri simple și clare, în care clientul înțelege repede ce oferi și te poate suna sau îți poate scrie dintr-un singur gest. Arată bine pe telefon și sunt pregătite pentru reclame și Google.',
    points: ['Arată bine pe telefon și pe calculator', 'Butoane de apel, WhatsApp și formular la vedere', 'Pregătit să fie găsit în Google', 'Știi câți oameni te contactează din site'],
    deliverables: ['Stabilim împreună ce pagini îți trebuie', 'Design și construirea site-ului', 'Formular de contact care funcționează', 'Verificăm totul înainte de lansare'],
    priceNote: 'Fiecare site primește o ofertă separată, după ce discutăm ce îți trebuie.',
    brand: 'web',
    faq: [{question: 'Sunt incluse domeniul și găzduirea?', answer: 'Le discutăm separat și îți spunem costurile de la început, înainte să începem lucrul. Fără surprize la final.'}],
  },
  {
    slug: 'magazin-online', name: 'Magazine online', eyebrow: 'MAGAZINE ONLINE',
    title: 'Creare magazin online care vinde, cu comenzi ușor de plasat',
    short: 'Un magazin în care clientul găsește repede produsul și comandă fără bătăi de cap.',
    description: 'Construim magazine online în care produsele se găsesc ușor, iar comanda se plasează în câțiva pași. Totul e pregătit și pentru reclame, ca să știi exact ce vânzări vin din fiecare reclamă.',
    points: ['Produse și categorii ușor de găsit', 'Coș și comandă rapidă, cu plată cu cardul sau ramburs', 'Știi ce vânzări vin din reclame', 'Gata pentru reclame pe Google și Facebook'],
    deliverables: ['Stabilim cum arată magazinul', 'Construim paginile și comanda', 'Testăm o comandă de la cap la coadă', 'Legăm magazinul de ce mai folosești'],
    priceNote: 'Ofertă personalizată, în funcție de numărul de produse și de ce vrei să legăm (curier, facturare, plăți).',
    brand: 'shop',
    faq: [{question: 'Pot face reclame pentru magazin pe Google și Facebook?', answer: 'Da. Pregătim magazinul astfel încât produsele să poată apărea în reclame și să vezi ce vânzări aduce fiecare reclamă.'}],
  },
  {
    slug: 'tracking-conversii', name: 'Tracking conversii', eyebrow: 'MĂSURAREA REZULTATELOR',
    title: 'Măsurarea rezultatelor: află de unde vin clienții tăi',
    short: 'Știi exact câte apeluri, cereri și comenzi aduce fiecare reclamă.',
    description: 'Fără măsurare, nu știi ce reclamă aduce clienți și ce reclamă doar cheltuie bani. Setăm instrumentele Google (Analytics și Tag Manager) ca să vezi clar câte apeluri, formulare și comenzi primești și de unde vin.',
    points: ['Vezi câte formulare primești și de unde', 'Numărăm apăsările pe butonul de telefon', 'Numărăm comenzile și valoarea lor', 'Reclamele învață din aceste date și devin mai eficiente'],
    deliverables: ['Verificăm ce ai deja instalat', 'Stabilim ce merită numărat', 'Setăm și testăm totul', 'Îți explicăm pe scurt ce vezi în rapoarte'],
    priceNote: 'Prețul depinde de site și de ce ai deja instalat.',
    brand: 'analytics',
    faq: [{question: 'O apăsare pe butonul de telefon înseamnă un apel?', answer: 'Nu întotdeauna. Știm că cineva a apăsat butonul, dar nu și că a vorbit cu tine. Îți spunem asta de la început, ca cifrele să fie corecte.'}],
  },
  {
    slug: 'seo-tehnic', name: 'SEO tehnic', eyebrow: 'APARIȚIA ÎN GOOGLE',
    title: 'SEO tehnic: ajutăm Google să-ți găsească și să-ți înțeleagă site-ul',
    short: 'Reparăm ce împiedică Google să-ți arate site-ul în rezultate.',
    description: 'Uneori un site bun nu apare în Google din cauza unor probleme tehnice pe care nu le vezi. Le găsim, le reparăm și ne asigurăm că Google îți poate citi corect toate paginile.',
    points: ['Verificăm dacă Google îți vede toate paginile', 'Reparăm erorile care te țin în spate', 'Site mai rapid, mai ales pe telefon', 'Pagini organizate clar, ușor de înțeles pentru Google'],
    deliverables: ['Verificare completă a site-ului', 'Listă cu ce e de reparat, în ordinea importanței', 'Reparațiile stabilite împreună', 'Verificare finală în Google Search Console'],
    priceNote: 'Prețul depinde de mărimea site-ului și de câte probleme găsim.',
    brand: 'seo',
    faq: [{question: 'Garantați locul 1 în Google?', answer: 'Nu, și nimeni nu poate garanta asta sincer. Reparăm ce te ține în spate, ca site-ul tău să aibă cele mai bune șanse să urce.'}],
  },
];

export const PACKAGES = [
  {name:'START', price:'200', intro:'Pentru firmele care încep cu reclamele', featured:false, items:['Reclame pe Google sau pe Facebook','Pregătim reclamele și publicul potrivit','Le urmărim și le ajustăm în fiecare săptămână','Raport lunar, explicat pe înțeles','Mici modificări pe site sau în mesaj']},
  {name:'SILVER', price:'350', intro:'Pentru firmele care vor mai mulți clienți', featured:true, items:['Reclame pe Google și/sau Facebook','Modificări și întreținere pentru site','Știi câte apeluri și cereri primești','Îmbunătățim paginile și formularele','Idei noi în fiecare lună pentru reclame']},
  {name:'PROFESIONAL', price:'400', intro:'Pentru firmele care vor să ne ocupăm de tot', featured:false, items:['Reclame pe Google și pe Facebook','Modificări și îmbunătățiri pe site','Măsurare completă a rezultatelor','Strategie, idei noi și suport la telefon','Rapoarte și pașii următori, explicați simplu']},
];

export const FAQ = [
  {question:'Ce include abonamentul?',answer:'Tot ce scrie în pachetul ales. La început stabilim împreună exact pe ce platforme facem reclame și ce lucrăm în fiecare lună.'},
  {question:'Banii pentru reclame sunt incluși în preț?',answer:'Nu. Prețul de aici este pentru munca noastră. Bugetul reclamelor îl plătești direct către Google, Facebook sau TikTok și îl vezi oricând.'},
  {question:'În cât timp văd rezultate?',answer:'Primele apeluri pot veni chiar din primele zile. Ca reclamele să devină cu adevărat eficiente, durează câteva săptămâni în care vedem ce merge și ajustăm.'},
  {question:'Pot începe doar cu un singur serviciu?',answer:'Da. Poți începe doar cu reclame pe Google sau doar pe Facebook și adaugi altceva mai târziu, dacă vrei.'},
  {question:'Pot schimba pachetul mai târziu?',answer:'Da, oricând. Discutăm înainte ce se schimbă și cât costă.'},
  {question:'De unde știu că reclamele funcționează?',answer:'Numărăm apelurile, formularele și comenzile care vin din reclame. Lunar îți arătăm pe scurt ce a funcționat, ce nu și ce facem mai departe.'},
  {question:'Trebuie să am deja un site?',answer:'Nu. Putem începe cu reclame care aduc apeluri sau mesaje pe WhatsApp, iar site-ul îl putem face și noi, dacă ai nevoie.'},
];
