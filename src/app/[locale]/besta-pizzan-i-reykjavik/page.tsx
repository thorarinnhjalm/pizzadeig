import { Metadata } from 'next';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import { mockRestaurants, mockMenuItems } from '@/lib/mockData';
import { localeAlternates, safeJsonLd, SITE_URL } from '@/lib/seo';
import { Link } from '@/i18n/routing';
import { Restaurant } from '@/types/restaurant';

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIs = locale === 'is';

  return {
    alternates: localeAlternates(locale, '/besta-pizzan-i-reykjavik'),
    title: isIs
      ? 'Besta pizzan í Reykjavík (2026) — Verð, stílar og matseðlar | Pizzadeig.is'
      : 'Best Pizza in Reykjavík (2026) — Prices, Styles & Verified Menus | Pizzadeig.is',
    description: isIs
      ? 'Gagndrifin leiðbeining um bestu pizzustaðina í Reykjavík: napólítönsk, súrdeig, rómversk, New York og ódýrasta pizzan — með raunverulegum ISK-verðum.'
      : 'Data-driven local guide to the best pizza in Reykjavík, Iceland: Neapolitan, sourdough, Roman, New York, and budget-friendly spots with real ISK menu prices.',
  };
}

function getMinPizzaPrice(restaurantId: string): number | null {
  const items = mockMenuItems.filter(
    m =>
      m.restaurant_id === restaurantId &&
      typeof m.price === 'number' &&
      m.price > 0 &&
      m.category !== 'Brauð' &&
      m.category !== 'Eftirréttir'
  );
  if (!items.length) return null;
  return Math.min(...items.map(m => m.price));
}

