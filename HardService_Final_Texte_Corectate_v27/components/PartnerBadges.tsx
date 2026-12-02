import {getUI} from '@/lib/ui';
import type {Locale} from '@/lib/i18n';

export default function PartnerBadges({small=false,locale='ro'}:{small?:boolean;locale?:Locale}){
  return <div className={`hs-partners ${small?'hs-partners-small':''}`} aria-label={getUI(locale).partners.aria}>
    <img src="/badges/google-premier-partner-2026.png" alt="Google Premier Partner 2026" loading="lazy" decoding="async" />
    <img src="/badges/meta-business-partner.png" alt="Meta Business Partner" loading="lazy" decoding="async" />
  </div>
}
