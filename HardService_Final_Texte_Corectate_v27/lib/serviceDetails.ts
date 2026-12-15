export type Detail = {
  proposition:string;
  intro:string;
  outcomes:{title:string;text:string}[];
  strategy:{title:string;text:string}[];
  audience:string;
  report:string;
  related:string[];
};

export const SERVICE_DETAILS:Record<string,Detail>={
  'google-ads':{
    proposition:'Apari în Google exact când cineva caută ce vinzi tu.',
    intro:'Gândește-te la ce face un client când are nevoie de ceva: scrie în Google. Cu Google Ads, firma ta apare printre primele rezultate exact în acel moment. Plătești doar când cineva dă click pe reclamă. Noi alegem căutările potrivite, scriem reclamele și le urmărim, ca banii să meargă pe oameni care chiar vor să cumpere, nu pe curioși.',
    outcomes:[
      {title:'Apari când ești căutat',text:'Reclamele apar la căutări precum „serviciul tău + orașul tău”. Te văd oamenii care au nevoie de tine chiar acum.'},
      {title:'Nu arunci bani',text:'Oprim căutările care aduc doar click-uri fără clienți și mutăm bugetul acolo unde vin apeluri și cereri.'},
      {title:'Știi ce primești',text:'Numărăm apelurile, formularele și comenzile venite din reclame. Vezi clar ce ai primit pe banii investiți.'},
    ],
    strategy:[
      {title:'Ne povestești despre firmă',text:'Ce servicii oferi, în ce zone lucrezi și ce buget ai la dispoziție. Din asta construim planul.'},
      {title:'Facem reclamele',text:'Scriem textele, alegem cuvintele căutate de clienți și legăm fiecare reclamă de pagina potrivită.'},
      {title:'Ajustăm și îți explicăm',text:'Urmărim ce funcționează, oprim ce nu merge și îți spunem pe scurt, pe înțeles, ce am schimbat.'},
    ],
    audience:'Firme de servicii (instalatori, transport, construcții, reparații), firme care vând către alte firme, cursuri și magazine online. Pe scurt: orice afacere pe care oamenii o caută în Google.',
    report:'Câți bani s-au cheltuit, câte apeluri și cereri ai primit, ce au căutat oamenii și ce facem mai departe. Fără tabele complicate.',
    related:['tracking-conversii','creare-site','seo-tehnic'],
  },
  'facebook-instagram-ads':{
    proposition:'Oferta ta, în telefonul oamenilor care pot deveni clienți.',
    intro:'Oamenii stau zilnic pe Facebook și Instagram. Ca agenție de Facebook Ads, ne ocupăm ca oferta ta să apară în timp ce ei derulează, la persoanele potrivite: din zona ta, cu vârsta și interesele clienților tăi. Pregătim texte și imagini care se înțeleg din prima, încercăm mai multe variante și păstrăm doar ce aduce clienți. Tu alegi ce vrei să primești: apeluri, mesaje, formulare completate sau comenzi pe site.',
    outcomes:[
      {title:'Cereri direct din Facebook',text:'Clientul își lasă numele și telefonul fără să iasă din Facebook, iar tu îl suni. Simplu și rapid.'},
      {title:'Reclame care se înțeleg',text:'Texte scurte și imagini clare, care spun din prima ce oferi și de ce să te aleagă pe tine.'},
      {title:'Revii în fața celor interesați',text:'Cine ți-a vizitat site-ul și n-a cerut ofertă îți vede din nou reclama și îți reamintește de tine.'},
    ],
    strategy:[
      {title:'Stabilim ce vrei',text:'Apeluri, mesaje, formulare sau vânzări pe site? Alegem tipul de reclamă potrivit pentru afacerea ta.'},
      {title:'Încercăm mai multe variante',text:'Pregătim câteva texte și imagini diferite. Clienții ne arată singuri care funcționează cel mai bine.'},
      {title:'Ne uităm la clienți, nu doar la cifre',text:'Contează dacă oamenii care te contactează chiar cumpără. Te întrebăm cum sunt cererile și ajustăm după asta.'},
    ],
    audience:'Firme de servicii, cursuri, branduri locale și magazine online. Merge foarte bine pentru orice se poate arăta frumos într-o poză sau într-un clip scurt.',
    report:'Câți bani s-au cheltuit, câte cereri sau vânzări ai primit, ce reclame au mers cel mai bine și ce încercăm în continuare.',
    related:['creare-site','tracking-conversii','tiktok-ads'],
  },
  'tiktok-ads':{
    proposition:'Clipuri scurte care îți arată afacerea unui public nou.',
    intro:'Pe TikTok, oamenii se uită la clipuri scurte, unul după altul. O reclamă bună acolo nu arată ca o reclamă: arată ca un clip normal, care atrage atenția din primele secunde. Te ajutăm cu idei de clipuri, publicăm reclamele și urmărim dacă vizionările se transformă în clienți, nu doar în like-uri.',
    outcomes:[
      {title:'Idei de clipuri',text:'Îți propunem clipuri simple: produsul în acțiune, un înainte și după, răspunsuri la întrebări. Nu e nevoie să apari tu în ele.'},
      {title:'Publicul potrivit',text:'Reclamele ajung la oamenii care se potrivesc cu clienții tăi și urmărim să nu-i obosim cu același clip.'},
      {title:'Clienți, nu doar vizualizări',text:'Legăm reclamele de site sau de comanda ta și numărăm câți oameni au cerut ofertă sau au cumpărat.'},
    ],
    strategy:[
      {title:'Un mesaj simplu',text:'Stabilim ce trebuie să înțeleagă omul în primele 3 secunde ale clipului.'},
      {title:'Mai multe clipuri',text:'Încercăm câteva variante, nu ne bazăm pe un singur clip. Clienții aleg singuri ce le place.'},
      {title:'Păstrăm ce merge',text:'Clipurile care aduc clienți primesc mai mult buget, celelalte se opresc.'},
    ],
    audience:'Branduri, magazine online, cursuri și servicii care se pot arăta ușor într-un clip scurt.',
    report:'Ce clipuri au mers cel mai bine, câți bani s-au cheltuit, câți clienți au venit și idei de clipuri noi.',
    related:['facebook-instagram-ads','tracking-conversii','creare-site'],
  },
  'creare-site':{
    proposition:'Un site clar, rapid, care îi face pe oameni să te contacteze.',
    intro:'Site-ul e ca o vitrină: clientul trebuie să înțeleagă în câteva secunde ce oferi și cum te poate contacta. Facem site-uri simple și clare, care arată bine pe telefon (de acolo vin cei mai mulți vizitatori), cu butoane de apel și WhatsApp la vedere. Sunt pregătite și pentru reclame și pentru Google, ca să nu fie doar frumoase, ci să aducă și clienți.',
    outcomes:[
      {title:'Totul se găsește ușor',text:'Paginile sunt puține și clare. Clientul găsește repede ce caută, fără să se piardă prin meniuri.'},
      {title:'Arată bine pe telefon',text:'Majoritatea oamenilor intră de pe telefon. Site-ul se vede perfect acolo, cu butonul de apel mereu la îndemână.'},
      {title:'Gata pentru reclame',text:'Site-ul e pregătit să primească vizitatori din reclame și să numere câți dintre ei te contactează.'},
    ],
    strategy:[
      {title:'Stabilim ce îți trebuie',text:'Ce pagini, ce texte și ce vrei să facă vizitatorul: să sune, să scrie sau să comande.'},
      {title:'Construim site-ul',text:'Facem designul, îți arătăm cum arată și ajustăm până îți place.'},
      {title:'Lansăm și te ajutăm',text:'Testăm formularele, butoanele și afișarea pe telefon. După lansare rămânem alături pentru modificări.'},
    ],
    audience:'Firme care nu au încă site, firme cu un site vechi care nu mai aduce clienți și firme care au nevoie de o pagină separată pentru reclame.',
    report:'La final primești site-ul gata de folosit, cu toate verificările făcute și câteva idei despre ce poți adăuga mai târziu.',
    related:['google-ads','tracking-conversii','seo-tehnic'],
  },
  'magazin-online':{
    proposition:'Un magazin în care clientul găsește repede produsul și comandă ușor.',
    intro:'Un magazin online bun nu înseamnă doar poze și un coș de cumpărături. Clientul trebuie să găsească repede produsul, să înțeleagă prețul și livrarea și să comande în câțiva pași, fără să renunțe pe drum. Construim magazinul așa, îl pregătim pentru reclame și ne asigurăm că știi ce vânzări aduce fiecare reclamă.',
    outcomes:[
      {title:'Produse ușor de găsit',text:'Categorii clare, pagini de produs cu tot ce trebuie să știe clientul și filtre utile, dacă ai multe produse.'},
      {title:'Comandă fără bătăi de cap',text:'Coș simplu, plată cu cardul sau ramburs, livrare clară. Mai puțini clienți care renunță la final.'},
      {title:'Gata pentru reclame',text:'Produsele pot apărea în reclame pe Google și Facebook, iar tu vezi ce vânzări vin din fiecare.'},
    ],
    strategy:[
      {title:'Stabilim cum arată magazinul',text:'Ce produse ai, cum le grupăm, cum se plătește și cum se livrează.'},
      {title:'Construim și testăm',text:'Facem paginile, verificăm totul pe telefon și plasăm o comandă de test de la cap la coadă.'},
      {title:'Creștem împreună',text:'Pe măsură ce adaugi produse sau vrei reclame, te ajutăm cu pașii următori.'},
    ],
    audience:'Magazine noi, afaceri care vor să vândă și online, nu doar la sediu, și magazine cu un site vechi care nu mai vinde bine.',
    report:'Primești magazinul testat, cu comanda verificată, și o listă scurtă cu ce poți îmbunătăți mai departe.',
    related:['tracking-conversii','google-ads','facebook-instagram-ads'],
  },
  'tracking-conversii':{
    proposition:'Află exact ce reclamă îți aduce clienți și ce reclamă doar cheltuie bani.',
    intro:'Să știi câți oameni au văzut reclama nu e suficient. Important e câți te-au sunat, câți au completat formularul și câți au cumpărat. Setăm instrumentele gratuite de la Google (Analytics și Tag Manager) ca să numere aceste lucruri corect. Așa vezi ce funcționează, iar reclamele învață singure să aducă mai mulți clienți de felul ăsta.',
    outcomes:[
      {title:'Știi ce contează',text:'Stabilim împreună ce înseamnă un client pentru tine: un apel, un formular trimis sau o comandă.'},
      {title:'Cifre corecte',text:'Testăm totul ca să nu numărăm nimic de două ori și să nu pierdem nicio cerere.'},
      {title:'Explicate pe înțeles',text:'Îți spunem ce înseamnă fiecare cifră. De exemplu: apăsarea pe butonul de telefon nu înseamnă sigur un apel.'},
    ],
    strategy:[
      {title:'Verificăm ce ai',text:'Ne uităm ce e deja instalat pe site și dacă numără corect.'},
      {title:'Setăm și testăm',text:'Instalăm ce lipsește și facem teste reale: trimitem un formular, apăsăm pe telefon, plasăm o comandă.'},
      {title:'Îți lăsăm o listă clară',text:'Primești pe scurt ce se numără și unde vezi cifrele.'},
    ],
    audience:'Firme care plătesc reclame, site-uri cu formular de contact și magazine online care vor să știe exact ce vânzări vin din reclame.',
    report:'Ce se numără acum, ce am testat și ce mai putem îmbunătăți, explicat în câteva rânduri.',
    related:['google-ads','facebook-instagram-ads','tiktok-ads'],
  },
  'seo-tehnic':{
    proposition:'Ajutăm Google să-ți găsească și să-ți înțeleagă site-ul.',
    intro:'Poți avea un site frumos care nu apare deloc în Google. De multe ori cauza e tehnică: pagini pe care Google nu le vede, erori ascunse sau un site prea lent pe telefon. Le găsim, le reparăm în ordinea importanței și verificăm apoi că Google îți citește corect paginile. Nu promitem locul 1, dar îți dăm cele mai bune șanse să urci.',
    outcomes:[
      {title:'Google îți vede paginile',text:'Verificăm că toate paginile importante pot fi găsite de Google și le scoatem pe cele care nu trebuie să apară.'},
      {title:'Pagini bine organizate',text:'Titluri, descrieri și legături între pagini, făcute ca Google și oamenii să înțeleagă ușor ce oferi.'},
      {title:'Site rapid pe telefon',text:'Găsim ce încetinește site-ul și reparăm, începând cu ce contează cel mai mult.'},
    ],
    strategy:[
      {title:'Verificăm site-ul',text:'Ne uităm la paginile principale și la ce spune Google despre ele.'},
      {title:'Facem o listă',text:'Separăm problemele grave de cele mărunte și stabilim împreună ce reparăm.'},
      {title:'Reparăm și reverificăm',text:'După reparații ne asigurăm că totul merge și că Google vede schimbările.'},
    ],
    audience:'Site-uri de prezentare, firme cu mai multe servicii și magazine online care vor să apară mai bine în Google, fără reclame.',
    report:'Ce probleme am găsit, ce am reparat și ce merită făcut în continuare, explicat simplu.',
    related:['creare-site','tracking-conversii','google-ads'],
  },
};
