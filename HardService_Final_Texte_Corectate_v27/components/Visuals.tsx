/**
 * Imaginile de lângă titlu (prima pagină și paginile de servicii).
 * Platformele de reclame și analiză sunt reprezentări orientative (marcate ca atare).
 * Site-ul și magazinul sunt capturi reale din proiectele noastre (vilabusteni.ro, chimag.ro);
 * scorurile PageSpeed sunt reale, pentru chimag.ro.
 */
import {getVisualText} from '@/lib/ui/visuals';
import type {Locale} from '@/lib/i18n';

type Img = {src: string; w: number; h: number};
type Shot = {
  url: string;
  main: Img;
  float?: Img & {kind: 'card' | 'wide'};
  phone?: Img;
  real: boolean;
  label: (admin: string, ourSite: string) => string;
};

const I = (src: string, w: number, h: number): Img => ({src: `/platforme/${src}`, w, h});
const C = (src: string, w: number, h: number): Img => ({src: `/chimag/${src}`, w, h});

const SHOTS: Record<string, Shot> = {
  'google-ads': {url: 'ads.google.com', main: I('google-ads.webp', 1500, 825), float: {...I('google-ads-tabel.webp', 1400, 431), kind: 'wide'}, real: false, label: () => 'Google Ads'},
  'facebook-instagram-ads': {url: 'adsmanager.facebook.com', main: I('meta-ads.webp', 1300, 777), float: {...I('meta-grafic.webp', 660, 860), kind: 'card'}, real: false, label: () => 'Meta Ads Manager'},
  'tiktok-ads': {url: 'ads.tiktok.com', main: I('tiktok-ads.webp', 1500, 825), float: {...I('tiktok-rezultate.webp', 900, 712), kind: 'card'}, real: false, label: () => 'TikTok Ads Manager'},
  'creare-site': {url: 'www.vilabusteni.ro', main: I('vila-desktop.webp', 1600, 1000), phone: I('vila-mobil-casa.webp', 660, 1354), real: true, label: (_a, s) => `vilabusteni.ro · ${s}`},
  'magazin-online': {url: 'www.chimag.ro/admin', main: C('admin-panou.webp', 1600, 1000), phone: C('mobil-produs.webp', 660, 1354), real: true, label: (a) => `${a} · chimag.ro`},
  'tracking-conversii': {url: 'analytics.google.com', main: I('ga4.webp', 1500, 800), float: {...I('ga4-evenimente.webp', 900, 319), kind: 'wide'}, real: false, label: () => 'Google Analytics 4'},
  'seo-tehnic': {url: 'search.google.com/search-console', main: I('search-console.webp', 1500, 775), float: {...I('pagespeed-scor.webp', 372, 80), kind: 'wide'}, real: false, label: () => 'Search Console · PageSpeed Insights'},
};

function Frame({url, img, eager}: {url: string; img: Img; eager?: boolean}) {
  return <div className="hv2-frame">
    <div className="hv2-bar"><i/><i/><i/><span>{url}</span></div>
    <img src={img.src} width={img.w} height={img.h} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async"/>
  </div>;
}

function Phone({img}: {img: Img}) {
  return <div className="hv2-phone"><img src={img.src} width={img.w} height={img.h} alt="" loading="lazy" decoding="async"/></div>;
}

const Ico = {
  phone: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>,
  mail: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
};

