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
  title: 'Pizzadeig oppskrift & pizzadeig kalkulator (24 og 48 timer) | Pizzadeig.is',
  description:
    'Norsk pizzadeig kalkulator og testede oppskrifter på napolitansk pizzadeig, 24 timers langtidsheving og rask pizzadeig samme dag — tilpasset vanlig stekeovn og pizzaovn.',
  alternates: {
    canonical: 'https://www.pizzadeig.is/no',
    languages: {
      nb: 'https://www.pizzadeig.is/no',
      sv: 'https://www.pizzadeig.is/sv',
      da: 'https://www.pizzadeig.is/da',
      is: 'https://www.pizzadeig.is/is',
      en: 'https://www.pizzadeig.is/en',
    },
  },
};

export default function NorwegianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb" className={`${playfair.variable} ${workSans.variable}`}>
      <head>
        <meta name="theme-color" content="#FDF9F2" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
