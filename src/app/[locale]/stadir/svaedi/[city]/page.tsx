import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { MapPin, Phone, ArrowLeft } from 'lucide-react';
import { db } from '@/lib/firebase';
import { mockRestaurants } from '@/lib/mockData';
import { ICELAND_CITIES, getCityBySlug, matchesCity } from '@/lib/icelandCities';
import { localeAlternates, safeJsonLd, SITE_URL } from '@/lib/seo';
import { Restaurant } from '@/types/restaurant';
import { Link } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

async function getCityRestaurants(citySlug: string): Promise<Restaurant[]> {
  const city = getCityBySlug(citySlug);
  if (!city) return [];

  let all: Restaurant[] = mockRestaurants;
  try {
    const snap = await getDocs(collection(db, 'restaurants'));
    if (!snap.empty) {
      const bySlug = new Map<string, Restaurant>();
      for (const r of mockRestaurants) {
        if (r.slug) bySlug.set(r.slug, r);
      }
      snap.forEach(d => {
        const data = d.data() as Restaurant;
        if (data.slug) bySlug.set(data.slug, { ...data, id: d.id });
      });
      all = Array.from(bySlug.values());
    }
  } catch {
    // Fallback to mockRestaurants
  }

  return all
    .filter(r => matchesCity(r.city, city))
    .sort((a, b) => a.name.localeCompare(b.name, 'is'));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; city: string }>;
}): Promise<Metadata> {
  const { locale, city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const isIs = locale === 'is';
  const restaurants = await getCityRestaurants(citySlug);
  const count = restaurants.length;

  return {
    alternates: localeAlternates(locale, `/stadir/svaedi/${city.slug}`),
    title: isIs
      ? `Pizzustaðir ${city.inPhrase_is} — Matseðlar, verð og opnunartímar | Pizzadeig.is`
      : `Best Pizza in ${city.name}, Iceland — Menus, Prices & Hours | Pizzadeig.is`,
    description: isIs
      ? `Yfirlit yfir ${count > 0 ? `${count} ` : ''}pizzustaði ${city.inPhrase_is}: uppfærðir matseðlar, ISK-verð, heimilisföng og opnunartímar á einum stað.`
      : `Browse ${count > 0 ? `${count} ` : ''}pizza restaurants in ${city.name}, Iceland — updated menus, ISK prices, addresses, and opening hours.`,
  };
}

export default async function CityRestaurantsPage({
  params,
}: {
  params: Promise<{ locale: string; city: string }>;
}) {
  const { locale, city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const isIs = locale === 'is';
  const restaurants = await getCityRestaurants(citySlug);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isIs ? `Pizzustaðir ${city.inPhrase_is}` : `Pizza Restaurants in ${city.name}`,
    numberOfItems: restaurants.length,
    itemListElement: restaurants.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.name,
      url: `${SITE_URL}/${locale}/stadir/${r.slug}`,
    })),
  };

  return (
    <main className="flex-1 bg-background min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }}
      />

      <div className="container mx-auto px-4 pt-10 max-w-6xl">
        <nav className="text-sm text-(--color-text-secondary) mb-6">
          <Link href="/stadir" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {isIs ? 'Allir pizzustaðir á Íslandi' : 'All pizza places in Iceland'}
          </Link>
        </nav>

        <header className="mb-10 border-b border-(--color-border-light) pb-8 max-w-3xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-3">
            {isIs ? `Pizzustaðir ${city.inPhrase_is}` : `Pizza in ${city.name}`}
          </h1>
          <p className="text-base md:text-lg text-(--color-text-secondary) leading-relaxed">
            {isIs
              ? `Sannreynt yfirlit yfir pizzustaði ${city.inPhrase_is} — skoðaðu matseðla, verð, opnunartíma og staðsetningar.`
              : `Verified guide to pizza restaurants in ${city.name}, Iceland — explore menus, ISK prices, opening hours, and locations.`}
          </p>
        </header>

        {restaurants.length === 0 ? (
          <div className="bg-(--color-bg-secondary) border border-(--color-border-light) rounded-2xl p-10 text-center">
            <p className="text-(--color-text-secondary) mb-4">
              {isIs
                ? `Engir skráðir pizzustaðir fundust ${city.inPhrase_is} að svo stöddu.`
                : `No listed pizza restaurants found in ${city.name} right now.`}
            </p>
            <Link href="/stadir" className="text-primary font-semibold hover:underline">
              {isIs ? 'Skoða alla staði á Íslandi →' : 'Browse all places in Iceland →'}
            </Link>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {restaurants.map(r => {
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
                  <div className="p-5 flex flex-col flex-1">
                    <h2 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1.5">
                      {r.name}
                    </h2>
                    {desc && (
                      <p className="text-sm text-(--color-text-secondary) line-clamp-2 mb-4 flex-1">
                        {desc}
                      </p>
                    )}
                    <div className="mt-auto space-y-1.5 text-xs text-(--color-text-tertiary) pt-3 border-t border-(--color-border-light)">
                      {r.address && (
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate">{r.address}, {r.city}</span>
                        </p>
                      )}
                      {r.phone && (
                        <p className="flex items-center gap-1.5 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-(--color-text-tertiary) shrink-0" />
                          <span>{r.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* Internal links to other towns */}
        <section className="border-t border-(--color-border-light) pt-10">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">
            {isIs ? 'Pizzustaðir í öðrum bæjum' : 'Pizza in other Icelandic towns'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {ICELAND_CITIES.filter(c => c.slug !== city.slug).map(c => (
              <Link
                key={c.slug}
                href={`/stadir/svaedi/${c.slug}`}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-(--color-bg-secondary) border border-(--color-border-light) text-(--color-text-secondary) hover:text-primary hover:border-primary transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
