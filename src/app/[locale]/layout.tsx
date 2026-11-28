export const revalidate = 3600;
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { Playfair_Display, Caveat, Work_Sans } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InstallPrompt } from '@/components/layout/InstallPrompt';
import { ConditionalGA4 } from '@/components/analytics/ConditionalGA4';
import '../globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--font-display' });
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-chalk' });
const workSans = Work_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });
  
  return {
    title: `${t('title')} | Pizzadeig.is`,
    description: t('description'),
    metadataBase: new URL('https://www.pizzadeig.is'),
    // No `alternates` here: layout metadata is inherited, so a canonical set at this
    // level marks every child page as a duplicate of the homepage. Each page sets its
    // own via localeAlternates() in src/lib/seo.ts.
    openGraph: {
      type: 'website',
      locale: locale,
      siteName: 'Pizzadeig.is',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200',
          width: 1200,
          height: 630,
          alt: 'Pizzadeig.is - Absolute Pizza Perfection',
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
    }
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as 'is' | 'en')) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${playfair.variable} ${caveat.variable} ${workSans.variable}`}>
      <head>
        <meta name="theme-color" content="#FDF9F2" />
      </head>
      <body className="min-h-full flex flex-col antialiased bg-background">
        {/* Analytics only in real production (previews and local dev must not pollute GA4), and only after the visitor accepts cookies. First in <body> so keyboard users reach the banner first */}
        {process.env.VERCEL_ENV === 'production' && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <ConditionalGA4 gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} locale={locale as 'is' | 'en'} />
        )}
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          {children}
          <Footer />
          <InstallPrompt locale={locale as 'is' | 'en'} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

