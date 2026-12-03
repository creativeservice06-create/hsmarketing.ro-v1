/**
 * Imaginile de lângă titlu (prima pagină și paginile de servicii).
 * Meta Ads, Events Manager, PageSpeed și magazinul sunt capturi reale din proiectul chimag.ro
 * (numele contului și ID-urile sunt estompate). Google Ads și TikTok Ads sunt reprezentări
 * orientative, cu date demonstrative, și sunt marcate ca atare.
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
  'google-ads': {url: 'ads.google.com', main: I('google-ads.webp', 1500, 825), float: {...I('google-ads-tabel.webp', 1794, 556), kind: 'wide'}, real: false, label: () => 'Google Ads'},
  'facebook-instagram-ads': {url: 'adsmanager.facebook.com', main: I('meta-ads-campanii.webp', 1030, 400), float: {...I('meta-grafic.webp', 404, 282), kind: 'card'}, real: true, label: () => 'Meta Ads Manager · chimag.ro'},
  'tiktok-ads': {url: 'ads.tiktok.com', main: I('tiktok-ads.webp', 1500, 825), float: {...I('tiktok-video.webp', 880, 550), kind: 'card'}, real: false, label: () => 'TikTok Ads Manager'},
  'creare-site': {url: 'www.chimag.ro', main: C('magazin-desktop.webp', 1600, 1000), phone: C('mobil-acasa.webp', 660, 1354), real: true, label: (_a, s) => `chimag.ro · ${s}`},
  'magazin-online': {url: 'www.chimag.ro/admin', main: C('admin-panou.webp', 1600, 1000), phone: C('mobil-produs.webp', 660, 1354), real: true, label: (a) => `${a} · chimag.ro`},
  'tracking-conversii': {url: 'business.facebook.com/events_manager', main: I('meta-evenimente.webp', 817, 252), float: {...I('meta-evenimente-lista.webp', 604, 322), kind: 'card'}, real: true, label: () => 'Meta Events Manager · chimag.ro'},
  'seo-tehnic': {url: 'pagespeed.web.dev', main: I('pagespeed.webp', 784, 630), float: {...I('pagespeed-scor.webp', 372, 80), kind: 'wide'}, real: true, label: () => 'PageSpeed Insights · chimag.ro'},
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

export function HeroVisual({locale}: {locale: Locale}) {
  const t = getVisualText(locale);
  return <figure className="hv2 hv2-hero">
    <div className="hv2-stage">
      <Frame url="adsmanager.facebook.com" img={I('meta-ads-campanii.webp', 1030, 400)} eager/>
      <div className="hv2-float hv2-float-card"><img src="/platforme/meta-grafic.webp" width={404} height={282} alt="" decoding="async"/></div>
      <Phone img={C('mobil-produs.webp', 660, 1354)}/>
    </div>
    <figcaption><span className="hv2-badge is-real">{t.real}</span>{t.heroCaption}</figcaption>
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
