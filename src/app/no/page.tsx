import Link from 'next/link';
import Image from 'next/image';
import { Pizza, Flame, Clock, Droplets } from 'lucide-react';
import { NorwegianDoughCalculator } from '@/components/no/NorwegianDoughCalculator';
import { safeJsonLd } from '@/lib/seo';

export const revalidate = 3600;

export default function NorwegianPizzadeigPage() {
  const recipes = [
    {
      title: '24 timer langtidshevet pizzadeig',
      subtitle: 'Den beste hverdagsdeigen – perfekt i vanlig stekeovn',
      image: '/images/dough-frontpage.jpg',
      hydration: '65%',
      time: '24 timer',
      yield: '4 pizzaer (250 g)',
      ingredients: [
        '600 g Tipo 00-hvetemel (12–13% protein)',
        '390 ml kaldt vann',
        '15 g fint havsalt',
        '2 g tørrgjær (eller 6 g fersk gjær)',
      ],
      steps: [
        'Bland mel og tørrgjær i en bolle, hell i kaldt vann og la hvile i 20 minutter.',
        'Tilsett salt og elt i 10 minutter til deigen er glatt og smidig.',
        'La hvile 1 time i romtemperatur, del i 4 emner og kaldhev i kjøleskapet i 24 timer.',
        'Ta emnene ut 2–3 timer før steking ved maks varme (250–275 °C på pizzastål).',
      ],
    },
    {
      title: 'Napolitansk pizzadeig (48 timer)',
      subtitle: 'Ekte italiensk deig med luftig, sprø skorpe',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1200',
      hydration: '62%',
      time: '48 timer',
      yield: '6 pizzaer (275 g)',
      ingredients: [
        '1000 g Tipo 00-mel (W 260–300, f.eks. Caputo)',
        '620 ml kaldt vann',
        '30 g fint havsalt',
        '0,7 g tørrgjær (eller 2 g fersk gjær)',
      ],
      steps: [
        'Løs opp salt i kaldt vann, rør inn 100 g mel og deretter gjæren.',
        'Tilsett resten av melet gradvis og elt i 12–15 minutter til deigen er elastisk.',
        'Hev 2 timer i romtemperatur, form 6 emner og kaldhev ved 4 °C i 48 timer.',
        'Ta ut 3–4 timer før steking i pizzaovn (450 °C, 60–90 sek) eller på pizzastål.',
      ],
    },
    {
      title: 'Romersk pizzadeig (Pizza al Taglio)',
      subtitle: '80% hydrering – sprø bunn og store luftbobler i langpanne',
      image: '/images/styles/roman.jpg',
      hydration: '80%',
      time: '48 timer',
      yield: '2 store langpanner',
      ingredients: [
        '500 g sterkt hvetemel (Manitoba / 13%+ protein)',
        '400 ml iskaldt vann',
        '12,5 g havsalt + 12 ml olivenolje',
        '3,5 g tørrgjær',
      ],
      steps: [
        'Bland mel, gjær og 320 ml vann. Spe inn resten av vannet og saltet litt etter litt.',
        'Gjør 3 sett med brettinger (coil folds) med våte hender hvert 20. minutt.',
        'Kaldhev i oljet boks ved 4 °C i 48 timer. Form skånsomt i en oljet langpanne.',
        'Forstek med tomatsaus nederst ved 250 °C i 10 min, topp med ost og stek 4 min til.',
      ],
    },
  ];

  const recipeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Napolitansk pizzadeig (24–48 timer langtidsheving)',
    description:
      'Luftig, sprø italiensk pizzadeig med Tipo 00-mel, 65% hydrering og kaldheving i kjøleskap.',
    inLanguage: 'nb',
    image: ['https://www.pizzadeig.is/images/dough-frontpage.jpg'],
    prepTime: 'PT20M',
    cookTime: 'PT6M',
    totalTime: 'PT1466M',
    recipeYield: '4 pizzaer',
    recipeCategory: 'Pizzadeig',
    recipeCuisine: 'Italian',
    recipeIngredient: recipes[0].ingredients,
    recipeInstructions: recipes[0].steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text,
    })),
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
          text: 'Til 4 klassiske 30 cm pizzaer (250 g deigemner ved 65% hydrering) trenger du 600 g Tipo 00-hvetemel, 390 ml vann, 15 g salt og 2 g tørrgjær ved 24 timers kaldheving.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hvor lenge bør pizzadeig langtidsheve i kjøleskap?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '24 til 48 timer ved 4 °C gir best smak, luftig skorpe og lettere fordøyelse. Husk å ta deigemnene ut 2–3 timer før steking slik at de når romtemperatur.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hvordan steker jeg best pizza i vanlig stekeovn?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Forvarm et 6 mm pizzastål på øverste rille ved maks temperatur (250–275 °C) i 45 minutter, og skru på grillelementet de siste 5 minuttene før steking (steketid 4–6 minutter).',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(recipeJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      {/* Translucent top bar over full-bleed hero */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
          <Link href="/no" className="flex items-center gap-2">
            <span className="bg-primary/10 p-2 rounded-xl">
              <Pizza className="w-5 h-5 text-primary" />
            </span>
            <span className="font-display text-2xl font-bold text-primary">Pizzadeig.is</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium text-(--color-text-secondary)">
            <a href="#kalkulator" className="hover:text-primary transition-colors">Kalkulator</a>
            <a href="#oppskrifter" className="hover:text-primary transition-colors">Oppskrifter</a>
            <a href="#stekeovn" className="hidden sm:inline hover:text-primary transition-colors">Stekeovn</a>
            <div className="flex items-center gap-1.5 pl-2 border-l border-(--color-border-light)">
              <Link href="/is" className="px-2 py-1 rounded-md text-xs hover:bg-(--color-bg-secondary) hover:text-primary transition-colors">IS</Link>
              <Link href="/en" className="px-2 py-1 rounded-md text-xs hover:bg-(--color-bg-secondary) hover:text-primary transition-colors">EN</Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Full-bleed photographic Hero */}
        <section className="relative w-full min-h-[64vh] md:min-h-[70vh] flex items-end overflow-hidden bg-(--color-bg-chalk)">
          <Image
            src="/images/dough-frontpage.jpg"
            alt="Hjemmelaget italiensk pizzadeig på kjøkkenbenk"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/15" />
          <div className="relative z-10 container mx-auto px-4 pb-14 md:pb-20 pt-24 max-w-6xl">
            <div className="max-w-3xl">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[0.98] tracking-[-0.03em] mb-4">
                Napolitansk pizzadeig hjemme.
              </h1>
              <p className="text-base md:text-xl text-white/90 leading-relaxed max-w-xl mb-8">
                Nøyaktig pizzadeigkalkulator og testede oppskrifter for både vanlig stekeovn og pizzaovn.
              </p>
              <a
                href="#kalkulator"
                className="inline-flex items-center justify-center h-12 px-8 bg-primary text-white font-semibold rounded-xl shadow-lg hover:bg-(--color-brand-light) transition-colors"
              >
                Beregn deigen din
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Calculator Workbench */}
        <section id="kalkulator" className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Pizzadeig kalkulator
              </h2>
              <p className="text-base text-(--color-text-secondary)">
                Velg stil eller juster antall pizzaer, vekt og hydrering – få eksakte gram og tidsplan med én gang.
              </p>
            </div>
            <NorwegianDoughCalculator />
          </div>
        </section>

        {/* 3 Visual Recipe Cards */}
        <section id="oppskrifter" className="py-16 md:py-20 bg-(--color-bg-secondary) border-y border-(--color-border-light)">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Tre testede pizzadeig-oppskrifter
              </h2>
              <p className="text-base text-(--color-text-secondary)">
                Fra 24 timers hverdagsdeig til autentisk 48 timers napolitansk og sprø romersk langpannepizza.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {recipes.map(r => (
                <article
                  key={r.title}
                  className="bg-background border border-(--color-border-light) rounded-2xl overflow-hidden flex flex-col shadow-xs"
                >
                  <div className="relative aspect-4/3 bg-(--color-bg-tertiary) overflow-hidden">
                    <Image src={r.image} alt={r.title} fill className="object-cover" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-(--color-text-tertiary) mb-2 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5 text-primary" />
                        {r.hydration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-(--color-gold)" />
                        {r.time}
                      </span>
                      <span>{r.yield}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-foreground not-italic mb-1.5">
                      {r.title}
                    </h3>
                    <p className="text-sm text-(--color-text-secondary) mb-5">{r.subtitle}</p>

                    <div className="bg-(--color-bg-secondary) rounded-xl p-4 mb-5">
                      <p className="text-xs font-semibold text-foreground mb-2">Ingredienser</p>
                      <ul className="text-sm text-(--color-text-secondary) space-y-1 tabular-nums">
                        {r.ingredients.map((ing, i) => (
                          <li key={i}>• {ing}</li>
                        ))}
                      </ul>
                    </div>

                    <ol className="text-sm text-(--color-text-secondary) space-y-2 mt-auto leading-relaxed">
                      {r.steps.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-bold text-primary tabular-nums shrink-0">{i + 1}.</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stekeovn vs Pizzaovn Editorial Split */}
        <section id="stekeovn" className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Slik steker du perfekt pizza hjemme
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-7">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-2">
                  <Flame className="w-4 h-4" />
                  Vanlig stekeovn (250–275 °C)
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground not-italic mb-3">
                  Pizzastål og grill-trikset
                </h3>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">
                  Forvarm et 6 mm pizzastål på øverste rille i 45 minutter ved maks over- og undervarme. Skru på fullt grillelement de siste 5 minuttene før du skyver inn pizzaen – da steker bunnen sprø og kanten blåser seg opp på 4–6 minutter. Bruk 64–66% hydrering slik at deigen ikke tørker ut.
                </p>
              </div>

              <div className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-7">
                <div className="flex items-center gap-2 text-(--color-gold) font-semibold text-sm mb-2">
                  <Flame className="w-4 h-4" />
                  Utendørs pizzaovn (450–480 °C)
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground not-italic mb-3">
                  60–90 sekunder på glødende stein
                </h3>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">
                  Varm steinen til 420–450 °C (sjekk gjerne med IR-termometer). Senk flammen rett før pizzaen går inn så toppen ikke brenner før bunnen er ferdig, og snu pizzaen en kvart omdreining hvert 20. sekund. Hold hydreringen på 60–63% for lett håndtering på spaden.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Norwegian FAQ */}
        <section className="py-16 bg-(--color-bg-secondary) border-t border-(--color-border-light)">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
              Ofte stilte spørsmål om pizzadeig
            </h2>
            <dl className="space-y-4">
              {faqJsonLd.mainEntity.map((item, i) => (
                <div key={i} className="bg-background border border-(--color-border-light) rounded-xl p-5">
                  <dt className="font-semibold text-foreground mb-1.5">{item.name}</dt>
                  <dd className="text-sm text-(--color-text-secondary) leading-relaxed">
                    {item.acceptedAnswer.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--color-border-light) bg-background py-8 text-center text-sm text-(--color-text-tertiary)">
        <p>© {new Date().getFullYear()} Pizzadeig.is – Norsk pizzadeig oppskrift og kalkulator</p>
      </footer>
    </>
  );
}
