import CookiePolicy,{cookieMetadata} from '@/components/legal/CookiePolicy';
export const metadata=cookieMetadata('it');
export default function Page(){return <CookiePolicy locale="it"/>}
