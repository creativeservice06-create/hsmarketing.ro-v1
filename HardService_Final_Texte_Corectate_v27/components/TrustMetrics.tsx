import {ArrowUpRight, BarChart3, BriefcaseBusiness} from 'lucide-react';
import {getUI} from '@/lib/ui';
import {homePath, type Locale} from '@/lib/i18n';

/** Datele de mai jos sunt comunicate de firmă. Nu inventăm sume de bugete sau rezultate Ads. */
export default function TrustMetrics({locale='ro'}:{locale?:Locale}) {
  const t=getUI(locale).trust;
  return <div className="hs24-trust-row" aria-label={t.aria}>
    <div className="hs24-trust-card hs24-trust-google">
      <div className="hs24-trust-graphic"><img src="/badges/google-premier-partner-2026.png" width="138" height="74" alt="Google Premier Partner 2026" /></div>
      <div className="hs24-trust-info"><strong>Google Premier Partner</strong><span>{t.googleText}</span></div>
    </div>
    <div className="hs24-trust-card hs24-trust-meta">
      <div className="hs24-trust-graphic"><img src="/badges/meta-business-partner.png" width="160" height="74" alt="Meta Business Partner" /></div>
      <div className="hs24-trust-info"><strong>Meta Business Partner</strong><span>{t.metaText}</span></div>
    </div>
    <div className="hs24-trust-card hs24-trust-projects">
      <div className="hs24-metric-top"><BriefcaseBusiness size={23} strokeWidth={1.9}/><span>{t.portfolio}</span></div>
      <strong className="hs24-metric">20<span>+</span></strong>
      <span className="hs24-metric-description">{t.projectsText}</span>
      <a href={homePath(locale,'#proiecte')} className="hs24-metric-link">{t.seeSelection} <ArrowUpRight size={15}/></a>
    </div>
    <div className="hs24-trust-card hs24-trust-spend">
      <div className="hs24-metric-top"><BarChart3 size={23} strokeWidth={1.9}/><span>{t.adsManagement}</span></div>
      <strong className="hs24-metric">50<span>+</span></strong>
      
      <span className="hs26-metric-platforms">{t.accounts}</span>
      <span className="hs26-metric-platform-list">Google Ads · Meta Ads · TikTok Ads</span>
    </div>
  </div>;
}
