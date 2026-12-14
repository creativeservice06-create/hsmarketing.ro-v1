import type {MetadataRoute} from 'next';
import {SITE} from '@/lib/site';
import {ARTICLES} from '@/lib/articles';
import {LOCALES,SERVICE_IDS,languageAlternates,routePath,type RouteRef} from '@/lib/i18n';

const refs:RouteRef[]=[
  {kind:'page',key:'home'},
  {kind:'page',key:'contact'},
  {kind:'page',key:'privacy'},
  {kind:'page',key:'cookies'},
  ...SERVICE_IDS.map(id=>({kind:'service',id}) as RouteRef),
];

export default function sitemap():MetadataRoute.Sitemap{
  const extra:MetadataRoute.Sitemap=[{url:`${SITE.url}/magazin-online-la-cheie/`,changeFrequency:'monthly',priority:0.9},{url:`${SITE.url}/termeni-si-conditii/`,changeFrequency:'yearly',priority:0.3},{url:`${SITE.url}/ghiduri/`,changeFrequency:'weekly',priority:0.7},...ARTICLES.map(a=>({url:`${SITE.url}/ghiduri/${a.slug}/`,lastModified:a.date,changeFrequency:'monthly' as const,priority:0.7}))];
  return [...extra,...refs.flatMap(ref=>{
    const isHome=ref.kind==='page'&&ref.key==='home';
    const languages=languageAlternates(ref);
    return LOCALES.map(locale=>({
      url:`${SITE.url}${routePath(locale,ref)}`,
      changeFrequency:isHome?'weekly' as const:'monthly' as const,
      priority:isHome?(locale==='ro'?1:0.8):0.7,
      alternates:{languages},
    }));
  })];
}
