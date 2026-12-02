/**
 * Conținutul editorial pe limbi. Româna folosește fișierele originale din lib/;
 * engleza, spaniola și italiana au traducerile în lib/content/{en,es,it}/.
 * Cheile (google-ads, creare-site etc.) sunt aceleași în toate limbile.
 */
import type {Locale} from '@/lib/i18n';
import {SERVICES, PACKAGES, FAQ, type Service} from '@/lib/site';
import {SERVICE_DETAILS, type Detail} from '@/lib/serviceDetails';
import {SERVICE_GUIDES, type ServiceGuide} from '@/lib/serviceGuides';
import {SERVICE_PLAYBOOK, type ServicePlaybook} from '@/lib/servicePlaybook';
import {SERVICE_SEO} from '@/lib/serviceSeo';
import {EN_CONTENT} from './en';
import {ES_CONTENT} from './es';
import {IT_CONTENT} from './it';
import {RU_CONTENT} from './ru';

export type Package = {name: string; price: string; intro: string; featured: boolean; items: string[]};
export type QA = {question: string; answer: string};

export type Content = {
  services: Service[];
  packages: Package[];
  faq: QA[];
  details: Record<string, Detail>;
  guides: Record<string, ServiceGuide>;
  playbook: Record<string, ServicePlaybook>;
  seo: Record<string, {title: string; description: string}>;
};

const RO_CONTENT: Content = {
  services: SERVICES,
  packages: PACKAGES,
  faq: FAQ,
  details: SERVICE_DETAILS,
  guides: SERVICE_GUIDES,
  playbook: SERVICE_PLAYBOOK,
  seo: SERVICE_SEO,
};

const CONTENT: Record<Locale, Content> = {ro: RO_CONTENT, en: EN_CONTENT, es: ES_CONTENT, it: IT_CONTENT, ru: RU_CONTENT};

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
