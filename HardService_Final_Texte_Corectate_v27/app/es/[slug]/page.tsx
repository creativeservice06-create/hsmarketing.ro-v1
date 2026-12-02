import type {Metadata} from 'next';
import ServicePageView,{serviceMetadata} from '@/components/pages/ServicePageView';
import {SERVICE_IDS,SERVICE_SLUGS} from '@/lib/i18n';

export function generateStaticParams(){return SERVICE_IDS.map(id=>({slug:SERVICE_SLUGS.es[id]}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;return serviceMetadata('es',slug);
}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;return <ServicePageView locale="es" slug={slug}/>;
}