export default async function BestPizzaReykjavikPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIs = locale === 'is';

  const rvk = mockRestaurants.filter(r =>
    (r.city || '').toLowerCase().includes('reykjav')
  );

  const bySlug = (slugs: string[]) =>
    slugs
      .map(s => rvk.find(r => r.slug === s))
      .filter((r): r is Restaurant => Boolean(r));

  const sections = [
    {
      title_is: 'Napólítönsk pizza og viðarofn',
      title_en: 'Authentic Neapolitan & Wood-Fired',
      subtitle_is: 'Hátt hitastig, loftmikill kantur og San Marzano tómatar.',
      subtitle_en: 'Blazing-hot ovens, puffy cornicione rims, and San Marzano tomatoes.',
      places: bySlug(['flatey-pizza', 'pizza-popolare', 'napoli-pizza-rvk', 'rossopomodoro']),
    },
    {
      title_is: 'Súrdeig, rómversk og gastro-pizzur',
      title_en: 'Sourdough, Roman Pala & Craft Pizzerias',
      subtitle_is: 'Langtímahefun, skapandi álegg og einstök stemning.',
      subtitle_en: 'Long fermentation, inventive local toppings, and cozy dining rooms.',
      places: bySlug(['bakabaka', 'olifa-la-madre', 'kaffi-laugalaekur', 'pizza-107']),
    },
    {
      title_is: 'New York, klassískt og hagstæðasta verðið',
      title_en: 'New York Style, Classics & Best Value',
      subtitle_is: 'Stórar sneiðar, traust hverfis-pizzeríur og bestu verðin í borginni.',
      subtitle_en: 'Foldable slices, beloved neighborhood institutions, and Reykjavík’s best prices.',
      places: bySlug(['neo-pizza', 'eldofninn', 'glosteinn', 'hornid', 'reykjavik-pizzeria', 'devitos-pizza']),
    },
  ];

  const pricedList = rvk
    .map(r => ({ restaurant: r, minPrice: getMinPizzaPrice(r.id) }))
    .filter((x): x is { restaurant: Restaurant; minPrice: number } => x.minPrice !== null)
    .sort((a, b) => a.minPrice - b.minPrice)
    .slice(0, 8);

  const faqs = isIs
    ? [
        {
          q: 'Hvað kostar pizza í Reykjavík?',
          a: 'Einföld Margherita kostar yfirleitt á bilinu 2.190–3.200 kr. í Reykjavík og sérpizzur með kjöti eða hráskinku 3.200–4.300 kr. Sjá fullan verðsamanburð á /pizzuverd.',
        },
        {
          q: 'Hvar fæst besta napólítanska pizzan í Reykjavík?',
          a: 'Flatey Pizza (Grandagarði), Pizza Popolare (Pósthússtræti) og Napoli Pizza (Tryggvagötu) eru helstu napólítönsku pizzeríur borgarinnar.',
        },
        {
          q: 'Hvar er ódýrasta pizzan í miðbæ Reykjavíkur?',
          a: 'Napoli Pizza við Tryggvagötu, Hornið við Hafnarstræti og Devito’s Pizza við Laugaveg eru jafnan með lægsta grunnverðið í miðbænum.',
        },
      ]
    : [
        {
          q: 'How much does a pizza cost in Reykjavík, Iceland?',
          a: 'A classic Margherita typically ranges from 2,190 to 3,200 ISK (~$16-$23 USD) in Reykjavík, while specialty pies run 3,200 to 4,300 ISK. See live comparisons at /pizzuverd.',
        },
        {
          q: 'Where is the best Neapolitan pizza in Reykjavík?',
          a: 'Flatey Pizza (Grandi harbor), Pizza Popolare (Pósthús Food Hall), and Napoli Pizza (Tryggvagata) lead Reykjavík’s wood-fired Neapolitan scene.',
        },
        {
          q: 'Where can I find affordable pizza in downtown Reykjavík?',
          a: 'Napoli Pizza on Tryggvagata, Hornið on Hafnarstræti, and Devito’s Pizza near Laugavegur consistently offer the lowest base pizza prices downtown.',
        },
      ];

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isIs ? 'Besta pizzan í Reykjavík' : 'Best Pizza in Reykjavík',
    numberOfItems: rvk.length,
    itemListElement: rvk.slice(0, 14).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.name,
      url: `${SITE_URL}/${locale}/stadir/${r.slug}`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="flex-1 bg-background min-h-screen pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <div className="container mx-auto px-4 pt-12 max-w-6xl">
        <header className="mb-12 border-b border-(--color-border-light) pb-8 max-w-3xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-4">
            {isIs ? 'Besta pizzan í Reykjavík' : 'Best Pizza in Reykjavík, Iceland'}
          </h1>
          <p className="text-base md:text-lg text-(--color-text-secondary) leading-relaxed mb-5">
            {isIs
              ? 'Heiðarlegt yfirlit yfir bestu pizzustaðina í Reykjavík eftir stíl og verði — byggt á sannreyndum matseðlum, raunverulegum ISK-verðum og heimildum.'
              : 'An honest local guide to Reykjavík’s best pizzerias by style and budget — backed by verified 2026 menus, real ISK prices, and exact locations.'}
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/pizzuverd" className="text-primary hover:underline">
              {isIs ? 'Sjá fullan verðsamanburð á Íslandi →' : 'Compare all Iceland pizza prices →'}
            </Link>
            <Link href="/stadir/svaedi/reykjavik" className="text-(--color-text-secondary) hover:text-primary hover:underline">
              {isIs ? 'Allir pizzustaðir í Reykjavík →' : 'All Reykjavík pizzerias →'}
            </Link>
          </div>
        </header>

        {/* Grouped editorial picks */}
        <div className="space-y-16 mb-16">
          {sections.map(sec => (
            <section key={sec.title_en}>
              <div className="mb-6">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {isIs ? sec.title_is : sec.title_en}
                </h2>
                <p className="text-sm text-(--color-text-secondary)">
                  {isIs ? sec.subtitle_is : sec.subtitle_en}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {sec.places.map(r => {
                  const minPrice = getMinPizzaPrice(r.id);
                  const desc = isIs ? r.description_is : r.description_en;
                  return (
                    <Link
                      key={r.id}
                      href={`/stadir/${r.slug}`}
                      className="group bg-(--color-bg-secondary) border border-(--color-border-light) hover:border-(--color-border) rounded-2xl overflow-hidden flex flex-col card-hover"
                    >
                      <div className="relative aspect-16/10 bg-(--color-bg-tertiary) overflow-hidden">
                        {r.image_urls?.[0] && (
                          <Image
                            src={r.image_urls[0]}
                            alt={r.name}
                            fill
                            className="object-cover group-hover:scale-103 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="p-4 flex flex-col flex-1">
                        <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors not-italic mb-1">
                          {r.name}
                        </h3>
                        <p className="text-xs text-(--color-text-secondary) line-clamp-2 mb-3 flex-1">
                          {desc}
                        </p>
                        <div className="mt-auto pt-3 border-t border-(--color-border-light) flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1 text-(--color-text-tertiary) truncate">
                            <MapPin className="w-3 h-3 text-primary shrink-0" />
                            <span className="truncate">{r.address}</span>
                          </span>
                          {minPrice && (
                            <span className="font-bold text-foreground tabular-nums shrink-0 ml-2">
                              {isIs ? `frá ${minPrice.toLocaleString('is-IS')} kr.` : `from ${minPrice.toLocaleString('is-IS')} ISK`}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Reykjavík Starting Price Table */}
        {pricedList.length > 0 && (
          <section className="mb-16 bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-6 md:p-8 max-w-4xl">
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              {isIs ? 'Ódýrustu pizzurnar í Reykjavík (grunnverð)' : 'Most affordable pizza in Reykjavík (base price)'}
            </h2>
            <p className="text-sm text-(--color-text-secondary) mb-6">
              {isIs
                ? 'Lægsta skráða pizzuverð á matseðli hvers staðar.'
                : 'Lowest verified menu pizza price at each Reykjavík pizzeria.'}
            </p>
            <div className="divide-y divide-(--color-border-light) tabular-nums">
              {pricedList.map(({ restaurant, minPrice }, idx) => (
                <Link
                  key={restaurant.id}
                  href={`/stadir/${restaurant.slug}`}
                  className="flex items-center justify-between py-3.5 hover:text-primary transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-sm font-bold text-(--color-text-tertiary) w-5">{idx + 1}.</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground group-hover:text-primary truncate">{restaurant.name}</p>
                      <p className="text-xs text-(--color-text-tertiary) truncate">{restaurant.address}</p>
                    </div>
                  </div>
                  <span className="font-bold text-foreground shrink-0 ml-4 inline-flex items-center gap-1.5">
                    {minPrice.toLocaleString('is-IS')} {isIs ? 'kr.' : 'ISK'}
                    <ArrowRight className="w-3.5 h-3.5 text-(--color-text-tertiary) group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="max-w-3xl border-t border-(--color-border-light) pt-10">
          <h2 className="font-display text-2xl font-bold text-foreground mb-5">
            {isIs ? 'Algengar spurningar um pizzur í Reykjavík' : 'FAQ: Pizza in Reykjavík'}
          </h2>
          <dl className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-xl p-5">
                <dt className="font-semibold text-foreground mb-1.5">{f.q}</dt>
                <dd className="text-sm text-(--color-text-secondary) leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
