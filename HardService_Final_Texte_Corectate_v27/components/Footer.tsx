import Link from 'next/link';
import {ArrowUpRight, ChevronDown, Phone} from 'lucide-react';
import {getStudioText} from '@/lib/ui/studio';
import {serviceList} from '@/lib/serviceNames';
import PartnerBadges from '@/components/PartnerBadges';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import OfferLink, {BackToTop} from '@/components/OfferLink';
import {SITE} from '@/lib/site';
import { CookiePreferencesButton } from '@/components/CookieConsent';
import {getUI} from '@/lib/ui';
import {homePath, pagePath, servicePath, type Locale} from '@/lib/i18n';

const BASED:Record<string,string>={ro:'Din București, pentru firme din toată România.',en:'Based in Bucharest, working with businesses across Romania and abroad.',es:'Desde Bucarest, para empresas de Rumanía y del extranjero.',it:'Da Bucarest, per aziende in Romania e all’estero.',ru:'Из Бухареста — для компаний по всей Румынии и за рубежом.'};
const FbIcon=()=> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M14 8.5V6.8c0-.8.5-1 1-1h2.3V2.1L14.2 2C10.9 2 10 4.4 10 6.3v2.2H7.7V12H10v10h4V12h3l.4-3.5H14z"/></svg>;
const TtIcon=()=> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.4v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V8.9a6.4 6.4 0 1 0 5.4 6.3V8.6a8.1 8.1 0 0 0 4.7 1.5V6.7a4.8 4.8 0 0 1-4.7-4.7z"/></svg>;

const Arr = ({size=15}:{size?:number}) => <span className="st-ft-arr" aria-hidden="true"><ArrowUpRight size={size}/></span>;

export default function Footer({locale='ro'}:{locale?:Locale}){
  const t=getUI(locale),f=t.footer,st=getStudioText(locale),ft=st.ft;
  const wa=whatsappHref(t.dock.whatsappMessage);
  const services=serviceList(locale);
  const pills=services.filter(s=>['google-ads','facebook-instagram-ads','tiktok-ads','creare-site'].includes(s.slug));
  const offer=pagePath(locale,'contact','#formular');
  const serviceLinks=<>{services.map(sv=><Link key={sv.slug} href={servicePath(locale,sv.slug)}>{sv.name}</Link>)}{locale==='ro'&&<Link href="/magazin-online-la-cheie/">Magazin online la cheie</Link>}</>;
  const companyLinks=<><Link href={homePath(locale,'#rezultate')}>{ft.results}</Link><Link href={homePath(locale,'#proiecte')}>{ft.portfolio}</Link><Link href={homePath(locale,'#preturi')}>{ft.pricing}</Link><Link href={homePath(locale,'#faq')}>{ft.faq}</Link>{locale==='ro'&&<Link href="/ghiduri/">Ghiduri</Link>}<Link href={pagePath(locale,'contact')}>{ft.contact}</Link></>;

  return <footer className="hs-footer st-ft">
    <div className="container">
      <div className="st-ft-row1">
        <div className="st-ft-card st-ft-cta">
          <OfferLink href={offer} className="st-ft-cta-main"><span className="st-ft-cta-title">{ft.cta}</span><Arr size={18}/></OfferLink>
          <ul className="st-ft-pills">{pills.map(p=><li key={p.slug}><OfferLink href={offer} service={p.name}>{p.slug==='facebook-instagram-ads'?p.name.replace(/\s+Ads$/,''):p.name}<Arr size={13}/></OfferLink></li>)}</ul>
        </div>
        <div className="st-ft-card st-ft-call">
          <span className="st-ft-label"><Phone size={15}/>{ft.call}</span>
          <div className="st-ft-rows">
            <a href={SITE.phoneHref} className="st-ft-line"><strong>{ft.phone}</strong><span>{t.common.phoneDisplay}</span></a>
          </div>
          <span className="st-ft-dot">{f.availability}</span>
        </div>
        <div className="st-ft-card st-ft-wa">
          <span className="st-ft-label"><WhatsAppIcon size={15}/>WhatsApp</span>
          <p>{ft.waText}</p>
          <a href={wa} target="_blank" rel="noopener" className="st-ft-wabtn"><WhatsAppIcon size={18}/><span>{ft.waBtn}</span><Arr size={14}/></a>
        </div>
      </div>
      <div className="st-ft-row2">
        <div className="st-ft-card st-ft-brand">
          <div>
            <Link href={homePath(locale)} className="hs-wordmark hs-wordmark-footer" aria-label={f.homeAria}><span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small></Link>
            <p>{f.about}</p>
            <span className="st-ft-company"><strong>{SITE.legalName}</strong> · {locale==='ro'?'CUI':t.contact.companyId}&nbsp;{SITE.cui}</span>
            <span className="st-ft-based">{BASED[locale]||BASED.ro}</span>
            <div className="st-ft-social">
              <a href={SITE.social.facebook} target="_blank" rel="noopener" aria-label="Facebook – HardService S.R.L"><FbIcon/><span>Facebook</span></a>
              <a href={SITE.social.tiktok} target="_blank" rel="noopener" aria-label="TikTok – @hardservicesrl"><TtIcon/><span>TikTok</span></a>
            </div>
          </div>
          <div className="st-ft-brand-side">
            <PartnerBadges small locale={locale}/>
          </div>
        </div>
        <nav className="st-ft-card st-ft-nav" aria-label={ft.services}>
          <div className="st-ft-cols">
            <div><span className="st-ft-label">{ft.services}</span><div className="st-ft-links st-ft-links-2">{serviceLinks}</div></div>
            <div><span className="st-ft-label">{ft.company}</span><div className="st-ft-links">{companyLinks}</div></div>
          </div>
          <details className="st-ft-acc"><summary>{ft.services}<ChevronDown size={18}/></summary><div className="st-ft-links">{serviceLinks}</div></details>
          <details className="st-ft-acc"><summary>{ft.company}<ChevronDown size={18}/></summary><div className="st-ft-links">{companyLinks}</div></details>
        </nav>
      </div>
      <div className="st-ft-big" aria-hidden="true">
        <svg viewBox="0 0 1000 132" preserveAspectRatio="xMidYMid meet"><text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs">HARD <tspan className="st-ft-big-b">SERVICE</tspan></text></svg>
      </div>
      <div className="st-ft-bottom">
        <span className="st-ft-copy">© {new Date().getFullYear()} {SITE.legalName}</span>
        <div className="st-ft-legal"><Link href={pagePath(locale,'privacy')}>{f.privacy}</Link><Link href={pagePath(locale,'cookies')}>{f.cookies}</Link><CookiePreferencesButton label={t.cookie.settingsButton} /><Link href="/termeni-si-conditii/" hrefLang="ro">{ft.terms}</Link><a href="https://anpc.ro/" target="_blank" rel="noopener">ANPC</a><a href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener">SAL</a></div>
        <BackToTop label={ft.top} className="st-ft-top"/>
      </div>
    </div>
  </footer>
}
