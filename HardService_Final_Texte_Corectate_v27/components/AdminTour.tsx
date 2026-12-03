'use client';
import {useState} from 'react';
import {CheckCircle2} from 'lucide-react';

/** Turul panoului de administrare chimag: file cu captură mare + explicații. */
const TABS = [
  {key: 'panou', label: 'Panou', url: 'chimag.ro/admin', src: '/chimag/admin-panou.webp',
    title: 'Toată afacerea pe un singur ecran',
    points: ['Vânzări, cost de achiziție și profit estimat, pe orice perioadă', 'Rata de livrare: câte colete ramburs ajung și câte sunt refuzate', 'Comenzile noi de confirmat și grafic al vânzărilor pe zile']},
  {key: 'comenzi', label: 'Comenzi', url: 'chimag.ro/admin/comenzi', src: '/chimag/admin-comenzi.webp',
    title: 'Toate comenzile, cu status și AWB',
    points: ['Filtre pe status, căutare după nume, telefon sau AWB', 'Vezi din ce reclamă a venit fiecare comandă (Facebook, TikTok, Google)', 'Acțiuni în masă: confirmă, generează AWB, marchează livrate, export CSV']},
  {key: 'comanda', label: 'Detaliu comandă', url: 'chimag.ro/admin/comenzi/1274', src: '/chimag/admin-detaliu-comanda.webp',
    title: 'O comandă, de la plată la livrare',
    points: ['Trimisă automat la depozit, cu AWB-ul primit înapoi singur', 'Plata cu cardul (Stripe) sau ramburs, vizibilă imediat', 'Factura emisă automat, cu storno dintr-un click la refuz sau retur']},
  {key: 'facturi', label: 'Facturi și SAGA', url: 'chimag.ro/admin/facturi', src: '/chimag/admin-facturi.webp',
    title: 'Facturi automate, gata pentru contabilitate',
    points: ['Factura se emite automat la expediere sau livrare și ajunge la client pe email', 'Serie și numerotare continuă, fără goluri sau dubluri', 'Export pentru SAGA (XML), de unde le trimiți în e-Factura']},
  {key: 'produse', label: 'Produse', url: 'chimag.ro/admin/produse', src: '/chimag/admin-produse.webp',
    title: 'Catalogul tău, cu stoc și prețuri',
    points: ['Adaugi produse, poze, prețuri, prețuri tăiate și stoc', 'Alegi cine livrează fiecare produs: tu sau depozitul de fulfillment', 'Ordinea și produsele recomandate pe prima pagină']},
  {key: 'editare', label: 'Editare produs', url: 'chimag.ro/admin/produse/5', src: '/chimag/admin-editare-produs.webp',
    title: 'Pagina de produs, scrisă de tine',
    points: ['Descriere, beneficii și întrebări frecvente, fără cunoștințe tehnice', 'Costul de achiziție, ca să vezi profitul real pe fiecare vânzare', 'Oferte de pachet (2 bucăți −10%) și recenzii cu poze de la clienți']},
  {key: 'roata', label: 'Roată și coduri', url: 'chimag.ro/admin/coduri', src: '/chimag/admin-roata-coduri.webp',
    title: 'Instrumente care aduc mai multe comenzi',
    points: ['Roata norocului cu premiile și șansele alese de tine', 'Coduri de reducere pentru reclame sau influenceri (ex: TIKTOK10)', 'Statistici: câte coduri s-au folosit și ce vânzări au adus']},
  {key: 'harta', label: 'Harta comenzilor', url: 'chimag.ro/admin/harta', src: '/chimag/admin-harta.webp',
    title: 'De unde vin clienții tăi',
    points: ['Comenzile pe județe, pe hartă și în clasament', 'Vezi unde merg reclamele și unde merită să investești', 'Pe orice perioadă: 7 zile, 30 de zile sau tot timpul']},
];

export default function AdminTour() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];
  return <div className="hs-tour">
    <div className="hs-tour-tabs" role="tablist" aria-label="Secțiuni din panoul de administrare">
      {TABS.map((t, i) => <button key={t.key} type="button" role="tab" id={`tour-tab-${t.key}`} aria-selected={i === active} aria-controls="tour-panel" className={i === active ? 'is-active' : undefined} onClick={() => setActive(i)}>{t.label}</button>)}
    </div>
    <div className="hs-tour-panel" id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${tab.key}`}>
      <div className="hs-browser"><div className="hs-browser-bar" aria-hidden="true"><i/><i/><i/><span>{tab.url}</span></div>
        <img key={tab.src} src={tab.src} alt={`Panoul de administrare chimag: ${tab.label}`} width={1600} height={1000} decoding="async"/>
      </div>
      <div className="hs-tour-text">
        <span className="hs-tour-count">{String(active + 1).padStart(2, '0')} / {String(TABS.length).padStart(2, '0')}</span>
        <h3>{tab.title}</h3>
        <ul>{tab.points.map(p => <li key={p}><CheckCircle2 size={18}/>{p}</li>)}</ul>
        <div className="hs-tour-nav">
          <button type="button" onClick={() => setActive((active - 1 + TABS.length) % TABS.length)} aria-label="Secțiunea anterioară">←</button>
          <button type="button" onClick={() => setActive((active + 1) % TABS.length)} aria-label="Secțiunea următoare">→</button>
        </div>
      </div>
    </div>
  </div>;
}
