import CookiePolicy,{cookieMetadata} from '@/components/legal/CookiePolicy';
export const metadata=cookieMetadata('en');
export default function Page(){return <CookiePolicy locale="en"/>}
