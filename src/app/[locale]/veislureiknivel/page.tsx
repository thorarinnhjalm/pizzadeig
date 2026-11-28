import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { SITE_URL, localeAlternates, safeJsonLd } from '@/lib/seo';
import { mockRestaurants, mockMenuItems } from '@/lib/mockData';
import { computePriceStats } from '@/lib/priceStats';
import { PartyCalculator } from '@/components/calculator/PartyCalculator';

const stats = computePriceStats(mockRestaurants, mockMenuItems);
const MEDIAN_PRICE = stats.pizzaMedian ?? 3290;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIs = locale === 'is';
  const title = isIs
    ? 'Veislureiknivél — Hversu margar pizzur þarf ég? | Pizzadeig.is'
    : 'Pizza Party Calculator — How Many Pizzas Do I Need? | Pizzadeig.is';
  const description = isIs
    ? 'Reiknaðu út nákvæmlega hversu margar pizzur, deigkúlur, hveiti og ost þarf fyrir pizzuveisluna — eða áætlaðan kostnað við að panta úti á Íslandi.'
    : 'Calculate exactly how many pizzas, dough balls, flour, and mozzarella you need for your pizza party — or estimate the cost of ordering out in Iceland.';

  return {
    title,
    description,
    alternates: localeAlternates(locale, '/veislureiknivel'),
    openGraph: {
      title,
      description,
      siteName: 'Pizzadeig.is',
      locale: isIs ? 'is_IS' : 'en_US',
      type: 'website',
    },
  };
}

