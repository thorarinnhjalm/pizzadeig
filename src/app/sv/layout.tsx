import type { Metadata } from 'next';
import { Playfair_Display, Work_Sans } from 'next/font/google';
import '../globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});
const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pizzadeig.is'),
  title: 'Pizzadeg recept & pizzadegskalkylator (24 och 48 timmar) | Pizzadeig.is',
  description:
    'Svensk pizzadegskalkylator och beprövade recept på napolitansk pizzadeg, 24 timmars kalljäst pizzadeg och snabb pizzadeg samma dag — för både hemmaugn och pizzaugn.',
  alternates: {
    canonical: 'https://www.pizzadeig.is/sv',
    languages: {
      sv: 'https://www.pizzadeig.is/sv',
      nb: 'https://www.pizzadeig.is/no',
      da: 'https://www.pizzadeig.is/da',
      is: 'https://www.pizzadeig.is/is',
      en: 'https://www.pizzadeig.is/en',
    },
  },
};

export default function SwedishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${playfair.variable} ${workSans.variable}`}>
      <head>
        <meta name="theme-color" content="#FDF9F2" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
