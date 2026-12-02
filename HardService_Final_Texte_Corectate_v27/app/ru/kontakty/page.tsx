import type {Metadata} from 'next';
import ContactPageView from '@/components/pages/ContactPageView';
import {getUI} from '@/lib/ui';
import {localizedMetadata} from '@/lib/i18n';

const t=getUI('ru').contact;
export const metadata:Metadata=localizedMetadata({locale:'ru',ref:{kind:'page',key:'contact'},title:t.metaTitle,description:t.metaDescription});
export default function ContactPage(){return <ContactPageView locale="ru"/>}
