
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { SITE } from '@/lib/site';
import MobileActionDock from '@/components/MobileActionDock';
import SiteEffects from '@/components/SiteEffects';
import CookieConsent from '@/components/CookieConsent';
import HtmlLang from '@/components/HtmlLang';

import './globals.css';
import './visuals.css';
import './redesign.css';
import './premium.css';
import './studio.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: 'Agenție marketing online: Google Ads, Facebook și TikTok Ads | Hard Service',
    template: '%s | Hard Service',
  },

  description:
    'Agenție de marketing online pentru firme: reclame Google Ads, promovare pe Facebook, Instagram și TikTok, creare site-uri și magazine online. Cere ofertă gratuită.',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Hard Service Marketing',
    url: SITE.url,
    title: 'Promovare Google Ads, Meta Ads și TikTok Ads | Hard Service',
    description:
      'Reclame pe Google, Facebook, Instagram și TikTok și site-uri care îți aduc clienți. Cere ofertă gratuită.',
    images: [
      {
        url: '/og-hard-service-v4.jpg',
        width: 1200,
        height: 630,
        alt: 'Hard Service — reclame care aduc clienți, nu doar click-uri',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    images: ['/og-hard-service-v4.jpg'],
  },

  robots:
    process.env.VERCEL_ENV === 'preview'
      ? { index: false, follow: false }
      : { index: true, follow: true },

  icons: {
    icon: '/icon.svg',
  },
};

const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  telephone: '+40740231358',
  logo: `${SITE.url}/og-hard-service-v4.jpg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'București',
    addressCountry: 'RO',
  },
  areaServed: {
    '@type': 'Country',
    name: 'România',
  },
  sameAs: [SITE.social.facebook, SITE.social.tiktok],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+40740231358',
    contactType: 'sales',
    availableLanguage: ['ro', 'en', 'es', 'it'],
  },
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: 'ro-RO',
  publisher: {
    '@id': `${SITE.url}/#organization`,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ro">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(org),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(website),
          }}
        />
      </head>

      <body>
        <HtmlLang />

        {children}

        <MobileActionDock />
        <SiteEffects />

        <CookieConsent
          gtmId={process.env.NEXT_PUBLIC_GTM_ID || ''}
        />
      </body>
    </html>
  );
}
