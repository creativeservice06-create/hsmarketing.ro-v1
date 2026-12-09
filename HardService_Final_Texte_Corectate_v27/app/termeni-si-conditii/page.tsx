import type {Metadata} from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {SITE} from '@/lib/site';

export const metadata: Metadata = {
  title: 'Termeni și condiții',
  description: 'Termenii și condițiile de utilizare a website-ului hsmarketing.ro și a serviciilor Hard Service: reclame, site-uri, magazine online și măsurarea rezultatelor.',
  alternates: {canonical: '/termeni-si-conditii/'},
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="legal-page">
        <div className="container legal-body">
          <h1>Termeni și condiții</h1>
          <p>Acești termeni explică regulile de folosire a site-ului hsmarketing.ro și modul în care lucrăm cu clienții noștri. Te rugăm să-i citești înainte să folosești site-ul sau să ne trimiți o solicitare.</p>
          <p><strong>Ultima actualizare:</strong> 9 decembrie 2026</p>

          <h2>1. Cine suntem</h2>
          <p>Site-ul hsmarketing.ro este administrat de <strong>{SITE.legalName}</strong>, CUI {SITE.cui}, denumită în continuare „Hard Service” sau „noi”. Ne poți contacta la telefon <a href={SITE.phoneHref}>{SITE.phone}</a> sau prin <Link href="/contact/">formularul de contact</Link>.</p>

          <h2>2. Ce oferim</h2>
          <p>Oferim servicii de marketing online pentru firme: administrarea reclamelor pe Google, Facebook, Instagram și TikTok, creare de site-uri și magazine online, măsurarea rezultatelor (Google Analytics, Google Tag Manager) și SEO tehnic.</p>
          <p>Informațiile de pe site au rol de prezentare. Ele nu reprezintă o ofertă fermă și nici un contract. Detaliile exacte ale fiecărei colaborări (ce lucrăm, termene, preț, mod de plată) se stabilesc în oferta transmisă și în contractul sau acordul încheiat cu fiecare client.</p>

          <h2>3. Prețuri</h2>
          <p>Prețurile afișate pe site (de exemplu, pachetele de administrare de la 200 lei pe săptămână) sunt orientative și acoperă munca noastră. Prețul final este cel din oferta transmisă clientului.</p>
          <p><strong>Bugetul pentru reclame nu este inclus</strong> în prețul serviciilor noastre. Acesta se plătește de client direct către platformele de publicitate (Google, Meta, TikTok), conform regulilor acestora.</p>
          <p>Costurile externe, precum domeniul, găzduirea, licențele, temele sau aplicațiile plătite, se discută separat și se comunică înainte de începerea lucrului.</p>

          <h2>4. Rezultate</h2>
          <p>Ne implicăm să obținem cele mai bune rezultate posibile, dar nu putem garanta un număr fix de clienți, apeluri, vânzări sau o anumită poziție în Google. Rezultatele depind de domeniu, concurență, oferta clientului, buget și de deciziile platformelor de publicitate, pe care nu le controlăm.</p>
          <p>Exemplele și cifrele prezentate pe site provin din proiecte reale sau sunt marcate ca orientative. Ele arată ce s-a obținut în situații concrete și nu reprezintă o promisiune pentru alte proiecte.</p>

          <h2>5. Conturi și acces</h2>
          <p>Conturile de reclame, paginile de social media, site-urile și datele rămân în proprietatea clientului. Pentru a lucra, avem nevoie de acces la acestea, cu permisiunile potrivite. Clientul poate retrage accesul oricând, iar la încheierea colaborării îl predăm sau îl eliminăm, după caz.</p>
          <p>Clientul răspunde de corectitudinea informațiilor despre produsele și serviciile sale și de faptul că are dreptul să folosească materialele (texte, poze, logo, clipuri) pe care ni le trimite.</p>

          <h2>6. Regulile platformelor</h2>
          <p>Reclamele trebuie să respecte regulile Google, Meta și TikTok, precum și legislația în vigoare. Platformele pot respinge reclame sau pot suspenda conturi conform propriilor reguli. Te ajutăm să rezolvi astfel de situații, dar decizia finală le aparține lor.</p>

          <h2>7. Folosirea site-ului</h2>
          <p>Poți folosi site-ul pentru a te informa despre serviciile noastre și pentru a ne contacta. Nu este permisă folosirea lui în scopuri ilegale, trimiterea de mesaje false sau automate prin formular ori încercarea de a afecta funcționarea site-ului.</p>

          <h2>8. Drepturi de autor</h2>
          <p>Textele, designul, elementele grafice și structura site-ului aparțin Hard Service, cu excepția logo-urilor clienților și a mărcilor terților (Google, Meta, TikTok etc.), care aparțin proprietarilor lor. Copierea conținutului fără acordul nostru scris nu este permisă.</p>
          <p>Logo-urile din portofoliu sunt afișate ca exemple ale proiectelor la care am lucrat.</p>

          <h2>9. Date personale și cookie-uri</h2>
          <p>Datele trimise prin formular (nume, telefon, email, mesaj) le folosim doar pentru a-ți răspunde la solicitare. Detaliile sunt în <Link href="/politica-confidentialitate/">Politica de confidențialitate</Link> și în <Link href="/politica-cookie-uri/">Politica de cookie-uri</Link>.</p>

          <h2>10. Linkuri către alte site-uri</h2>
          <p>Site-ul poate conține linkuri către alte site-uri, de exemplu proiectele din portofoliu. Nu răspundem de conținutul acestora sau de modul în care prelucrează datele.</p>

          <h2>11. Răspundere</h2>
          <p>Ne străduim ca informațiile de pe site să fie corecte și actualizate, dar pot exista erori sau întreruperi temporare. Nu răspundem pentru pagube indirecte apărute din folosirea site-ului. Răspunderea pentru serviciile prestate este cea stabilită în contractul încheiat cu fiecare client.</p>

          <h2>12. Reclamații și litigii</h2>
          <p>Dacă nu ești mulțumit, scrie-ne sau sună-ne și încercăm să găsim împreună o soluție. Dacă problema nu se rezolvă amiabil, te poți adresa Autorității Naționale pentru Protecția Consumatorilor (<a href="https://anpc.ro/" target="_blank" rel="noopener">ANPC</a>) sau, după caz, procedurii de soluționare alternativă a litigiilor (<a href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener">SAL</a>). Litigiile care nu se pot rezolva pe cale amiabilă se soluționează de instanțele competente din România.</p>
          <p>Acești termeni se supun legislației din România.</p>

          <h2>13. Modificări</h2>
          <p>Putem actualiza acești termeni atunci când se schimbă serviciile, site-ul sau legislația. Versiunea în vigoare este cea publicată pe această pagină, cu data ultimei actualizări de mai sus.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
