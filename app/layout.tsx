import './globals.css';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Norbert Mayr — Tapezierermeister in Wien · seit 1916',
    template: '%s · Norbert Mayr Tapezierermeister Wien',
  },
  description:
    'Tapezierermeisterbetrieb in 3. Generation seit 1916 in Wien-Ottakring. Polstermöbel restaurieren, Vorhänge nach Maß, Tapezieren, Bodenbeläge. Restaurieren statt wegwerfen.',
  keywords: [
    'Tapezierer Wien',
    'Polstermöbel restaurieren',
    'Polsterer Wien',
    'Tapezierermeister 1160',
    'Vorhänge nach Maß Wien',
    'Antike Möbel restaurieren',
    'Wiener Kunsthandwerk',
  ],
  openGraph: {
    type: 'website',
    locale: 'de_AT',
    url: site.url,
    title: 'Norbert Mayr — Tapezierermeister in Wien · seit 1916',
    description:
      'Restaurieren statt wegwerfen. Polstermöbel, Vorhänge, Tapezieren, Bodenbeläge — nach Maß, nicht nach Masse.',
    siteName: site.shortName,
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#business`,
    name: 'Norbert Mayr — Tapezierermeister',
    alternateName: 'Tapezierer Mayr',
    description:
      'Wiener Tapezierermeisterbetrieb in dritter Generation seit 1916. Spezialisiert auf die Restaurierung von Polstermöbeln, Vorhänge, Tapezieren und Bodenbeläge.',
    url: site.url,
    telephone: site.phone,
    email: site.email,
    foundingDate: '1916',
    image: `${site.url}/images/werkstatt/portal-brunnengasse.jpeg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: 'AT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '16:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Friday',
        opens: '09:00',
        closes: '14:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Wien' },
      { '@type': 'AdministrativeArea', name: 'Ottakring' },
      { '@type': 'AdministrativeArea', name: 'Hernals' },
      { '@type': 'AdministrativeArea', name: 'Neubau' },
      { '@type': 'AdministrativeArea', name: 'Josefstadt' },
    ],
  };

  return (
    <html lang="de-AT" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-wool"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
