import { Metadata } from 'next';
import { mockRestaurants } from '@/lib/mockData';
import { localeAlternates } from '@/lib/seo';
import { ICELAND_CITIES } from '@/lib/icelandCities';
import { Link } from '@/i18n/routing';
import RestaurantsSearch from '@/components/restaurants/RestaurantsSearch';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const isIs = resolvedParams.locale === 'is';
  
  return {
    alternates: localeAlternates(resolvedParams.locale, '/stadir'),
    title: isIs ? 'Pizzustaðir á Íslandi | Pizzadeig' : 'Pizza Places in Iceland | Pizzadeig',
    description: isIs 
      ? 'Pizzustaðir á Íslandi með matseðlum, verði og heimild fyrir hvern matseðil. Reykjavík, Akureyri og víðar.' 
      : 'Pizza places in Iceland with menus, prices and a source for each menu. Reykjavík, Akureyri and more.',
  };
}

export default async function RestaurantsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIs = locale === 'is';
  return (
    <>
      <RestaurantsSearch restaurants={mockRestaurants} />
      <section className="bg-background border-t border-(--color-border-light) py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">
            {isIs ? 'Pizzustaðir eftir bæjum' : 'Pizza restaurants by town'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {ICELAND_CITIES.map(city => (
              <Link
                key={city.slug}
                href={`/stadir/svaedi/${city.slug}`}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-(--color-bg-secondary) border border-(--color-border-light) text-(--color-text-secondary) hover:text-primary hover:border-primary transition-colors"
              >
                {isIs ? `Pizza ${city.inPhrase_is}` : `Pizza in ${city.name}`}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
