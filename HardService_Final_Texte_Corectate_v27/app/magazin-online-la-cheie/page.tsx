import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, ArrowUpRight, BarChart3, Bell, Box, CheckCircle2, CreditCard, FileText, Gift, LayoutDashboard, Megaphone, PackageCheck, Phone, ShieldCheck, ShoppingCart, Smartphone, Truck} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import AdminTour from '@/components/AdminTour';
import {SITE} from '@/lib/site';

const URL = '/magazin-online-la-cheie/';
const TITLE = 'Magazin online la cheie, automatizat – de la 2.000 lei | Hard Service';
const DESCRIPTION = 'Magazin online complet, gata de vânzare: comenzi, plăți ramburs și card, AWB automat, integrare cu depozitul, facturi automate și pixeli pentru reclame. Exemplu real: chimag.ro.';

export const metadata: Metadata = {
  title: {absolute: TITLE},
  description: DESCRIPTION,
  alternates: {canonical: URL},
  openGraph: {title: TITLE, description: DESCRIPTION, url: `${SITE.url}${URL}`, images: [{url: '/og-hard-service-v4.jpg', width: 1200, height: 630, alt: 'Magazin online la cheie – Hard Service'}]},
  twitter: {card: 'summary_large_image', images: ['/og-hard-service-v4.jpg']},
};

const FLOW = [
  {icon: ShoppingCart, title: 'Clientul comandă', text: 'Direct din reclamă, în câțiva pași, fără cont obligatoriu. Plătește ramburs sau cu cardul.'},
  {icon: Bell, title: 'Primești comanda', text: 'Email cu produsele și totalul. O confirmi din panou, cu un singur click.'},
  {icon: Truck, title: 'AWB-ul se face singur', text: 'Se generează automat la curier sau comanda pleacă direct la depozitul de fulfillment.'},
  {icon: PackageCheck, title: 'Statusul se actualizează', text: 'Magazinul verifică singur coletele: expediat, livrat sau refuzat. Clientul primește emailuri la fiecare pas.'},
  {icon: FileText, title: 'Factura e gata', text: 'Se emite automat la expediere sau livrare, cu storno la refuz sau retur și export pentru contabilitate (SAGA).'},
];

const FEATURES = [
  {icon: Smartphone, title: 'Magazin făcut pentru mobil', items: ['Pagini de produs care vând: galerie, beneficii, întrebări frecvente, recenzii', 'Butonul „Comandă acum” mereu vizibil pe telefon', 'Oferte de pachet (ex: 2 bucăți −10%) și ofertă la finalizare', 'Se încarcă foarte repede, fără platforme greoaie']},
  {icon: CreditCard, title: 'Plăți și livrare', items: ['Ramburs + card (Visa, Mastercard, Apple Pay, Google Pay)', 'Transport gratuit peste un prag, cu bară de progres în coș', 'Integrare cu curierul sau cu depozitul de fulfillment', 'Pagină de urmărire a comenzii pentru client, cu AWB']},
  {icon: LayoutDashboard, title: 'Panou de administrare', items: ['Vânzări pe zile, coș mediu, top produse', 'Rata de livrare (livrate vs refuzate) – esențială la ramburs', 'Acțiuni în masă: confirmă, generează AWB, marchează livrată', 'Produse, stoc, preț de achiziție, recenzii, export CSV']},
  {icon: Megaphone, title: 'Gata pentru reclame', items: ['Meta Pixel și TikTok Pixel cu evenimentele de vânzare', 'Conversii trimise și de pe server (recuperează vânzări pierdute pe iPhone)', 'Vezi în panou din ce reclamă a venit fiecare comandă', 'Se încarcă doar după acordul pentru cookie-uri (GDPR)']},
  {icon: Gift, title: 'Instrumente care cresc vânzările', items: ['Roata norocului cu premii setate de tine', 'Coduri de reducere (ex: TIKTOK10)', 'Emailuri automate către clienți: confirmare, expediere, livrare', 'Conturi de client, opționale']},
  {icon: ShieldCheck, title: 'Legal și siguranță', items: ['Termeni, GDPR, cookie-uri, livrare, retur – completate cu datele firmei', 'Linkuri ANPC SAL / SOL', 'Panou de administrare ascuns și protejat cu parolă', 'Plăți cu cardul procesate securizat prin Stripe']},
];

