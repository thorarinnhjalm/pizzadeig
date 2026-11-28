import { Metadata } from 'next';
import { DoughCalculator } from '@/components/dough/DoughCalculator';
import { Link } from '@/i18n/routing';
import { localeAlternates, safeJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIs = locale === 'is';

  return {
    alternates: localeAlternates(locale, '/deigreiknivel'),
    title: isIs
      ? 'Deigreiknivél (Pizzadeig kalkúlatór) — Hlutföll og tímaáætlun | Pizzadeig.is'
      : 'Pizza Dough Calculator & Fermentation Planner | Pizzadeig.is',
    description: isIs
      ? 'Reiknaðu út nákvæmt hveiti, vatn, salt og ger fyrir napólítanskt, New York eða Detroit pizzadeig — auk skref-fyrir-skref tímaáætlunar.'
      : 'Calculate exact flour, water, salt, and yeast grams for Neapolitan, New York, or Detroit pizza dough with a step-by-step fermentation timeline.',
  };
}

export default async function DoughPlannerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIs = locale === 'is';

  const faqs = isIs
    ? [
        {
          q: 'Hversu þung á ein pizzadeigskúla að vera?',
          a: 'Fyrir klassíska 30 cm napólítanska pizzu er 250–275 g deigkúla kjörin. Fyrir stærri 35–40 cm New York pizzu er best að nota 350–420 g kúlu, og fyrir 25×35 cm Detroit pönnupizzu um 650–700 g í heild.',
        },
        {
          q: 'Hvaða vatnshlutfall á ég að velja fyrir venjulegan heimilsofn?',
          a: 'Í venjulegum 250–275 °C heimilsofni er 63–66% vatnshlutfall best — nógu blautt til að botninn þorni ekki á 6–8 mínútna bakstri en samt auðvelt að vinna með höndunum. Í 450 °C pizzaofni hentar 60–63% best.',
        },
        {
          q: 'Hversu lengi á pizzadeig að kaldhefast í ísskáp?',
          a: '24 til 48 klukkustundir við 4 °C gefa besta jafnvægið milli bragðs, loftmikils kants og auðveldrar meltingar. Munið að taka kúlurnar út 2–4 klst. fyrir bakstur svo deigið nái stofuhita.',
        },
        {
          q: 'Hvernig breyti ég fersku geri í þurrger?',
          a: 'Notið u.þ.b. einn þriðja af þyngd fersks gers þegar þið notið þurrger (instant dry yeast). Til dæmis jafngilda 3 g af fersku geri um 1 g af þurrgeri.',
        },
      ]
    : [
        {
          q: 'How much should a pizza dough ball weigh?',
          a: 'For a classic 12-inch (30cm) Neapolitan pizza, 250-275g is ideal. For a larger 14-16 inch New York pizza, use 350-420g, and for a 10x14 inch Detroit pan pizza, use ~650-700g total.',
        },
        {
          q: 'What hydration percentage works best in a home oven?',
          a: 'In a 250-275°C home oven, 63-66% hydration keeps the crust tender during longer 6-8 minute bakes while staying easy to stretch. In a 450°C pizza oven, 60-63% is the sweet spot.',
        },
        {
          q: 'How long should pizza dough cold ferment?',
          a: '24 to 48 hours at 4°C delivers the best balance of complex flavor, open crumb, and digestibility. Always remove dough balls 2-4 hours before baking so they warm to room temperature.',
        },
        {
          q: 'How do I convert fresh yeast to instant dry yeast?',
          a: 'Use roughly one-third the weight of fresh yeast when substituting instant dry yeast (e.g. 3g fresh yeast equals 1g instant dry yeast).',
        },
      ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <main className="flex-1 bg-background min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      <div className="container mx-auto px-4 pt-10 max-w-5xl">
        {/* Compact workspace header — opens directly into the live calculator */}
        <header className="mb-8 border-b border-(--color-border-light) pb-6">
          <nav className="text-sm text-(--color-text-tertiary) flex items-center gap-2 mb-3">
            <Link href="/" className="hover:text-primary transition-colors">
              {isIs ? 'Forsíða' : 'Home'}
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">
              {isIs ? 'Deigreiknivél' : 'Dough Calculator'}
            </span>
          </nav>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-2">
            {isIs ? 'Deigreiknivél & tímaáætlun' : 'Pizza Dough Calculator & Planner'}
          </h1>
          <p className="text-base text-(--color-text-secondary) max-w-2xl">
            {isIs
              ? 'Stilltu fjölda pizza, þyngd deigkúlu og vatnshlutfall — reiknivélin skilar nákvæmum grömmum og tímasetningum fyrir baksturinn.'
              : 'Set your pizza count, ball weight, and hydration — get exact baker’s percentages in grams and a step-by-step fermentation schedule.'}
          </p>
        </header>

        {/* Live Calculator immediately above the fold */}
        <section className="mb-16">
          <DoughCalculator locale={locale as 'is' | 'en'} />
        </section>

        {/* Answer-first GEO reference & FAQ */}
        <section className="border-t border-(--color-border-light) pt-12 space-y-10 max-w-3xl">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              {isIs ? 'Fljótleg viðmið fyrir pizzadeig' : 'Quick pizza dough benchmarks'}
            </h2>
            <p className="text-(--color-text-secondary) leading-relaxed">
              {isIs
                ? 'Fyrir 4 venjulegar 30 cm pizzur (250 g kúlur við 65% vatnshlutfall) þarftu um 600 g af sterku hveiti, 390 ml af vatni, 15 g af salti (2,5%) og 1,5–2 g af þurrgeri fyrir 24 klst. kaldhefun. Nota má töfluna hér að ofan til að skala hlutföllin nákvæmlega upp eða niður.'
                : 'For 4 classic 12-inch pizzas (250g balls at 65% hydration), use 600g strong flour, 390ml water, 15g salt (2.5%), and 1.5-2g instant yeast for a 24-hour cold ferment. Use the calculator above to scale ratios to any batch size.'}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              {isIs ? 'Algengar spurningar um pizzadeig' : 'Frequently asked questions'}
            </h2>
            <dl className="space-y-6">
              {faqs.map((item, i) => (
                <div key={i} className="bg-secondary border border-(--color-border-light) rounded-xl p-5">
                  <dt className="font-semibold text-foreground mb-2">{item.q}</dt>
                  <dd className="text-sm text-(--color-text-secondary) leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pt-4 border-t border-(--color-border-light) flex flex-wrap gap-5 text-sm font-semibold">
            <Link href="/veislureiknivel" className="text-primary hover:underline">
              {isIs ? 'Óviss hversu margar pizzur þarf? Prófaðu veislureiknivélina →' : 'Not sure how many pizzas you need? Try the party calculator →'}
            </Link>
            <Link href="/leidbeiningar" className="text-primary hover:underline">
              {isIs ? 'Lesa leiðbeiningar um gerjun og hveiti →' : 'Read guides on fermentation and flour →'}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
