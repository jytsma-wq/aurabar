import type { Metadata } from 'next';
import { Playfair_Display, Inter, Dancing_Script } from 'next/font/google';
import { LanguageProvider } from '@/lib/language-context';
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

export const metadata: Metadata = {
  title: "Aura Bar | Gentlemen's Bar in Old Center Batumi",
  description:
    "Aura Bar — an intimate gentlemen's bar in Batumi's Old Center. Beautiful ladies, cozy table seating, great drinks, music and dancing till late. The place where men come for the ladies.",
  keywords: [
    'Aura Bar Batumi',
    "gentlemen's bar Batumi",
    'Batumi nightlife',
    'Batumi old center',
    'gezelschap Batumi',
    'ladies bar Batumi',
    'dancing Batumi',
    'Batumi bar girls',
  ],
  authors: [{ name: 'Aura Bar' }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: "Aura Bar | Gentlemen's Bar in Batumi's Old Center",
    description: "Intimate gentlemen's bar. Beautiful ladies, cozy tables, great drinks. The place where men come for the ladies.",
    url: 'https://aurabar.batumi',
    siteName: 'Aura Bar',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Aura Bar | Gentlemen's Bar in Batumi",
    description: "Intimate gentlemen's bar. Beautiful ladies, cozy tables, great drinks.",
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
    name: 'Aura Bar',
    description: "Intimate gentlemen's bar in Batumi's Old Center. Beautiful ladies, cozy table seating, great drinks, music and dancing till late.",
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Batumi',
      addressRegion: 'Adjara',
      addressCountry: 'GE',
      streetAddress: 'Old Center',
    },
    telephone: '+995555123456',
    openingHours: 'Mo-Su 20:00-04:00',
    url: 'https://aurabar.batumi',
    sameAs: [
      'https://instagram.com/aurabar.batumi',
      'https://facebook.com/aurabar.batumi',
      'https://tiktok.com/@aurabar.batumi',
    ],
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
