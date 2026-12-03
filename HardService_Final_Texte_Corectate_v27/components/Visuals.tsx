/**
 * Ilustrații (machete de interfață) pentru prima pagină și paginile de servicii.
 * Sunt desenate în HTML/CSS, deci se încarcă instant și se traduc în toate limbile.
 * Conținutul este ilustrativ (firmă generică, cifre de exemplu), nu rezultate ale unor clienți.
 */
import {getVisualText, type VisualText} from '@/lib/ui/visuals';
import type {Locale} from '@/lib/i18n';

const Search = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
const Check = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>;
const Heart = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.5 5c2 0 3.4 1.1 4.2 2.4h2.6C14.1 6.1 15.5 5 17.5 5 21 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21Z"/></svg>;
const Bubble = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.4 1.2 4.6 3.1 6.1L4.5 21l4-1.9c1.1.3 2.3.4 3.5.4 5.5 0 10-3.8 10-8.5S17.5 3 12 3Z"/></svg>;
const Share = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 4v4C7 9 4 13 3 20c2.5-3.5 6-5.2 11-5.2V19l7-7.5L14 4Z"/></svg>;
const Logo = ({letter = 'F'}: {letter?: string}) => <span className="hv-logo" aria-hidden="true">{letter}</span>;

export function SearchAdMock({t}: {t: VisualText}) {
  return <div className="hv-card hv-search">
    <div className="hv-searchbar"><Search/><span>{t.searchQuery}</span></div>
    <div className="hv-ad">
      <div className="hv-ad-top"><Logo/><div><b>{t.brand}</b><small>{t.adDomain}</small></div><em>{t.sponsored}</em></div>
      <p className="hv-ad-title">{t.adTitle}</p>
      <p className="hv-ad-text">{t.adText}</p>
      <div className="hv-ad-links">{t.adLinks.map(l => <span key={l}>{l}</span>)}</div>
    </div>
    <div className="hv-organic"><i/><i/><i/></div>
  </div>;
}

export function SocialAdMock({t, compact = false}: {t: VisualText; compact?: boolean}) {
  return <div className={`hv-card hv-social ${compact ? 'is-compact' : ''}`}>
    <div className="hv-social-head"><Logo/><div><b>{t.brand}</b><small>{t.sponsored}</small></div><span className="hv-dots">•••</span></div>
    {!compact && <p className="hv-social-text">{t.socialText}</p>}
    <div className="hv-social-media"><span className="hv-product"/><span className="hv-product hv-product-2"/></div>
    <div className="hv-social-cta"><span>{t.adDomain}</span><b>{t.socialCta}</b></div>
    <div className="hv-social-foot"><span className="hv-heart"><Heart/></span><span>{t.socialLikes}</span></div>
  </div>;
}

const BARS = [32, 46, 38, 58, 52, 70, 64, 82, 76, 94];

export function ResultsMock({t}: {t: VisualText}) {
  return <div className="hv-card hv-results">
    <div className="hv-results-head"><b>{t.resultsTitle}</b><small>{t.resultsBadge}</small></div>
    <div className="hv-bars" aria-hidden="true">{BARS.map((h, i) => <span key={i} style={{height: `${h}%`}}/>)}</div>
    <div className="hv-legend">
      <span><i className="c1"/>{t.leads}</span><span><i className="c2"/>{t.calls}</span><span><i className="c3"/>{t.orders}</span>
    </div>
  </div>;
}

export function TikTokMock({t}: {t: VisualText}) {
  return <div className="hv-tiktok" aria-hidden="true">
    <div className="hv-tiktok-screen">
      <span className="hv-tiktok-product"/>
      <div className="hv-tiktok-side"><span><Heart/></span><span><Bubble/></span><span><Share/></span></div>
      <div className="hv-tiktok-bottom">
        <b>@{t.brand.toLowerCase().replace(/\s+/g, '')}</b>
        <p>{t.ttCaption}</p>
        <span className="hv-tiktok-cta">{t.ttCta}</span>
      </div>
    </div>
  </div>;
}

export function SiteMock({t}: {t: VisualText}) {
  return <div className="hv-site">
    <div className="hv-browser-bar" aria-hidden="true"><i/><i/><i/><span>{t.adDomain}</span></div>
    <div className="hv-site-body">
      <div className="hv-site-nav"><Logo/><span/><span/><span/><b>{t.siteCta}</b></div>
      <div className="hv-site-hero"><div><p>{t.siteHero}</p><i/><i className="short"/><b>{t.siteCta}</b></div><span className="hv-site-img"/></div>
      <div className="hv-site-cards">{t.siteCards.map(c => <div key={c}><span/><b>{c}</b><i/></div>)}</div>
    </div>
    <div className="hv-site-phone" aria-hidden="true"><div className="hv-site-phone-screen"><span/><p>{t.siteHero}</p><b>{t.siteCta}</b><i/><i/></div></div>
  </div>;
}

