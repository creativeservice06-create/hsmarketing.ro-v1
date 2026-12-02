import type {Content} from '@/lib/content';
import {SERVICES, PACKAGES, FAQ, SERVICE_SEO} from './services';
import {SERVICE_DETAILS, SERVICE_PLAYBOOK} from './details';
import {SERVICE_GUIDES} from './guides';

export const RU_CONTENT: Content = {
  services: SERVICES,
  packages: PACKAGES,
  faq: FAQ,
  details: SERVICE_DETAILS,
  guides: SERVICE_GUIDES,
  playbook: SERVICE_PLAYBOOK,
  seo: SERVICE_SEO,
};
