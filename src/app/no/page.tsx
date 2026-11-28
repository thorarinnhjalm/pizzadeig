import Link from 'next/link';
import { Pizza } from 'lucide-react';
import { NorwegianDoughCalculator } from '@/components/no/NorwegianDoughCalculator';
import { safeJsonLd } from '@/lib/seo';

export const revalidate = 3600;

export default function NorwegianPizzadeigPage() {
  const recipeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Napolitansk pizzadeig (24–48 timer langtidsheving)',
    description:
      'Luftig, sprø italiensk pizzadeig med Tipo 00 mel, 65% hydrering og kaldheving i kjøleskap.',
    inLanguage: 'nb',
    prepTime: 'PT20M',
    cookTime: 'PT6M',
    totalTime: 'PT1466M',
    recipeYield: '4 pizzaer',
    recipeCategory: 'Pizzadeig',
    recipeCuisine: 'Italian',
    recipeIngredient: [
      '600 g Tipo 00-hvetemel (12–13% protein)',
      '390 ml kaldt vann (65%)',
      '15 g fint havsalt (2,5%)',
      '2 g tørrgjær (eller 6 g fersk gjær)',
    ],
    recipeInstructions: [
      { '@type': 'HowToStep', text: 'Bland mel og tørrgjær i en bolle. Hell i kaldt vann og rør til alt melet er blandet inn. La hvile i 20 minutter (autolyse).' },
      { '@type': 'HowToStep', text: 'Tilsett salt og elt i 10 minutter til deigen er glatt og smidig.' },
      { '@type': 'HowToStep', text: 'La deigen hvile 1 time i romtemperatur, del i 4 emner på ca. 250 g og legg i en lufttett boks.' },
      { '@type': 'HowToStep', text: 'Kaldhev i kjøleskap (4 °C) i 24–48 timer. Ta emnene ut 2–3 timer før steking på maks varme (250–275 °C på pizzastål eller 450 °C i pizzaovn).' },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Hvor mye mel og vann trenger jeg til 4 pizzaer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Til 4 klassiske 30 cm pizzaer (250 g deigemner ved 65% hydrering) trenger du 600 g Tipo 00 hvetemel, 390 ml vann, 15 g salt og 2 g tørrgjær ved 24 timers kaldheving.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hvor lenge bør pizzadeig langtidsheve i kjøleskap?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '24 til 48 timer ved 4 °C gir best smak, luftig skorpe og lettere fordøyelse. Husk å ta deigemnene ut 2–3 timer før steking.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hvordan steker jeg best pizza i vanlig stekeovn?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Forvarm et 6 mm pizzastål på øverste rille ved maks temperatur (250–275 °C) i 45 minutter, og sett på grillelementet de siste 5 minuttene før steking (steketid 4–6 minutter).',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(recipeJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      {/* Simple clean header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl">
          <Link href="/no" className="flex items-center gap-2">
            <span className="bg-primary/10 p-2 rounded-xl">
              <Pizza className="w-5 h-5 text-primary" />
            </span>
            <span className="font-display text-2xl font-bold text-primary">Pizzadeig.is</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-(--color-text-secondary)">
            <a href="#kalkulator" className="hover:text-primary transition-colors">Kalkulator</a>
            <a href="#oppskrifter" className="hover:text-primary transition-colors">Oppskrifter</a>
            <Link href="/is" className="px-2.5 py-1 rounded-lg bg-(--color-bg-secondary) hover:text-primary">IS</Link>
            <Link href="/en" className="px-2.5 py-1 rounded-lg bg-(--color-bg-secondary) hover:text-primary">EN</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <div className="container mx-auto px-4 pt-12 max-w-5xl">
          <header className="mb-10 border-b border-(--color-border-light) pb-8 max-w-3xl">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-4">
              Pizzadeig oppskrift & kalkulator
            </h1>
            <p className="text-base md:text-lg text-(--color-text-secondary) leading-relaxed">
              Beregn nøyaktig mengde Tipo 00-mel, vann, salt og gjær for 24 timer, 48 timer eller rask pizzadeig samme dag – tilpasset både vanlig stekeovn og pizzaovn.
            </p>
          </header>

          {/* Interactive Calculator */}
          <section id="kalkulator" className="mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              Pizzadeig kalkulator
            </h2>
            <NorwegianDoughCalculator />
          </section>

          {/* 3 Core Norwegian Recipes */}
          <section id="oppskrifter" className="space-y-8 mb-16">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Tre testede pizzadeig-oppskrifter
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 flex flex-col">
                <h3 className="font-display text-xl font-bold text-foreground not-italic mb-2">
                  24 timer langtidshevet pizzadeig
                </h3>
                <p className="text-sm text-(--color-text-secondary) mb-4">
                  Den beste hverdagsdeigen (65% hydrering). Bland kvelden før, kaldhev i kjøleskapet og stek dagen etter.
                </p>
                <ul className="text-sm text-(--color-text-secondary) space-y-1 mb-4 tabular-nums">
                  <li>• 600 g Tipo 00-hvetemel</li>
                  <li>• 390 ml kaldt vann</li>
                  <li>• 15 g fint havsalt</li>
                  <li>• 2 g tørrgjær (6 g fersk)</li>
                </ul>
                <p className="text-xs text-(--color-text-tertiary) mt-auto">
                  Gir 4 pizzaer (ca. 250 g). Ta ut 2–3 timer før steking.
                </p>
              </article>

              <article className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 flex flex-col">
                <h3 className="font-display text-xl font-bold text-foreground not-italic mb-2">
                  Napolitansk pizzadeig (48 timer)
                </h3>
                <p className="text-sm text-(--color-text-secondary) mb-4">
                  Ekte napolitansk stil (62% hydrering) med lite gjær og luftig, sprø skorpe (cornicione).
                </p>
                <ul className="text-sm text-(--color-text-secondary) space-y-1 mb-4 tabular-nums">
                  <li>• 1000 g Tipo 00-mel (W 260–300)</li>
                  <li>• 620 ml kaldt vann</li>
                  <li>• 30 g fint havsalt</li>
                  <li>• 0,7 g tørrgjær (2 g fersk)</li>
                </ul>
                <p className="text-xs text-(--color-text-tertiary) mt-auto">
                  Gir 6 pizzaer (ca. 275 g). Kaldhev 48 timer ved 4 °C.
                </p>
              </article>

              <article className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 flex flex-col">
                <h3 className="font-display text-xl font-bold text-foreground not-italic mb-2">
                  Rask pizzadeig samme dag (2–3 t)
                </h3>
                <p className="text-sm text-(--color-text-secondary) mb-4">
                  Når pizzalysten kommer brått – ferdig fra elting til steking på under 3 timer.
                </p>
                <ul className="text-sm text-(--color-text-secondary) space-y-1 mb-4 tabular-nums">
                  <li>• 600 g hvetemel / Tipo 00-mel</li>
                  <li>• 385 ml lunkent vann (30 °C)</li>
                  <li>• 14 g havsalt + 15 ml olivenolje</li>
                  <li>• 6 g tørrgjær + 6 g honning</li>
                </ul>
                <p className="text-xs text-(--color-text-tertiary) mt-auto">
                  Gir 4 pizzaer. Hev 1 time i bolle og 1 time som emner.
                </p>
              </article>
            </div>
          </section>

          {/* Norwegian FAQ */}
          <section className="max-w-3xl border-t border-(--color-border-light) pt-10">
            <h2 className="font-display text-2xl font-bold text-foreground mb-5">
              Ofte stilte spørsmål om pizzadeig
            </h2>
            <dl className="space-y-4">
              {faqJsonLd.mainEntity.map((item, i) => (
                <div key={i} className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-xl p-5">
                  <dt className="font-semibold text-foreground mb-1.5">{item.name}</dt>
                  <dd className="text-sm text-(--color-text-secondary) leading-relaxed">
                    {item.acceptedAnswer.text}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      <footer className="border-t border-(--color-border-light) py-8 text-center text-sm text-(--color-text-tertiary)">
        <p>© {new Date().getFullYear()} Pizzadeig.is — Norsk pizzadeig oppskrift og kalkulator</p>
      </footer>
    </>
  );
}