export function StoreMock({t}: {t: VisualText}) {
  return <div className="hv-store">
    <div className="hv-store-phone"><img src="/chimag/mobil-produs.webp" alt="" width={660} height={1354} loading="lazy" decoding="async"/></div>
    <div className="hv-store-flow">
      {[t.storeOrder, t.storeAwb, t.storeInvoice].map((s, i) => <div key={s} className="hv-card hv-flow-item" style={{animationDelay: `${i * 0.15}s`}}><span className="hv-flow-check"><Check/></span><b>{s}</b></div>)}
    </div>
  </div>;
}

export function TrackingMock({t}: {t: VisualText}) {
  const pts = [8, 22, 18, 34, 30, 46, 42, 58, 66, 74];
  const path = pts.map((y, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * 300},${100 - y}`).join(' ');
  return <div className="hv-card hv-tracking">
    <div className="hv-results-head"><b>{t.trackTitle}</b><small>GA4 · GTM</small></div>
    <svg className="hv-line" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${path} L300,100 L0,100 Z`} className="hv-line-fill"/>
      <path d={path} className="hv-line-stroke"/>
    </svg>
    <ul className="hv-events">{t.trackEvents.map(e => <li key={e}><span className="hv-flow-check"><Check/></span>{e}<em>{t.trackOk}</em></li>)}</ul>
  </div>;
}

export function SeoMock({t}: {t: VisualText}) {
  const a = [20, 24, 23, 30, 34, 33, 41, 46, 52, 58];
  const b = [40, 44, 47, 52, 58, 60, 66, 71, 77, 84];
  const line = (pts: number[]) => pts.map((y, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * 300},${100 - y}`).join(' ');
  return <div className="hv-card hv-seo">
    <div className="hv-results-head"><b>{t.seoTitle}</b><small>Search Console</small></div>
    <div className="hv-legend"><span><i className="c1"/>{t.seoClicks}</span><span><i className="c3"/>{t.seoImpressions}</span></div>
    <svg className="hv-line" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={line(b)} className="hv-line-stroke hv-line-purple"/>
      <path d={line(a)} className="hv-line-stroke"/>
    </svg>
    <ul className="hv-checks">{t.seoChecks.map((c, i) => <li key={c}><span className="hv-flow-check"><Check/></span>{c}{i === t.seoChecks.length - 1 && <b className="hv-score">{t.seoSpeed}</b>}</li>)}</ul>
  </div>;
}

/** Compoziția din dreapta titlului de pe prima pagină. */
export function HeroVisual({locale}: {locale: Locale}) {
  const t = getVisualText(locale);
  return <div className="hv-hero" aria-label={t.example}>
    <div className="hv-hero-search"><SearchAdMock t={t}/></div>
    <div className="hv-hero-social"><SocialAdMock t={t} compact/></div>
    <div className="hv-hero-results"><ResultsMock t={t}/></div>
    <span className="hv-caption">{t.example}</span>
  </div>;
}

/** Ilustrația din antetul fiecărei pagini de serviciu. */
export function ServiceVisual({locale, id}: {locale: Locale; id: string}) {
  const t = getVisualText(locale);
  const body = id === 'google-ads' ? <div className="hv-stack"><SearchAdMock t={t}/><div className="hv-float-results"><ResultsMock t={t}/></div></div>
    : id === 'facebook-instagram-ads' ? <div className="hv-stack hv-stack-social"><SocialAdMock t={t}/><div className="hv-float-results"><ResultsMock t={t}/></div></div>
    : id === 'tiktok-ads' ? <div className="hv-stack hv-stack-tiktok"><TikTokMock t={t}/><div className="hv-float-results"><ResultsMock t={t}/></div></div>
    : id === 'creare-site' ? <SiteMock t={t}/>
    : id === 'magazin-online' ? <StoreMock t={t}/>
    : id === 'tracking-conversii' ? <TrackingMock t={t}/>
    : <SeoMock t={t}/>;
  return <div className="hv-service">{body}<span className="hv-caption">{id === 'magazin-online' ? 'chimag.ro' : t.example}</span></div>;
}