const STEPS = [
  {title: 'Discutăm', text: 'Ce vinzi, câte produse ai, cum livrezi (tu, furnizorul sau un depozit) și cum vrei să încasezi.'},
  {title: 'Construim magazinul', text: 'Design curat, produsele tale, plăți, curier sau depozit, facturare și paginile legale cu datele firmei.'},
  {title: 'Testăm cap-coadă', text: 'Plasăm comenzi de test de pe telefon: plată, AWB, emailuri, factură. Abia apoi lansăm.'},
  {title: 'Lansăm și promovăm', text: 'Te învățăm să folosești panoul. Dacă vrei, ne ocupăm și de reclamele pe Facebook, Instagram, TikTok sau Google.'},
];

const FAQ = [
  {q: 'Cât costă magazinul?', a: 'De la 2.000 lei. Prețul final depinde de numărul de produse, de cum livrezi (curier, furnizor sau depozit de fulfillment) și de integrările de care ai nevoie. Primești oferta exactă înainte să începem.'},
  {q: 'Plătesc lunar pentru găzduire?', a: 'Magazinul rulează pe infrastructura Cloudflare, care la volumul unui magazin mic sau mediu se încadrează de obicei în limitele gratuite. Domeniul (ex. numele-tau.ro) se plătește separat, la registrator.'},
  {q: 'Pot să-l folosesc fără depozit?', a: 'Da. Poți livra tu, poți lucra cu furnizorul (dropshipping) sau poți folosi un depozit de fulfillment. Le poți și combina: unele produse din depozit, altele de la furnizor.'},
  {q: 'Cine se ocupă de reclame?', a: 'Magazinul vine pregătit pentru reclame (pixeli Meta și TikTok, conversii de pe server). Le poți face singur sau ne ocupăm noi, prin abonamentele de administrare de pe hsmarketing.ro. Bugetul reclamelor se plătește separat, direct platformelor.'},
  {q: 'În cât timp este gata?', a: 'Depinde de numărul de produse și de integrări. Stabilim un termen clar în ofertă, după ce discutăm ce ai nevoie.'},
  {q: 'Pot să adaug singur produse după lansare?', a: 'Da. Din panoul de administrare adaugi și modifici produse, poze, prețuri, stoc, oferte de pachet și recenzii, fără ajutor tehnic.'},
];

const SHOTS = [
  {src: '/chimag/mobil-acasa.webp', alt: 'Prima pagină chimag.ro pe telefon', title: 'Prima pagină', text: 'Produsele vedetă, reducerile și avantajele, chiar de la intrare.'},
  {src: '/chimag/mobil-produs.webp', alt: 'Pagină de produs chimag.ro pe telefon', title: 'Pagina de produs', text: 'Galerie de poze, preț tăiat, recenzii și beneficii, ca o pagină de vânzare.'},
  {src: '/chimag/mobil-oferte-pachet.webp', alt: 'Oferte de pachet pe pagina de produs chimag.ro', title: 'Oferte de pachet', text: '1, 2 sau 3 bucăți cu reducere: coșul mediu crește singur.'},
  {src: '/chimag/mobil-cos.webp', alt: 'Coșul de cumpărături chimag.ro pe telefon', title: 'Coșul', text: 'Bară pentru transport gratuit, ofertă de pachet și coduri de reducere.'},
  {src: '/chimag/mobil-plata-card.webp', alt: 'Alegerea plății cu cardul la finalizarea comenzii chimag.ro', title: 'Plata cu cardul sau ramburs', text: 'Card online prin Stripe (Visa, Mastercard, Apple Pay, Google Pay) sau plata la livrare.'},
  {src: '/chimag/mobil-dupa-comanda.webp', alt: 'Pagina comenzii pentru client, cu status, AWB și factură', title: 'După comandă', text: 'Clientul vede statusul, AWB-ul de urmărire și descarcă factura.'},
];

