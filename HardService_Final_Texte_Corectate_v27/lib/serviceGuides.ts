/**
 * Informații practice, diferite pentru fiecare serviciu. Texte orientate către
 * decizii reale ale clienților; fără studii de caz sau rezultate inventate.
 */
export type ServiceGuide = {
  focusTitle: string;
  focusIntro: string;
  pillars: {title:string; text:string; points:string[]}[];
  exampleTitle: string;
  example: string;
  prerequisites: string[];
  caveatTitle: string;
  caveat: string;
  questions: {question:string;answer:string}[];
};

export const SERVICE_GUIDES:Record<string,ServiceGuide> = {
  'google-ads': {
    focusTitle:'Administrare Google Ads: de la intenția de căutare la o solicitare relevantă',
    focusIntro:'Nu toate căutările au aceeași valoare. O persoană care scrie „servicii deratizare firmă București” poate fi mai aproape de o achiziție decât cineva care caută o definiție sau un tutorial. Structurăm campaniile în jurul serviciilor efectiv oferite, al zonelor acoperite și al acțiunii dorite: apel, formular ori comandă.',
    pillars:[
      {title:'Cuvinte-cheie, tipuri de potrivire și termeni negativi',text:'Pentru campaniile Search alegem cuvinte-cheie după intenție și le grupăm astfel încât anunțul să corespundă serviciului. Monitorizăm termenii de căutare disponibili în cont și identificăm expresii informative, locuri neacoperite sau servicii pe care firma nu le oferă. Negativele se adaugă justificat, fără a bloca accidental clienți relevanți.',points:['Grupuri pentru servicii și localități relevante','Termeni de căutare analizați periodic','Excluderi pentru trafic nepotrivit']},
      {title:'Anunțuri și pagini de destinație care comunică aceeași ofertă',text:'Un anunț bun trebuie să fie susținut de o pagină care prezintă clar disponibilitatea, zona de intervenție, beneficiile și modalitatea de contact. Verificăm dacă butoanele de apel și formularele funcționează pe mobil și dacă vizitatorul ajunge la serviciul promis, nu pe o pagină generală.',points:['Titluri și descrieri adaptate căutării','Link-uri, număr de telefon și formular vizibile','Mesaj coerent între reclamă și website']},
      {title:'Buget, licitare și interpretarea conversiilor',text:'Alegerea între Maximizarea numărului de click-uri, Maximizarea conversiilor sau alte strategii se face după obiectivul și datele contului. Costul pe conversie raportat nu trebuie confundat automat cu profitul sau cu un client câștigat. Când datele permit, discutăm calitatea lead-urilor și optimizăm pe cereri care contează.',points:['Strategie de licitare aleasă în context','Verificări ale evenimentelor de conversie','Recomandări documentate privind bugetul']}
    ],
    exampleTitle:'Exemplu: o firmă cu mai multe servicii',
    example:'O firmă face curățenie, dezinsecție și deratizare. Facem reclame separate pentru fiecare serviciu, iar fiecare reclamă duce la pagina potrivită. Cine caută „deratizare” vede direct oferta de deratizare, nu o pagină generală. După câteva săptămâni vedem ce serviciu aduce cele mai multe cereri și mutăm bugetul acolo. E un exemplu de lucru, nu rezultatul unui client anume.',
    prerequisites:['Acces la contul tău Google Ads (sau îl facem noi)','Ce servicii vrei să promovezi și în ce zone','Cât vrei să investești în reclame pe lună','Un site sau o pagină unde ajung clienții'],
    caveatTitle:'Ce nu garantează o campanie Google Ads',
    caveat:'Afișarea într-o anumită poziție, un cost fix pe lead și numărul de clienți obținuți nu pot fi garantate. Rezultatele depind de concurență, sezon, ofertă, experiența website-ului și calitatea urmăririi conversiilor. Bugetul de publicitate se plătește separat de administrare.',
    questions:[
      {question:'Ce fel de reclame Google facem?',answer:'De obicei începem cu reclamele care apar la căutări, pentru că aduc oameni care caută deja ce oferi. Pentru magazine online putem folosi și reclame cu poza și prețul produsului. Alegem ce se potrivește afacerii tale, nu tot ce există.'},
      {question:'Ce înseamnă un „lead”?',answer:'Un lead este un om interesat care te-a contactat: a completat formularul, a apăsat pe telefon sau ți-a scris. Stabilim de la început ce numărăm, ca să vorbim pe aceeași limbă.'},
      {question:'Mă ajutați și cu pagina pe care ajung oamenii?',answer:'Da. O reclamă bună care duce la o pagină neclară pierde clienți. Ne uităm la pagină și îți spunem ce merită schimbat ca oamenii să te contacteze mai ușor.'},
    ],
  },
  'facebook-instagram-ads': {
    focusTitle:'Promovare Facebook și Instagram: reclame, formulare și materiale adaptate publicului',
    focusIntro:'În Meta Ads, oamenii descoperă oferta în timp ce urmăresc conținut, nu neapărat când caută un serviciu. De aceea contează creativul: fotografia, primele secunde ale clipului, mesajul și oferta. Alegem obiectivul campaniei în funcție de tipul afacerii și discutăm de la început dacă dorim cereri direct în Meta sau vizite către website.',
    pillars:[
      {title:'Lead Ads sau formular pe website?',text:'Formularele instant simplifică solicitarea deoarece utilizatorul rămâne în Facebook sau Instagram. Formularele de pe site oferă mai mult spațiu pentru prezentarea serviciului. Comparăm experiența și calitatea lead-urilor, nu doar costul fiecărui formular; în unele cazuri, o întrebare suplimentară poate filtra solicitările neclare.',points:['Alegerea traseului de conversie','Întrebări de calificare potrivite','Testarea efectivă a formularului']},
      {title:'Mesaje și materiale creative care nu promit mai mult decât oferi',text:'Lucrăm cu beneficii concrete, situații de utilizare și explicații vizuale. Un carusel poate prezenta mai multe servicii; un clip scurt poate arăta procesul. Recomandăm variații de titluri și texte, apoi analizăm semnalele de oboseală a reclamelor fără a schimba toate variabilele simultan.',points:['Texte principale, titluri și descrieri','Direcții pentru imagini, carusel și video','Testarea mesajelor pe obiective clare']},
      {title:'Pixel, audiențe și limitele atribuirii',text:'Pentru conversiile de pe website verificăm configurarea Meta Pixel și, când este relevant, opțiunile de măsurare server-side. Remarketingul și audiențele se implementează în acord cu consimțământul și cerințele aplicabile. Raportările din Meta și GA4 pot diferi deoarece folosesc metode de atribuire distincte.',points:['Verificarea evenimentelor și a permisiunilor de acces','Audiențe potrivite volumului și obiectivului','Rapoarte explicate, nu doar capturi de ecran']}
    ],
    exampleTitle:'Exemplu: reclame pentru înscrieri la un curs',
    example:'Pentru o școală de șoferi pregătim câteva poze cu informațiile cursului, un clip scurt care arată cum decurg lecțiile și un formular în care omul își lasă numele, telefonul și perioada în care vrea să înceapă. Școala îi sună pe cei înscriși. Dacă vedem că vin cereri care nu se potrivesc, schimbăm mesajul. E un exemplu de lucru, nu o promisiune de rezultat.',
    prerequisites:['Acces la pagina de Facebook și la contul de reclame (te ajutăm noi)','Ce vrei să promovezi și cui te adresezi','Poze sau clipuri cu ce oferi (sau le pregătim împreună)','Un buget lunar pentru reclame și cineva care răspunde clienților'],
    caveatTitle:'Costul per formular nu este același lucru cu un client nou',
    caveat:'Numărul de formulare poate crește fără o creștere proporțională a vânzărilor. Calitatea ofertei, timpul de răspuns și întrebările din formular influențează rezultatul. Nu promitem un număr fix de clienți; îmbunătățim mesajele și setările pornind de la ce putem verifica.',
    questions:[
      {question:'Ce face concret o agenție de Facebook Ads?',answer:'Stabilim cu tine ce vrei să primești, alegem publicul, scriem textele, pregătim reclamele, le publicăm și le urmărim în fiecare săptămână. Oprim ce nu merge, păstrăm ce aduce clienți și îți explicăm pe înțeles rezultatele.'},
      {question:'Cât costă publicitatea pe Instagram și Facebook?',answer:'Sunt două costuri separate: bugetul de reclame, pe care îl plătești direct către Meta și îl alegi tu, și administrarea noastră, care pornește de la 200 lei pe săptămână. Îți recomandăm un buget de pornire potrivit domeniului tău, pe care să-l poți ține câteva săptămâni.'},
      {question:'În cât timp vin primii clienți din reclame?',answer:'Reclamele pornesc de obicei în 1–2 zile de la aprobare, iar primele apeluri sau mesaje pot apărea chiar din prima săptămână. Rezultatele stabile vin după 3–4 săptămâni, când știm ce reclame și ce public funcționează cel mai bine.'},
      {question:'Reclamele apar și pe Facebook, și pe Instagram?',answer:'Da, aceeași reclamă poate apărea pe amândouă. Ne uităm unde merge mai bine și punem mai mult buget acolo.'},
      {question:'Pot face reclame doar pe Instagram?',answer:'Da, se poate. Îți spunem sincer dacă are sens pentru afacerea ta sau dacă ai pierde clienți care stau mai mult pe Facebook.'},
      {question:'Cât de des schimbăm reclamele?',answer:'Când oamenii se plictisesc de ele sau rezultatele scad. Urmărim asta constant și pregătim variante noi la timp.'},
    ],
  },
  'tiktok-ads': {
    focusTitle:'TikTok Ads pentru firme: formatul video contează la fel de mult ca bugetul',
    focusIntro:'O reclamă TikTok trebuie să transmită rapid ce problemă rezolvă produsul sau serviciul și ce ar trebui să facă utilizatorul în continuare. Construim campaniile în jurul mesajului, al materialelor video și al unei pagini de destinație potrivite. Nu tratăm vizionările drept echivalentul vânzărilor.',
    pillars:[
      {title:'Structura unui material care merită testat',text:'Primele secunde pot prezenta o problemă, o demonstrație, o transformare sau un rezultat observabil al serviciului. Urmează o explicație clară și un apel la acțiune. Recomandăm cadre scurte, subtitrări lizibile și o variantă de montaj potrivită vizionării pe telefon.',points:['Introducere vizuală clară','Demonstrație sau explicație concretă','Apel la acțiune potrivit paginii']},
      {title:'Testare creativă și administrarea campaniei',text:'Putem porni de la clipuri existente, adaptate formatului, sau de la un scenariu nou. Urmărim în timp comportamentul de vizionare, costurile, frecvența și acțiunile importante. În loc să modificăm toate setările deodată, separăm testele creative de schimbările de audiență sau buget.',points:['Plan de materiale pentru testare','Monitorizarea reclamelor și audiențelor','Recomandări noi pe baza rezultatelor']},
      {title:'Din clip către landing page și conversie',text:'Mesajul din clip trebuie să continue pe pagina de destinație. Verificăm dacă oferta, prețul, disponibilitatea sau formularul pot fi găsite ușor. Pentru raportare evaluăm ce evenimente pot fi măsurate prin TikTok Pixel sau alte integrări compatibile, respectând setările de consimțământ.',points:['Concordanță între video și ofertă','Pagină mobilă ușor de utilizat','Evenimente configurate și testate']}
    ],
    exampleTitle:'Exemplu: reclame pentru un serviciu care se vede',
    example:'O firmă de curățenie profesională poate încerca trei clipuri: un înainte și după, aparatele în acțiune și un clip cu răspunsuri la întrebările clienților. Fiecare se termină cu îndemnul de a cere o ofertă. Apoi vedem care aduce cele mai multe cereri, nu doar cele mai multe vizualizări. E un exemplu de lucru, nu rezultatul unui client anume.',
    prerequisites:['Cont TikTok pentru reclame (te ajutăm să-l faci)','Câteva clipuri sau posibilitatea de a filma câteva','Cui te adresezi, în ce zone, și ce buget ai','O pagină sau un mod simplu prin care te pot contacta de pe telefon'],
    caveatTitle:'TikTok nu este obligatoriu pentru orice afacere',
    caveat:'Dacă oferta este greu de demonstrat vizual, publicul este restrâns sau nu există resurse pentru conținut video, putem recomanda testarea altui canal înainte. Costurile și conversiile diferă de la un domeniu la altul; nu există un număr garantat de comenzi.',
    questions:[
      {question:'Am doar poze, nu am clipuri. Se poate?',answer:'Putem începe cu ce ai, dar pe TikTok clipurile merg mult mai bine. De multe ori ajung câteva clipuri filmate cu telefonul. Îți spunem exact ce să filmezi.'},
      {question:'Ce contează în afară de vizualizări?',answer:'Câți oameni au intrat pe site, câți au cerut ofertă și câți au cumpărat. Vizualizările arată dacă clipul place, dar clienții sunt cei care contează.'},
      {question:'Trebuie instalat ceva pe site?',answer:'Dacă vrei să știi ce vânzări vin din TikTok, da: un mic cod de la TikTok care numără comenzile. Îl instalăm și îl testăm noi.'},
    ],
  },
  'creare-site': {
    focusTitle:'Creare site profesional: structură, conținut, mobil și conversii',
    focusIntro:'Un site bun nu înseamnă doar o pagină frumoasă. Vizitatorul trebuie să afle rapid ce oferă firma, pentru cine este serviciul, cum poate solicita o ofertă și de ce să aibă încredere. În paralel, motoarele de căutare au nevoie de pagini accesibile, titluri descriptive și o arhitectură inteligibilă. Planificăm aceste elemente înainte de design.',
    pillars:[
      {title:'Paginile și meniurile pornesc de la ce caută clientul',text:'Pentru o firmă cu mai multe servicii, o singură pagină generală poate fi insuficientă. Analizăm dacă sunt necesare pagini dedicate, cum trebuie organizate în meniu și ce legături interne ajută navigarea. Fiecare pagină importantă trebuie să explice beneficiile, procesul, aria deservită și modul de contact.',points:['Arhitectură și pagini de servicii','Titluri H1/H2 descriptive, fără umplutură','Link-uri interne către informații conexe']},
      {title:'Experiență mobilă, accesibilitate și viteză',text:'Verificăm dimensiunile textelor, contrastele, meniul, butoanele, formularele și felul în care se încarcă imaginile. Designul trebuie să rămână lizibil pe ecrane mici. Performanța depinde și de hosting, elementele terțe și media folosită; propunem priorități în funcție de proiect.',points:['Aspect responsive verificat','Formulare și butoane de apel testate','Imagini și resurse gestionate responsabil']},
      {title:'Pregătire pentru indexare și publicitate',text:'Definim titlurile și descrierile, canonical, sitemap și link-urile interne. Dacă pagina va primi trafic din Google Ads sau Meta Ads, verificăm concordanța dintre anunț și ofertă, precum și posibilitatea de a măsura formularul. Nu promitem clasare automată după lansare.',points:['Metadata și structură SEO de bază','Sitemap, indexabilitate și canonical','GA4 / GTM la cerere și verificări de conversie']}
    ],
    exampleTitle:'Exemplu: site pentru o firmă cu cinci servicii',
    example:'Facem o pagină principală care prezintă firma și câte o pagină separată pentru fiecare serviciu, cu explicații, zone în care lucrezi, întrebări frecvente și formular. Așa clientul găsește direct ce îl interesează, iar Google îți poate arăta fiecare serviciu separat. Numărul de pagini îl stabilim împreună.',
    prerequisites:['Ce servicii oferi și câteva informații despre firmă','Logo și poze (dacă nu ai, găsim soluții)','Telefonul, emailul și ce vrei să facă vizitatorul','Acces la domeniu și găzduire, dacă le ai deja'],
    caveatTitle:'Ce intră în ofertă și ce se stabilește separat',
    caveat:'Domeniul, găzduirea, licențele, traducerile, redactarea suplimentară și integrările complexe se discută explicit. O pagină publicată poate avea nevoie ulterior de actualizări, conținut nou și întreținere. Nu există o garanție de poziționare în Google numai prin realizarea site-ului.',
    questions:[
      {question:'Mai bine o singură pagină sau mai multe?',answer:'Dacă oferi un singur serviciu, o pagină bine făcută poate fi suficientă. Dacă ai mai multe, o pagină pentru fiecare explică mai bine și te ajută să apari în Google pentru fiecare.'},
      {question:'Puteți reface site-ul pe care îl am deja?',answer:'Da. Ne uităm ce merge și ce nu, apoi îl îmbunătățim sau îl refacem, fără să pierzi ce te aduce deja în Google.'},
      {question:'Pot schimba singur textele și pozele?',answer:'Da, dacă vrei. Stabilim de la început și îți arătăm cum se face. Dacă preferi, ne ocupăm noi de modificări.'},
    ],
  },
  'magazin-online': {
    focusTitle:'Magazin online: catalog, proces de comandă și date pentru promovare',
    focusIntro:'Un magazin online trebuie să ajute oamenii să aleagă produsul potrivit și să finalizeze comanda fără confuzie. Structura catalogului, filtrele, informațiile despre livrare și retur, experiența pe telefon și checkout-ul sunt parte din proiect, alături de design. Pregătim și baza tehnică pentru măsurarea achizițiilor și pentru eventuale campanii de produse.',
    pillars:[
      {title:'Categorii, produse, variații și informații utile',text:'Înainte de dezvoltare clarificăm cum sunt grupate produsele, ce variații există, ce atribute contează și ce filtre au sens. Paginile trebuie să prezinte denumiri clare, fotografii, prețuri și informații relevante pentru cumpărător. Evităm categorii inutile sau pagini duplicate create automat.',points:['Ierarhie logică pentru categorii','Variații și atribute corect organizate','Conținut util în paginile produselor']},
      {title:'Coș, checkout, livrare și plată',text:'Testăm traseul de la produs la finalizarea comenzii pe mobil și desktop. Verificăm dacă taxele, metodele de livrare și pașii de completare sunt explicați clar. Integrarea cu furnizorii de plată sau curierat depinde de platformă și de disponibilitatea serviciilor respective.',points:['Comenzi de test de la început la final','Validarea câmpurilor și mesajelor de eroare','Configurarea metodelor de plată și livrare agreate']},
      {title:'SEO pentru produse și măsurarea achizițiilor',text:'Analizăm indexarea categoriilor, URL-urile produselor și paginile filtrate. Dacă proiectul o cere, pregătim date de produs și feed-uri pentru platformele de publicitate. Evenimentele precum adăugarea în coș, începerea checkout-ului și achiziția sunt testate pentru a limita raportările greșite.',points:['Sitemap și canonical pentru paginile importante','Date de produs și feed-uri când sunt necesare','Evenimente e-commerce testate']}
    ],
    exampleTitle:'Exemplu: magazin de haine cu mărimi și culori',
    example:'Fiecare produs are mai multe mărimi și culori. Le punem pe aceeași pagină, ca clientul să aleagă ușor, stabilim cum se actualizează stocul și ce filtre îl ajută să găsească repede ce caută. La final plasăm o comandă de test și verificăm și emailurile pe care le primește clientul.',
    prerequisites:['Lista produselor, cu poze și prețuri','Cum livrezi, cum se plătește și cum faci retururile','Ce vrei să legăm de magazin (curier, facturare, plăți)','Datele firmei'],
    caveatTitle:'Funcționalitățile suplimentare se stabilesc înainte',
    caveat:'Importul unui catalog mare, integrarea cu ERP, sincronizările de stoc, modulele premium și mentenanța extinsă pot schimba costul. Textele legale, politica de retur și condițiile comerciale trebuie validate de comerciant și, unde este necesar, de consultanți specializați.',
    questions:[
      {question:'Produsele pot apărea în reclamele Google cu poză și preț?',answer:'Da. Pregătim magazinul pentru asta și te ajutăm cu pașii din contul Google, ca produsele tale să apară cu poză și preț în rezultate.'},
      {question:'Pot adăuga produsele dintr-un fișier Excel?',answer:'De obicei, da. Ne uităm întâi la fișier, ca să-ți spunem exact cât durează și ce mai trebuie completat.'},
      {question:'Cum știu ce vânzări vin din reclame?',answer:'Setăm magazinul să numere comenzile și valoarea lor pentru fiecare reclamă. Apoi verificăm că cifrele se potrivesc cu comenzile reale.'},
    ],
  },
  'tracking-conversii': {
    focusTitle:'Tracking conversii cu GA4 și GTM: ce măsurăm și ce înseamnă datele',
    focusIntro:'Un eveniment în Google Analytics 4 nu este automat o vânzare. Pentru ca rapoartele să aibă sens, definim acțiunile importante: formular trimis cu succes, click pe telefon, comandă confirmată ori altă etapă utilă. Evaluăm instalarea Google Tag Manager și fluxurile prin care informația ajunge în instrumentele folosite.',
    pillars:[
      {title:'Plan de măsurare înainte de implementare',text:'Stabilim numele evenimentelor, condițiile de declanșare și modul în care vor fi interpretate. Pentru un formular, este preferabil să măsurăm confirmarea trimiterii, nu simpla apăsare a butonului, dacă tehnologia permite. Pentru telefon distingem click-ul de apelul efectiv preluat.',points:['Definirea evenimentelor importante','Separarea acțiunilor de interes de cele informative','Documentarea semnificației fiecărui indicator']},
      {title:'GTM, GA4 și conversiile din platformele publicitare',text:'Verificăm tag-urile existente, dublările și declanșările nedorite. Putem configura evenimente GA4 și integra semnalele utile în Google Ads, Meta sau TikTok, în funcție de infrastructura proiectului. Folosim testarea în modul de previzualizare și verificăm ce ajunge efectiv în rapoarte.',points:['Audit și controlul duplicărilor','Testarea tag-urilor și evenimentelor','Conectări corecte între instrumente']},
      {title:'Consimțământ, atribuire și limitele rapoartelor',text:'Respectăm soluția de gestionare a consimțământului și discutăm configurarea Consent Mode atunci când este relevantă. Blocarea cookie-urilor, browserele, ferestrele de atribuire și diferențele dintre platforme pot duce la cifre distincte. Raportarea trebuie interpretată în context, nu comparată ca și cum toate instrumentele ar măsura identic.',points:['Verificări ale consimțământului','Explicarea atribuirii și a limitelor datelor','Recomandări pentru rapoarte consecvente']}
    ],
    exampleTitle:'Exemplu: un formular și un buton de apel',
    example:'Pe pagina unui serviciu numărăm separat două lucruri: când cineva trimite formularul și când cineva apasă pe numărul de telefon. În raport le vezi separat. Dacă vrei să știi și câte apeluri au avut loc cu adevărat, îți propunem o soluție în plus, ca să nu confundăm o apăsare cu un apel.',
    prerequisites:['Acces la site (sau la cine îl administrează)','Acces la conturile Google, dacă există (altfel le facem noi)','Ce vrei să numărăm: apeluri, formulare, comenzi','Dacă site-ul are deja bannerul pentru cookie-uri'],
    caveatTitle:'Măsurarea perfectă nu este posibilă în orice condiții',
    caveat:'Unele evenimente nu pot fi observate din cauza setărilor de confidențialitate, a blocării scripturilor sau a lipsei unor integrări. Scopul nostru este o configurare coerentă și verificabilă, nu promisiunea că fiecare interacțiune va apărea identic în toate conturile.',
    questions:[
      {question:'E suficient să pun codul Google Analytics pe site?',answer:'Nu chiar. Codul simplu arată doar vizitele. Ca să vezi apelurile, formularele și comenzile, trebuie setate și testate separat. Asta facem noi.'},
      {question:'Cum ne asigurăm că nu numărăm ceva de două ori?',answer:'Testăm fiecare acțiune și verificăm de unde se trimite. Așa cifrele din rapoarte sunt reale, nu umflate.'},
      {question:'De ce Google Ads și Analytics arată cifre diferite?',answer:'Fiecare numără puțin altfel și uneori cu întârziere. Îți explicăm diferențele, ca să știi pe ce cifre să te bazezi.'},
    ],
  },
  'seo-tehnic': {
    focusTitle:'Audit SEO tehnic: indexare, structură, performanță și link-uri interne',
    focusIntro:'SEO tehnic urmărește să elimine obstacolele care împiedică explorarea și înțelegerea paginilor. Un site poate avea un design bun, dar să indice URL-uri canonice greșite, să blocheze pagini în robots.txt sau să folosească redirecturi incomplete. Începem cu paginile importante pentru afacere și separăm problemele critice de recomandările cu impact incert.',
    pillars:[
      {title:'Indexare și URL-uri canonice',text:'Analizăm Google Search Console, sitemap, robots.txt, directivele noindex, canonical și redirecționările. Nu toate paginile trebuie indexate: unele variante de filtrare sau pagini tehnice pot fi excluse în mod intenționat. Important este ca paginile pe care firma vrea să le promoveze organic să fie accesibile și semnalizate coerent.',points:['Paginile importante accesibile crawlerelor','Canonical și redirecturi consecvente','Sitemap cu URL-uri utile și valide']},
      {title:'Structura conținutului și legăturile dintre servicii',text:'Verificăm titlurile paginilor, H1, H2, descrierile, textul din link-uri și navigarea. O pagină despre un serviciu trebuie să răspundă întrebărilor reale ale clienților, nu doar să repete cuvântul-cheie. Legăm paginile conexe acolo unde relația este utilă, astfel încât utilizatorii și motoarele de căutare să înțeleagă structura site-ului.',points:['Titluri clare și diferențiate între pagini','Link-uri interne descriptive','Conținut specific serviciilor, fără repetiție artificială']},
      {title:'Experiența mobilă și diagnosticarea performanței',text:'Evaluăm erorile care afectează afișarea pe mobil, elementele care provoacă deplasări de layout și resursele care încetinesc încărcarea. Când există date disponibile, folosim instrumente precum PageSpeed Insights și Search Console ca punct de pornire, fără a confunda scorul unui test cu poziția garantată în Google.',points:['Verificări pe ecrane mobile','Imagini, scripturi și resurse optimizabile','Prioritizarea corecțiilor după efectul asupra paginilor importante']}
    ],
    exampleTitle:'Exemplu: pagini noi care nu apar în Google',
    example:'Ai adăugat pagini noi pentru servicii, dar nu apar în Google. Verificăm dacă Google le poate vedea, dacă sunt în harta site-ului și dacă au legături din alte pagini. Reparăm ce găsim și urmărim în Google Search Console când încep să apară. Decizia finală de afișare îi aparține lui Google, dar noi eliminăm tot ce îl încurcă.',
    prerequisites:['Acces la site','Acces la Google Search Console, dacă există (altfel îl setăm noi)','Ce pagini și servicii sunt cele mai importante pentru tine','Ce schimbări mari s-au făcut pe site, dacă știi'],
    caveatTitle:'Ce poate și ce nu poate rezolva SEO tehnic',
    caveat:'Un audit identifică și prioritizează probleme, dar nu garantează poziții sau trafic. Creșterea organică depinde și de calitatea ofertei, de informațiile publicate, de concurență și de autoritatea site-ului. Recomandăm implementări pe care le putem explica și reverifica.',
    questions:[
      {question:'E suficient să trimit site-ul la Google?',answer:'Ajută, dar nu garantează că apare. Paginile trebuie să fie ușor de găsit, fără erori și cu informații utile. Verificăm toate astea.'},
      {question:'Ce se întâmplă cu paginile vechi când refac site-ul?',answer:'Le direcționăm către paginile noi potrivite. Așa nu pierzi clienții și pozițiile pe care le aveai deja în Google.'},
      {question:'Merită o pagină separată pentru fiecare serviciu?',answer:'Da, dacă serviciile sunt diferite. Fiecare pagină trebuie să aibă texte proprii și utile, nu zeci de pagini aproape la fel.'},
    ],
  },
};