/** Prima pagină: panou orientativ de rezultate, cu schița fluxului reclamă → site → tracking → client. */
export function HeroVisual({locale}: {locale: Locale}) {
  const t = getVisualText(locale), h = t.hero;
  const area = 'M0 150 C30 146 50 140 80 136 S130 128 160 118 210 112 240 100 290 92 320 76 370 70 400 56 450 44 480 36 520 24 540 20';
  return <figure className="hv3">
    <div className="hv3-stage">
      <div className="hv3-main">
        <div className="hv3-head"><div><b>{h.title}</b><small>{h.period}</small></div><span className="hv3-live"><i/>{h.live}</span></div>
        <div className="hv3-kpis">
          <div><span>{h.k1}</span><b>1.773</b><em>↑ 46%</em></div>
          <div><span>{h.k2}</span><b>{h.k2v}</b><em>↓ 28%</em></div>
          <div><span>{h.k3}</span><b>5,8x</b><em>↑ 1,9x</em></div>
          <div><span>{h.k4}</span><b>8,8%</b><em>↑ 2,1 pp</em></div>
        </div>
        <div className="hv3-chart">
          <svg viewBox="0 0 540 170" preserveAspectRatio="none" aria-hidden="true">
            <g className="hv3-grid"><line x1="0" y1="40" x2="540" y2="40"/><line x1="0" y1="90" x2="540" y2="90"/><line x1="0" y1="140" x2="540" y2="140"/></g>
            <path className="hv3-area" d={`${area} L540 170 L0 170Z`}/>
            <path d={area} fill="none" stroke="#2f6fd6" strokeWidth="3" strokeLinecap="round"/>
            <path d="M0 160 C40 158 70 154 100 152 S160 146 200 140 260 136 300 126 350 118 380 112 430 102 470 96 510 88 540 84" fill="none" stroke="#1fae5b" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round"/>
            <line className="hv3-mark" x1="160" y1="20" x2="160" y2="170"/><line className="hv3-mark" x1="400" y1="20" x2="400" y2="170"/>
            <circle cx="160" cy="118" r="5" fill="#fff" stroke="#2f6fd6" strokeWidth="3"/><circle cx="400" cy="56" r="5" fill="#fff" stroke="#2f6fd6" strokeWidth="3"/>
          </svg>
          <span className="hv3-note" style={{left: '29.6%'}}>{h.noteA}</span>
          <span className="hv3-note" style={{left: '74%'}}>{h.noteB}</span>
        </div>
        <div className="hv3-flow">{h.flow.map((f, i) => <span key={f}><b>{String(i + 1).padStart(2, '0')}</b>{f}</span>)}</div>
      </div>
      <div className="hv3-card hv3-channels">
        <b>{h.channels}</b>
        <div className="hv3-bar"><i style={{width: '38%', background: '#2f6fd6'}}/><i style={{width: '34%', background: '#5b8def'}}/><i style={{width: '21%', background: '#ff4d6d'}}/><i style={{width: '7%', background: '#1fae5b'}}/></div>
        <ul><li><i style={{background: '#2f6fd6'}}/>Google Ads<em>38%</em></li><li><i style={{background: '#5b8def'}}/>Meta Ads<em>34%</em></li><li><i style={{background: '#ff4d6d'}}/>TikTok Ads<em>21%</em></li><li><i style={{background: '#1fae5b'}}/>{h.organic}<em>7%</em></li></ul>
      </div>
      <div className="hv3-card hv3-funnel">
        <b>{h.funnel}</b>
        <div style={{width: '100%'}}><span>{h.f1}</span><em>48.612</em></div>
        <div style={{width: '78%'}}><span>{h.f2}</span><em>1.248</em></div>
        <div style={{width: '56%'}}><span>{h.f3}</span><em>611</em></div>
      </div>
      <div className="hv3-toast hv3-toast-1"><span className="hv3-ti is-call">{Ico.phone}</span><div><b>{h.toast1}</b><small>{h.toast1s}</small></div></div>
      <div className="hv3-toast hv3-toast-2"><span className="hv3-ti is-lead">{Ico.mail}</span><div><b>{h.toast2}</b><small>{h.toast2s}</small></div></div>
    </div>
    <figcaption><span className="hv2-badge">{t.demo}</span>{t.heroCaption}</figcaption>
  </figure>;
}

export function ServiceVisual({locale, id}: {locale: Locale; id: string}) {
  const t = getVisualText(locale);
  const s = SHOTS[id] ?? SHOTS['facebook-instagram-ads'];
  return <figure className={`hv2 hv2-service hv2-${id}`}>
    <div className={`hv2-stage ${s.phone ? 'has-phone' : ''} ${s.float ? `has-${s.float.kind}` : ''}`}>
      <Frame url={s.url} img={s.main} eager/>
      {s.float && <div className={`hv2-float hv2-float-${s.float.kind}`}><img src={s.float.src} width={s.float.w} height={s.float.h} alt="" loading="lazy" decoding="async"/></div>}
      {s.phone && <Phone img={s.phone}/>}
    </div>
    <figcaption><span className={`hv2-badge ${s.real ? 'is-real' : ''}`}>{s.real ? t.real : t.demo}</span>{s.label(t.admin, t.ourSite)}</figcaption>
  </figure>;
}