function Browser({url, src, alt, priority = false}: {url: string; src: string; alt: string; priority?: boolean}) {
  return <div className="hs-browser"><div className="hs-browser-bar" aria-hidden="true"><i/><i/><i/><span>{url}</span></div><img src={src} alt={alt} width={1600} height={1000} loading={priority ? 'eager' : 'lazy'} decoding="async"/></div>;
}

function PhoneFrame({src, alt, className = ''}: {src: string; alt: string; className?: string}) {
  return <div className={`hs-phone ${className}`}><img src={src} alt={alt} width={660} height={1354} loading="lazy" decoding="async"/></div>;
}

export default function TurnkeyStorePage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Magazin online la cheie, automatizat', description: DESCRIPTION, url: `${SITE.url}${URL}`,
    provider: {'@id': `${SITE.url}/#organization`}, areaServed: {'@type': 'Country', name: 'România'},
    offers: {'@type': 'Offer', priceCurrency: 'RON', price: '2000', description: 'Preț de pornire'},
  };
  const faqSchema = {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}}))};
  return <><Header/><main className="hs-service-page hs-turnkey">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema)}}/>

    <section className="hs-service-hero"><div className="container">
      <div className="hs-service-hero-grid">
        <div className="hs-service-intro">
          <span className="hs-overline">MAGAZIN ONLINE LA CHEIE · AUTOMATIZAT</span>
          <h1>Magazinul tău online, <span className="hs-accent">gata de vânzare.</span></h1>
          <p className="hs-turnkey-lead">Comenzile, AWB-urile și facturile se fac singure. Exemplu real: <strong>chimag.ro</strong>.</p>
          <ul className="hs-turnkey-chips"><li><CheckCircle2 size={16}/>Plată cu cardul și ramburs</li><li><CheckCircle2 size={16}/>AWB automat</li><li><CheckCircle2 size={16}/>Facturi automate</li></ul>
          <div className="hs-service-cta">
            <Link href="#cerere-oferta" className="hs-btn hs-btn-primary">Cere ofertă <ArrowUpRight size={18}/></Link>
            <a href="https://www.chimag.ro/" target="_blank" rel="noopener" className="hs-btn hs-btn-outline">Vezi magazinul real <ArrowRight size={17}/></a>
          </div>
          <span className="hs-service-note">De la <strong>2.000 lei</strong>, plată unică.</span>
        </div>
        <div className="hs-tk-stage" aria-label="Capturi din magazinul chimag.ro pe telefon">
          <div className="hs-tk-glow" aria-hidden="true"/>
          <div className="hs-tk-phone hs-tk-left"><img src="/chimag/mobil-acasa.webp" alt="Prima pagină chimag.ro pe telefon" width={660} height={1354} decoding="async"/></div>
          <div className="hs-tk-phone hs-tk-right"><img src="/chimag/mobil-plata-card.webp" alt="Plata cu cardul pe chimag.ro" width={660} height={1354} decoding="async"/></div>
          <div className="hs-tk-phone hs-tk-center"><img src="/chimag/mobil-produs.webp" alt="Pagina de produs chimag.ro" width={660} height={1354} decoding="async" fetchPriority="high"/></div>
          <div className="hs-tk-toast hs-tk-t1"><span className="is-green"><ShoppingCart size={16}/></span><div><b>Comandă nouă</b><small>Plată cu cardul confirmată</small></div></div>
          <div className="hs-tk-toast hs-tk-t2"><span className="is-blue"><Truck size={16}/></span><div><b>AWB generat automat</b><small>Coletul pleacă din depozit</small></div></div>
          <div className="hs-tk-toast hs-tk-t3"><span className="is-violet"><FileText size={16}/></span><div><b>Factură emisă</b><small>Trimisă clientului pe email</small></div></div>
          <a className="hs-tk-badge" href="https://www.chimag.ro/" target="_blank" rel="noopener"><i/>chimag.ro · magazin real, în funcțiune</a>
        </div>
      </div>
      <div className="hs-turnkey-case-strip">
        <a href="https://www.chimag.ro/" target="_blank" rel="noopener" className="hs-turnkey-case-logo"><img src="/portfolio/chimag-logo.png" alt="Siglă Chimag" width={150} height={50}/></a>
        <div><strong>Exemplu real, în funcțiune: chimag.ro</strong><span>Magazin construit și administrat de noi, cu comenzi reale, plăți ramburs și card, depozit de fulfillment și facturi automate.</span></div>
        <a href="https://www.chimag.ro/" target="_blank" rel="noopener" className="hs-inline-link">Deschide chimag.ro <ArrowUpRight size={16}/></a>
      </div>
    </div></section>

    <section className="hs-section hs-turnkey-showcase" aria-labelledby="clienti"><div className="container">
      <div className="hs-section-heading"><span className="hs-overline">CE VĂD CLIENȚII TĂI</span><h2 id="clienti">Un magazin gândit pentru telefon, unde vin clienții din reclame.</h2><p>Capturi din chimag.ro, de la prima pagină până după comandă: fiecare ecran e făcut ca vizitatorul să comande repede și să aibă încredere.</p></div>
      <div className="hs-turnkey-phones">
        {SHOTS.map(shot => <figure key={shot.src}><PhoneFrame src={shot.src} alt={shot.alt}/><figcaption><strong>{shot.title}</strong><span>{shot.text}</span></figcaption></figure>)}
      </div>
    </div></section>

    <section className="hs-section hs-turnkey-admin" aria-labelledby="panou"><div className="container">
      <div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">CE VEZI TU</span><h2 id="panou">Panoul de administrare: toată afacerea, pe un singur ecran.</h2></div><p>Alege o secțiune și vezi exact ce primești: comenzi, facturi, produse, reduceri și rapoarte. Totul în română, fără cunoștințe tehnice.</p></div>
      <AdminTour/>
      <p className="hs-turnkey-disclaimer">Capturile panoului de administrare și ale paginii de comandă folosesc date demonstrative (nume, telefoane, adrese și sume), pentru protecția clienților reali.</p>
    </div></section>

    <section className="hs-section hs-service-steps" aria-labelledby="flux"><div className="container">
      <div className="hs-section-heading"><span className="hs-overline">CE SE ÎNTÂMPLĂ LA O COMANDĂ</span><h2 id="flux">De la „Comandă acum” la factură, fără muncă manuală.</h2><p>Așa funcționează fiecare comandă într-un magazin construit de noi. Tu doar confirmi; restul se face automat.</p></div>
      <ol className="hs-turnkey-flow">{FLOW.map((step, i) => {const Icon = step.icon; return <li key={step.title}><span className="hs-turnkey-flow-num">{String(i + 1).padStart(2, '0')}</span><Icon size={26} strokeWidth={1.8}/><h3>{step.title}</h3><p>{step.text}</p></li>;})}</ol>
    </div></section>

    <section className="hs-section hs-service-details"><div className="container">
      <div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">CE PRIMEȘTI</span><h2>Tot ce îi trebuie unui magazin care vinde din reclame.</h2></div><p>Nu e o temă instalată și lăsată așa. Fiecare funcție de mai jos rulează deja pe chimag.ro, cu comenzi reale.</p></div>
      <div className="hs-guide-grid hs-turnkey-features">{FEATURES.map(f => {const Icon = f.icon; return <article key={f.title}><Icon size={26} strokeWidth={1.8} className="hs-turnkey-icon"/><h3>{f.title}</h3><ul>{f.items.map(item => <li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul></article>;})}</div>
    </div></section>

    <section className="hs-section hs-service-fit"><div className="container hs-service-fit-grid">
      <div><span className="hs-overline">PENTRU CINE</span><h2>Pentru cine este potrivit?</h2><p>Pentru cine vinde deja pe Facebook, Instagram, TikTok sau OLX și vrea un magazin propriu. Pentru firmele care vor să treacă și online. Pentru cine pornește o afacere nouă cu câteva produse vedetă, promovate prin reclame.</p></div>
      <div><span className="hs-overline">DE CE NOI</span><h2>Facem și magazinul, și reclamele.</h2><p>Suntem agenție de promovare: știm ce trebuie să aibă magazinul ca reclamele să vândă. Pixelii, conversiile și sursa fiecărei comenzi sunt gata din prima zi. Dacă vrei, administrăm și campaniile.</p></div>
    </div></section>

    <section className="hs-section hs-work-section"><div className="container">
      <div className="hs-section-heading"><span className="hs-overline">CUM LUCRĂM</span><h2>De la discuție la primul client, în 4 pași.</h2></div>
      <div className="hs-process-grid">{STEPS.map((s, i) => <article className="hs-process-card" key={s.title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p></article>)}</div>
    </div></section>

    <section className="hs-section hs-pricing-section"><div className="container">
      <article className="hs-custom-package-v23 hs-turnkey-price">
        <div><span className="hs-custom-eyebrow">PREȚ</span><h3>Magazin online complet<br/>de la 2.000 lei</h3><p>Plată unică pentru construcția magazinului. Oferta finală depinde de numărul de produse și de integrări (curier, depozit, facturare) și o primești înainte să începem.</p></div>
        <div className="hs-custom-package-details"><strong>Ce e inclus</strong><ul>
          <li><CheckCircle2 size={17}/> Magazin complet, optimizat pentru mobil</li>
          <li><CheckCircle2 size={17}/> Plăți ramburs + card</li>
          <li><CheckCircle2 size={17}/> Integrare cu curierul sau depozitul</li>
          <li><CheckCircle2 size={17}/> Facturi automate și pagini legale</li>
          <li><CheckCircle2 size={17}/> Pixeli Meta și TikTok, gata de reclame</li>
        </ul><Link href="#cerere-oferta" className="hs-btn hs-btn-primary">Cere oferta ta <ArrowUpRight size={17}/></Link></div>
      </article>
      <p className="hs-pricing-note">Administrarea reclamelor este opțională, prin abonamentele de pe <Link href="/#preturi">hsmarketing.ro</Link>. Bugetul reclamelor se plătește separat, direct platformelor.</p>
    </div></section>

    <section className="hs-section hs-faq-section hs-service-faq"><div className="container hs-faq-grid">
      <div><span className="hs-overline">ÎNTREBĂRI FRECVENTE</span><h2>Ce trebuie să știi înainte?</h2><p>Răspunsuri despre cost, găzduire, livrare și reclame.</p><Link href="#cerere-oferta" className="hs-text-link">Întreabă-ne direct <ArrowUpRight size={18}/></Link></div>
      <div className="hs-faq-items">{FAQ.map((f, i) => <details key={f.q}><summary><span className="hs-faq-num">{String(i + 1).padStart(2, '0')}</span>{f.q}<span className="hs-faq-plus">+</span></summary><p>{f.a}</p></details>)}</div>
    </div></section>

    <section className="hs-contact-section" id="cerere-oferta"><div className="container hs-contact-grid">
      <div className="hs-contact-lead"><span className="hs-overline">CERE OFERTĂ</span><h2>Spune-ne ce vrei să vinzi.</h2><p>Scrie-ne pe scurt ce produse ai, câte sunt și cum livrezi acum. Revenim cu o ofertă exactă și un termen.</p>
        <div className="hs-contact-points"><span><Box size={19}/> Câte produse ai</span><span><Truck size={19}/> Cum livrezi</span><span><BarChart3 size={19}/> Unde vinzi acum</span></div>
        <a className="hs-contact-phone" href={SITE.phoneHref}><Phone size={19}/>{SITE.phone}</a></div>
      <div className="hs-contact-form-wrap" id="formular"><div className="hs-form-heading"><span>FORMULAR DE OFERTĂ</span><h3>Magazin online la cheie</h3><p>Completează datele și o scurtă descriere.</p></div><ContactForm initialService="Magazine online"/></div>
    </div></section>
  </main><Footer/></>;
}
