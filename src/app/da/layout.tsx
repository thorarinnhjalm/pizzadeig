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
  title: 'Pizzadej opskrift & pizzadej beregner (24 og 48 timer) | Pizzadeig.is',
  description:
    'Dansk pizzadej beregner og gennemtestede opskrifter på napolitansk pizzadej, 24 timers koldhævet pizzadej og hurtig pizzadej samme dag — til både almindelig ovn og pizzaovn.',
  alternates: {
    canonical: 'https://www.pizzadeig.is/da',
    languages: {
      da: 'https://www.pizzadeig.is/da',
      nb: 'https://www.pizzadeig.is/no',
      sv: 'https://www.pizzadeig.is/sv',
      is: 'https://www.pizzadeig.is/is',
      en: 'https://www.pizzadeig.is/en',
    },
  },
};

export default function DanishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da" className={`${playfair.variable} ${workSans.variable}`}>
      <head>
        <meta name="theme-color" content="#FDF9F2" />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
