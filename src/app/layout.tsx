import type { Metadata } from 'next';
import { Playfair_Display, Inter, Dancing_Script } from 'next/font/google';
import { LanguageProvider } from '@/lib/language-context';
import { siteConfig } from '@/lib/site';
import translations from '@/lib/translations';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const dancing = Dancing_Script({
  variable: '--font-dancing',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
});

const defaultMeta = translations.en.meta;
const ogImage = '/og-image.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: defaultMeta.title,
  description: defaultMeta.description,
  keywords: defaultMeta.keywords.split(', '),
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
    languages: {
      en: '/?lang=en',
      ka: '/?lang=ka',
      tr: '/?lang=tr',
      ru: '/?lang=ru',
      'x-default': '/',
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: defaultMeta.title,
    description: defaultMeta.description,
    url: '/',
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} in Batumi`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultMeta.title,
    description: defaultMeta.description,
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    name: siteConfig.name,
    description: defaultMeta.description,
    image: new URL(ogImage, siteConfig.url).toString(),
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
      streetAddress: siteConfig.address.street,
    },
    telephone: siteConfig.phone.e164,
    openingHours: 'Mo-Su 20:00-04:00',
    url: siteConfig.url,
    sameAs: siteConfig.social.map((social) => social.href),
    priceRange: '$$',
    servesCuisine: ['Bar', 'Beer', 'Whisky', 'Vodka', 'Mixed Drinks', 'Georgian Wine'],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} ${dancing.variable} antialiased bg-nana-dark text-foreground`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