export default async function PartyCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIs = locale === 'is';

  const quickRows = [
    { guests: 4, p12: 3, p14: 2, p16: 2, dough12: '750 g' },
    { guests: 6, p12: 4, p14: 3, p16: 2, dough12: '1.000 g' },
    { guests: 10, p12: 6, p14: 5, p16: 4, dough12: '1.500 g' },
    { guests: 15, p12: 9, p14: 7, p16: 5, dough12: '2.250 g' },
    { guests: 20, p12: 12, p14: 9, p16: 7, dough12: '3.000 g' },
    { guests: 30, p12: 17, p14: 13, p16: 10, dough12: '4.250 g' },
  ];

  const faqs = isIs
    ? [
        {
          q: 'Hversu margar pizzur þarf fyrir 10 manns?',
          a: 'Fyrir 10 fullorðna með venjulega matarlyst þarftu um 6 stk. 12 tommu pizzur, 5 stk. 14 tommu pizzur eða 4 stk. 16 tommu pizzur. Ef börn eru í hópnum eða mikið meðlæti dugar oft 1 pizzu færra.',
        },
        {
          q: 'Hversu margar sneiðar borðar hver gestur?',
          a: 'Þumalputtareglan er 3 sneiðar af venjulegri 14 tommu pizzu á hvern fullorðinn og 1,5–2 sneiðar á hvert barn. Í napólítönskum 12 tommu pizzum borða flestir fullorðnir hálfa til eina heila pizzu.',
        },
        {
          q: 'Hvaða áleggsskipting virkar best í veislu?',
          a: '40% klassísk Margherita/ostapizza, 40% pepperoni eða kjötálegg og 20% grænmetis- eða sérpizza. Þannig fá allir eitthvað við sitt hæfi og afgangar nýtast vel.',
        },
        {
          q: 'Hversu mikið hveiti og ost þarf í 10 heimabakaðar pizzur?',
          a: 'Í 10 stk. 12 tommu pizzur (250 g deigkúlur) þarf um 1,5 kg af hveiti, 970 ml af vatni, 950 g af mozzarella og 2 dósir (800 g) af San Marzano tómötum.',
        },
      ]
    : [
        {
          q: 'How many pizzas do I need for 10 people?',
          a: 'For 10 adults with an average appetite, plan on 6 twelve-inch pizzas, 5 fourteen-inch pizzas, or 4 sixteen-inch pizzas. If kids or plenty of sides are included, you can usually subtract 1 pizza.',
        },
        {
          q: 'How many slices does each guest eat?',
          a: 'A reliable rule of thumb is 3 slices of a standard 14-inch pizza per adult and 1.5–2 slices per child. For 12-inch Neapolitan pizzas, most adults eat half to one whole pizza.',
        },
        {
          q: 'What topping mix works best for a group?',
          a: 'Aim for 40% classic Margherita/cheese, 40% pepperoni or meat toppings, and 20% vegetarian or specialty pies so everyone has an easy favorite.',
        },
        {
          q: 'How much flour and cheese do I need for 10 homemade pizzas?',
          a: 'For ten 12-inch pizzas (250 g dough balls), you need roughly 1.5 kg of flour, 970 ml of water, 950 g of mozzarella, and two 400 g cans of San Marzano tomatoes.',
        },
      ];

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: isIs ? 'Veislureiknivél — Pizzadeig.is' : 'Pizza Party Calculator — Pizzadeig.is',
    url: `${SITE_URL}/${locale}/veislureiknivel`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: isIs ? 'is' : 'en',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'ISK' },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <main className="flex-1 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      {/* Header */}
      <section className="bg-secondary py-14 border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 max-w-5xl">
          <span className="inline-block py-1 px-3.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            {isIs ? 'Pizzuveislan á hreinu' : 'Party Planning Made Simple'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            {isIs ? 'Hversu margar pizzur þarf ég?' : 'How many pizzas do I need?'}
          </h1>
          <p className="text-lg text-(--color-text-secondary) max-w-2xl leading-relaxed">
            {isIs
              ? 'Stilltu fjölda fullorðinna og barna til að sjá nákvæman fjölda pizza, innkaupalista fyrir heimabakstur eða áætlaðan kostnað miðað við íslenskt pizzuverð.'
              : 'Set the number of adults and kids to get the exact pizza count, a homemade shopping list, or an estimated cost based on Icelandic menu prices.'}
          </p>
        </div>
      </section>

      {/* Live Calculator */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <PartyCalculator
            locale={isIs ? 'is' : 'en'}
            medianPizzaPriceIsk={MEDIAN_PRICE}
          />
        </div>
      </section>

      {/* Quick Reference Table */}
      <section className="py-14 bg-(--color-bg-secondary) border-t border-(--color-border-light)">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            {isIs ? 'Flýtiyfirlit: Fjöldi pizza eftir gestafjölda' : 'Quick Reference: Pizzas by Guest Count'}
          </h2>
          <p className="text-sm text-(--color-text-secondary) mb-6">
            {isIs
              ? 'Miðað við fullorðna með venjulega matarlyst (u.þ.b. 3 sneiðar af 14" pizzu á mann).'
              : 'Based on adults with an average appetite (roughly 3 slices of a 14" pizza per person).'}
          </p>

          <div className="overflow-x-auto rounded-2xl border border-(--color-border-light) bg-background">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/70 border-b border-(--color-border-light) text-xs uppercase tracking-wider text-(--color-text-secondary)">
                <tr>
                  <th className="py-3.5 px-4">{isIs ? 'Gestir' : 'Guests'}</th>
                  <th className="py-3.5 px-4">12&quot; (30 cm)</th>
                  <th className="py-3.5 px-4">14&quot; (35 cm)</th>
                  <th className="py-3.5 px-4">16&quot; (40 cm)</th>
                  <th className="py-3.5 px-4">{isIs ? 'Deig (12" · 250 g)' : 'Dough (12" · 250 g)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--color-border-light) tabular-nums">
                {quickRows.map((row) => (
                  <tr key={row.guests} className="hover:bg-secondary/30">
                    <td className="py-3 px-4 font-bold text-foreground">
                      {row.guests} {isIs ? 'manns' : 'guests'}
                    </td>
                    <td className="py-3 px-4">{row.p12}</td>
                    <td className="py-3 px-4">{row.p14}</td>
                    <td className="py-3 px-4">{row.p16}</td>
                    <td className="py-3 px-4 text-(--color-text-secondary)">{row.dough12}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + Cross-links */}
      <section className="py-14 bg-background border-t border-(--color-border-light)">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            {isIs ? 'Spurt og svarað um pizzuveislur' : 'Pizza Party FAQ'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-secondary/50 border border-(--color-border-light)"
              >
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-sm text-(--color-text-secondary) leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/deigreiknivel" className="text-primary hover:underline">
              {isIs ? 'Fara í deigreiknivélina →' : 'Open the dough calculator →'}
            </Link>
            <Link href="/pizzuverd" className="text-primary hover:underline">
              {isIs ? 'Skoða pizzuverð á Íslandi →' : 'Compare pizza prices in Iceland →'}
            </Link>
            <Link href="/uppskriftir" className="text-primary hover:underline">
              {isIs ? 'Allar uppskriftir →' : 'Browse all recipes →'}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
